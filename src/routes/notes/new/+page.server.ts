import { db } from '$lib/server/db';
import { server, application, note } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		throw redirect(303, '/login');
	}

	const [servers, applications] = await Promise.all([
		db.query.server.findMany({
			where: eq(server.userId, locals.user.id)
		}),
		db.query.application.findMany({
			where: eq(application.userId, locals.user.id)
		})
	]);

	return { servers, applications };
};

export const actions: Actions = {
	default: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const title = formData.get('title') as string;
		const content = formData.get('content') as string;
		const serverId = formData.get('serverId') as string || null;
		const applicationId = formData.get('applicationId') as string || null;

		if (!title || !content) {
			return fail(400, { message: 'Title and content are required' });
		}

		const [newNote] = await db.insert(note).values({
			userId: locals.user.id,
			serverId,
			applicationId,
			title,
			content
		}).returning();

		throw redirect(303, `/notes/${newNote.id}`);
	}
};
