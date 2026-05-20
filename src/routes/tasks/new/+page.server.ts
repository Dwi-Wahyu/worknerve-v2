import { db } from '$lib/server/db';
import { task } from '$lib/server/db/schema';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		throw redirect(303, '/login');
	}
	return {};
};

export const actions: Actions = {
	default: async ({ request, locals }) => {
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

		await db.insert(task).values({
			userId: locals.user.id,
			title,
			description,
			priority,
			status: 'Pending',
			startDate,
			dueDate
		});

		throw redirect(303, '/tasks');
	}
};
