import { db } from '$lib/server/db';
import { note, server, application } from '$lib/server/db/schema';
import { eq, desc } from 'drizzle-orm';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		throw redirect(303, '/login');
	}

	const [notes, servers, applications] = await Promise.all([
		db.query.note.findMany({
			where: eq(note.userId, locals.user.id),
			orderBy: [desc(note.createdAt)],
			with: {
				server: true,
				application: true
			}
		}),
		db.query.server.findMany({
			where: eq(server.userId, locals.user.id)
		}),
		db.query.application.findMany({
			where: eq(application.userId, locals.user.id)
		})
	]);

	return { notes, servers, applications };
};

export const actions: Actions = {
	create: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const title = formData.get('title') as string;
		const content = formData.get('content') as string;
		const serverId = formData.get('serverId') as string || null;
		const applicationId = formData.get('applicationId') as string || null;

		if (!title || !content) {
			return fail(400, { message: 'Title and content are required' });
		}

		await db.insert(note).values({
			userId: locals.user.id,
			serverId,
			applicationId,
			title,
			content
		});

		return { success: true };
	},

	delete: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const id = formData.get('id') as string;

		await db.delete(note).where(eq(note.id, id));

		return { success: true };
	}
};
