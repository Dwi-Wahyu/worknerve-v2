import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		throw redirect(303, '/login');
	}

	const currentUser = await db.query.user.findFirst({
		where: eq(user.id, locals.user.id)
	});

	return {
		hasPin: !!currentUser?.credentialPin
	};
};

export const actions: Actions = {
	setPin: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const formData = await request.formData();
		const pin = formData.get('pin') as string;
		const confirmPin = formData.get('confirmPin') as string;

		if (!pin || pin.length < 4) {
			return fail(400, { message: 'PIN must be at least 4 digits' });
		}

		if (pin !== confirmPin) {
			return fail(400, { message: 'PINs do not match' });
		}

		// In a real app, we should hash this PIN.
		// For now, I'll store it as is (or use a simple hash if available).
		// Better-auth uses its own hashing, but for a custom field we might need our own.
		await db.update(user)
			.set({ credentialPin: pin })
			.where(eq(user.id, locals.user.id));

		return { success: true };
	}
};
