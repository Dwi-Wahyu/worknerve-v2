import { db } from '$lib/server/db';
import { application, server } from '$lib/server/db/schema';
import { eq, desc } from 'drizzle-orm';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

import { and } from 'drizzle-orm';

export const load: PageServerLoad = async ({ locals, url }) => {
	if (!locals.user) {
		throw redirect(303, '/login');
	}

	const serverIdFilter = url.searchParams.get('serverId');

	const [applications, servers] = await Promise.all([
		db.query.application.findMany({
			where: serverIdFilter 
				? and(eq(application.userId, locals.user.id), eq(application.serverId, serverIdFilter))
				: eq(application.userId, locals.user.id),
			orderBy: [desc(application.createdAt)],
			with: {
				server: true
			}
		}),
		db.query.server.findMany({
			where: eq(server.userId, locals.user.id)
		})
	]);

	return { applications, servers, serverIdFilter };
};

export const actions: Actions = {
	create: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const name = formData.get('name') as string;
		const description = formData.get('description') as string;
		const serverId = formData.get('serverId') as string || null;
		const publicUrl = formData.get('publicUrl') as string;
		const port = parseInt(formData.get('port') as string) || null;

		if (!name) {
			return fail(400, { message: 'Name is required' });
		}

		await db.insert(application).values({
			userId: locals.user.id,
			serverId,
			name,
			description,
			publicUrl,
			port
		});

		return { success: true };
	},

	update: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const id = formData.get('id') as string;
		const name = formData.get('name') as string;
		const description = formData.get('description') as string;
		const serverId = formData.get('serverId') as string || null;
		const publicUrl = formData.get('publicUrl') as string;
		const port = parseInt(formData.get('port') as string) || null;

		if (!id || !name) {
			return fail(400, { message: 'ID and Name are required' });
		}

		await db.update(application)
			.set({
				serverId,
				name,
				description,
				publicUrl,
				port,
				updatedAt: new Date()
			})
			.where(and(eq(application.id, id), eq(application.userId, locals.user.id)));

		return { success: true };
	},

	delete: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const id = formData.get('id') as string;

		await db.delete(application).where(eq(application.id, id));

		return { success: true };
	}
};
