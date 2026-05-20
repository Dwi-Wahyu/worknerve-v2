import { db } from '$lib/server/db';
import { task } from '$lib/server/db/schema';
import { eq, and } from 'drizzle-orm';
import { error, redirect, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	if (!locals.user) {
		throw redirect(303, '/login');
	}

	const taskData = await db.query.task.findFirst({
		where: and(
			eq(task.id, params.id),
			eq(task.userId, locals.user.id)
		)
	});

	if (!taskData) {
		throw error(404, 'Task not found');
	}

	return { task: taskData };
};

export const actions: Actions = {
	default: async ({ params, request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const title = formData.get('title') as string;
		const description = formData.get('description') as string;
		const priority = parseInt(formData.get('priority') as string) || 1;
		const startDateStr = formData.get('startDate') as string;
		const dueDateStr = formData.get('dueDate') as string;

		if (!title) {
			return fail(400, { message: 'Title is required' });
		}

		const startDate = startDateStr ? new Date(startDateStr) : null;
		const dueDate = dueDateStr ? new Date(dueDateStr) : null;

		await db.update(task)
			.set({
				title,
				description,
				priority,
				startDate,
				dueDate,
				updatedAt: new Date()
			})
			.where(and(
				eq(task.id, params.id),
				eq(task.userId, locals.user.id)
			));

		throw redirect(303, '/tasks');
	}
};
