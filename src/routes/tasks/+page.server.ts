import { db } from '$lib/server/db';
import { task } from '$lib/server/db/schema';
import { eq, desc } from 'drizzle-orm';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		throw redirect(303, '/login');
	}

	const tasks = await db.query.task.findMany({
		where: eq(task.userId, locals.user.id),
		orderBy: [desc(task.createdAt)]
	});

	return { tasks };
};

export const actions: Actions = {
	create: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const title = formData.get('title') as string;
		const description = formData.get('description') as string;
		const priority = parseInt(formData.get('priority') as string) || 1;

		if (!title) {
			return fail(400, { message: 'Title is required' });
		}

		await db.insert(task).values({
			userId: locals.user.id,
			title,
			description,
			priority,
			status: 'Pending'
		});

		return { success: true };
	},

	update: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const id = formData.get('id') as string;
		const title = formData.get('title') as string;
		const description = formData.get('description') as string;
		const priority = parseInt(formData.get('priority') as string) || 1;

		if (!id || !title) {
			return fail(400, { message: 'ID and Title are required' });
		}

		await db.update(task)
			.set({
				title,
				description,
				priority,
				updatedAt: new Date()
			})
			.where(eq(task.id, id));

		return { success: true };
	},

	updateStatus: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const id = formData.get('id') as string;
		const status = formData.get('status') as string;

		await db.update(task)
			.set({ status })
			.where(eq(task.id, id));

		return { success: true };
	},

	delete: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const id = formData.get('id') as string;

		await db.delete(task).where(eq(task.id, id));

		return { success: true };
	}
};
