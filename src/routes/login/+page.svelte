<script lang="ts">
	import { signIn, signUp } from '$lib/auth-client';
	import { Lock, Mail, User, ArrowRight } from 'lucide-svelte';

	let email = $state('');
	let password = $state('');
	let name = $state('');
	let isRegistering = $state(false);
	let loading = $state(false);
	let error = $state('');

	async function handleAuth() {
		loading = true;
		error = '';

		const { data, error: authError } = isRegistering
			? await signUp.email({ email, password, name })
			: await signIn.email({ email, password });

		if (authError) {
			error = authError.message || 'Authentication failed';
			loading = false;
		} else {
			// Success - redirect is handled by better-auth or manually if needed
			window.location.href = '/';
		}
	}
</script>

<div class="flex min-h-screen items-center justify-center bg-background p-6 text-white">
	<div class="w-full max-w-md rounded-3xl border border-[#222] bg-[#111] p-8 shadow-2xl">
		<div class="mb-8 text-center">
			<div class="mb-4 inline-flex rounded-2xl bg-blue-500/10 p-3 text-blue-500">
				<Lock size={32} />
			</div>
			<h1 class="text-3xl font-bold tracking-tight">Worknerve</h1>
			<p class="mt-2 text-gray-400">{isRegistering ? 'Create your account' : 'Welcome back'}</p>
		</div>

		{#if error}
			<div class="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-500">
				{error}
			</div>
		{/if}

		<div class="space-y-4">
			{#if isRegistering}
				<div class="space-y-2">
					<label for="name" class="ml-1 text-sm font-medium text-gray-400">Full Name</label>
					<div class="relative">
						<User class="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500" size={18} />
						<input
							id="name"
							type="text"
							bind:value={name}
							placeholder="John Doe"
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] py-3 pr-4 pl-12 transition focus:border-blue-500 focus:outline-none"
						/>
					</div>
				</div>
			{/if}

			<div class="space-y-2">
				<label for="email" class="ml-1 text-sm font-medium text-gray-400">Email Address</label>
				<div class="relative">
					<Mail class="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500" size={18} />
					<input
						id="email"
						type="email"
						bind:value={email}
						placeholder="name@example.com"
						class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] py-3 pr-4 pl-12 transition focus:border-blue-500 focus:outline-none"
					/>
				</div>
			</div>

			<div class="space-y-2">
				<label for="password" class="ml-1 text-sm font-medium text-gray-400">Password</label>
				<div class="relative">
					<Lock class="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500" size={18} />
					<input
						id="password"
						type="password"
						bind:value={password}
						placeholder="••••••••"
						class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] py-3 pr-4 pl-12 transition focus:border-blue-500 focus:outline-none"
					/>
				</div>
			</div>

			<button
				onclick={handleAuth}
				disabled={loading}
				class="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-4 font-bold text-black transition hover:bg-gray-200 disabled:opacity-50"
			>
				{loading ? 'Processing...' : isRegistering ? 'Create Account' : 'Sign In'}
				{#if !loading}
					<ArrowRight size={18} />
				{/if}
			</button>
		</div>

		<div class="mt-8 text-center">
			<button
				onclick={() => (isRegistering = !isRegistering)}
				class="text-sm text-gray-400 transition hover:text-white"
			>
				{isRegistering ? 'Already have an account? Sign in' : "Don't have an account? Create one"}
			</button>
		</div>
	</div>
</div>
