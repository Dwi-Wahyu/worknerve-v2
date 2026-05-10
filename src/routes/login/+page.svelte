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

<div class="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center p-6">
	<div class="w-full max-w-md bg-[#111] border border-[#222] rounded-3xl p-8 shadow-2xl">
		<div class="text-center mb-8">
			<div class="inline-flex bg-blue-500/10 p-3 rounded-2xl text-blue-500 mb-4">
				<Lock size={32} />
			</div>
			<h1 class="text-3xl font-bold tracking-tight">Worknerve</h1>
			<p class="text-gray-400 mt-2">{isRegistering ? 'Create your account' : 'Welcome back'}</p>
		</div>

		{#if error}
			<div class="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl text-sm mb-6">
				{error}
			</div>
		{/if}

		<div class="space-y-4">
			{#if isRegistering}
				<div class="space-y-2">
					<label for="name" class="text-sm font-medium text-gray-400 ml-1">Full Name</label>
					<div class="relative">
						<User class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
						<input
							id="name"
							type="text"
							bind:value={name}
							placeholder="John Doe"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition"
						/>
					</div>
				</div>
			{/if}

			<div class="space-y-2">
				<label for="email" class="text-sm font-medium text-gray-400 ml-1">Email Address</label>
				<div class="relative">
					<Mail class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
					<input
						id="email"
						type="email"
						bind:value={email}
						placeholder="name@example.com"
						class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition"
					/>
				</div>
			</div>

			<div class="space-y-2">
				<label for="password" class="text-sm font-medium text-gray-400 ml-1">Password</label>
				<div class="relative">
					<Lock class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
					<input
						id="password"
						type="password"
						bind:value={password}
						placeholder="••••••••"
						class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition"
					/>
				</div>
			</div>

			<button
				onclick={handleAuth}
				disabled={loading}
				class="w-full bg-white text-black font-bold py-4 rounded-2xl mt-4 hover:bg-gray-200 transition flex items-center justify-center gap-2 disabled:opacity-50"
			>
				{loading ? 'Processing...' : (isRegistering ? 'Create Account' : 'Sign In')}
				{#if !loading}
					<ArrowRight size={18} />
				{/if}
			</button>
		</div>

		<div class="mt-8 text-center">
			<button 
				onclick={() => isRegistering = !isRegistering}
				class="text-gray-400 text-sm hover:text-white transition"
			>
				{isRegistering ? 'Already have an account? Sign in' : "Don't have an account? Create one"}
			</button>
		</div>
	</div>
</div>
