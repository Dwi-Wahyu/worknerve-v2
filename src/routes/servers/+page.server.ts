import { db } from '$lib/server/db';
import { server } from '$lib/server/db/schema';
import { eq, desc, and } from 'drizzle-orm';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		throw redirect(303, '/login');
	}

	const servers = await db.query.server.findMany({
		where: eq(server.userId, locals.user.id),
		orderBy: [desc(server.createdAt)]
	});

	return { servers };
};

export const actions: Actions = {
	create: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const name = formData.get('name') as string;
		const ip = formData.get('ip') as string;
		const description = formData.get('description') as string;

		if (!name) {
			return fail(400, { message: 'Name is required' });
		}

		await db.insert(server).values({
			userId: locals.user.id,
			name,
			ip,
			description
		});

		return { success: true };
	},

	update: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const id = formData.get('id') as string;
		const name = formData.get('name') as string;
		const ip = formData.get('ip') as string;
		const description = formData.get('description') as string;

		if (!id || !name) {
			return fail(400, { message: 'ID and Name are required' });
		}

		await db.update(server)
			.set({
				name,
				ip,
				description,
				updatedAt: new Date()
			})
			.where(and(eq(server.id, id), eq(server.userId, locals.user.id)));

		return { success: true };
	},

	delete: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const id = formData.get('id') as string;

		await db.delete(server).where(eq(server.id, id));

		return { success: true };
	}
};
