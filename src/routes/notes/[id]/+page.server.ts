import { db } from '$lib/server/db';
import { note } from '$lib/server/db/schema';
import { eq, and } from 'drizzle-orm';
import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	if (!locals.user) {
		throw redirect(303, '/login');
	}

	const noteData = await db.query.note.findFirst({
		where: and(
			eq(note.id, params.id),
			eq(note.userId, locals.user.id)
		),
		with: {
			server: true,
			application: true
		}
	});

	if (!noteData) {
		throw error(404, 'Note not found');
	}

	return { note: noteData };
};
