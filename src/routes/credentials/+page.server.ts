import { db } from '$lib/server/db';
import { credential, server, application, user } from '$lib/server/db/schema';
import { eq, desc, and } from 'drizzle-orm';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, cookies }) => {
	if (!locals.user) {
		throw redirect(303, '/login');
	}

	const [credentials, servers, applications, currentUser] = await Promise.all([
		db.query.credential.findMany({
			where: eq(credential.userId, locals.user.id),
			orderBy: [desc(credential.createdAt)],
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
		}),
		db.query.user.findFirst({
			where: eq(user.id, locals.user.id)
		})
	]);

	const isUnlocked = cookies.get('vault_unlocked') === 'true';

	return { 
		credentials: credentials.map(c => ({
			...c,
			value: isUnlocked ? c.value : '••••••••'
		})), 
		servers, 
		applications,
		isUnlocked,
		hasPin: !!currentUser?.credentialPin
	};
};

export const actions: Actions = {
	unlock: async ({ request, locals, cookies }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const pin = formData.get('pin') as string;

		const currentUser = await db.query.user.findFirst({
			where: eq(user.id, locals.user.id)
		});

		if (currentUser?.credentialPin === pin) {
			cookies.set('vault_unlocked', 'true', {
				path: '/',
				httpOnly: true,
				sameSite: 'lax',
				maxAge: 60 * 15 // 15 minutes
			});
			return { success: true };
		}

		return fail(403, { message: 'Invalid PIN' });
	},

	lock: async ({ cookies }) => {
		cookies.delete('vault_unlocked', { path: '/' });
		return { success: true };
	},

	create: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const key = formData.get('key') as string;
		const value = formData.get('value') as string;
		const serverId = formData.get('serverId') as string || null;
		const applicationId = formData.get('applicationId') as string || null;
		const description = formData.get('description') as string;

		if (!key || !value) {
			return fail(400, { message: 'Key and value are required' });
		}

		await db.insert(credential).values({
			userId: locals.user.id,
			serverId,
			applicationId,
			key,
			value,
			description
		});

		return { success: true };
	},

	update: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const id = formData.get('id') as string;
		const key = formData.get('key') as string;
		const value = formData.get('value') as string;
		const serverId = formData.get('serverId') as string || null;
		const applicationId = formData.get('applicationId') as string || null;
		const description = formData.get('description') as string;

		if (!id || !key || !value) {
			return fail(400, { message: 'ID, Key and value are required' });
		}

		await db.update(credential)
			.set({
				serverId,
				applicationId,
				key,
				value,
				description,
				updatedAt: new Date()
			})
			.where(and(eq(credential.id, id), eq(credential.userId, locals.user.id)));

		return { success: true };
	},

	delete: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const id = formData.get('id') as string;

		await db.delete(credential).where(eq(credential.id, id));

		return { success: true };
	}
};
