import { db } from '$lib/server/db';
import { task, server, application, note } from '$lib/server/db/schema';
import { desc, eq } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		return {
			tasks: [],
			servers: [],
			applications: [],
			notes: []
		};
	}

	const [tasks, servers, applications, notes] = await Promise.all([
		db.query.task.findMany({
			where: eq(task.userId, locals.user.id),
			orderBy: [desc(task.createdAt)],
			limit: 5
		}),
		db.query.server.findMany({
			where: eq(server.userId, locals.user.id),
			limit: 5
		}),
		db.query.application.findMany({
			where: eq(application.userId, locals.user.id),
			limit: 5
		}),
		db.query.note.findMany({
			where: eq(note.userId, locals.user.id),
			orderBy: [desc(note.createdAt)],
			limit: 5
		})
	]);

	return {
		tasks,
		servers,
		applications,
		notes
	};
};
