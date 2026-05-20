import { db } from '$lib/server/db';
import { note, server, application } from '$lib/server/db/schema';
import { eq, and } from 'drizzle-orm';
import { error, redirect, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	if (!locals.user) {
		throw redirect(303, '/login');
	}

	const [noteData, servers, applications] = await Promise.all([
		db.query.note.findFirst({
			where: and(
				eq(note.id, params.id),
				eq(note.userId, locals.user.id)
			)
		}),
		db.query.server.findMany({
			where: eq(server.userId, locals.user.id)
		}),
		db.query.application.findMany({
			where: eq(application.userId, locals.user.id)
		})
	]);

	if (!noteData) {
		throw error(404, 'Note not found');
	}

	return { note: noteData, servers, applications };
};

export const actions: Actions = {
	default: async ({ params, request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const title = formData.get('title') as string;
		const content = formData.get('content') as string;
		const serverId = formData.get('serverId') as string || null;
		const applicationId = formData.get('applicationId') as string || null;

		if (!title || !content) {
			return fail(400, { message: 'Title and content are required' });
		}

		await db.update(note)
			.set({
				title,
				content,
				serverId,
				applicationId,
				updatedAt: new Date()
			})
			.where(and(
				eq(note.id, params.id),
				eq(note.userId, locals.user.id)
			));

		throw redirect(303, `/notes/${params.id}`);
	}
};
