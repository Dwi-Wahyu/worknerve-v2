<script lang="ts">
	import { enhance } from '$app/forms';
	import { ChevronLeft, Lock, ShieldCheck, ShieldAlert } from 'lucide-svelte';

	let { data, form } = $props();
</script>

<div class="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-10">
	<header class="mb-10 flex items-center gap-4">
		<a href="/" class="bg-[#1a1a1a] p-2 rounded-lg border border-[#333] hover:bg-[#222] transition">
			<ChevronLeft size={20} />
		</a>
		<h1 class="text-3xl font-bold tracking-tight">Settings</h1>
	</header>

	<div class="max-w-2xl space-y-8">
		<section class="bg-[#111] border border-[#222] rounded-3xl p-8">
			<div class="flex items-center gap-4 mb-6">
				<div class={data.hasPin ? 'text-emerald-500' : 'text-orange-500'}>
					{#if data.hasPin}
						<ShieldCheck size={32} />
					{:else}
						<ShieldAlert size={32} />
					{/if}
				</div>
				<div>
					<h2 class="text-xl font-bold">Credential PIN</h2>
					<p class="text-gray-500 text-sm">
						{data.hasPin 
							? 'Your PIN is set. You can change it below.' 
							: 'Set a PIN to secure your sensitive credentials.'}
					</p>
				</div>
			</div>

			{#if form?.message}
				<div class="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl text-sm mb-6">
					{form.message}
				</div>
			{/if}

			<form method="POST" action="?/setPin" use:enhance class="space-y-4">
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div class="space-y-2">
						<label for="pin" class="text-sm font-medium text-gray-400">New PIN</label>
						<input
							id="pin"
							name="pin"
							type="password"
							inputmode="numeric"
							pattern="[0-9]*"
							placeholder="••••"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-blue-500 transition"
						/>
					</div>
					<div class="space-y-2">
						<label for="confirmPin" class="text-sm font-medium text-gray-400">Confirm PIN</label>
						<input
							id="confirmPin"
							name="confirmPin"
							type="password"
							inputmode="numeric"
							pattern="[0-9]*"
							placeholder="••••"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-blue-500 transition"
						/>
					</div>
				</div>
				<button 
					type="submit"
					class="bg-white text-black font-bold py-3 px-8 rounded-2xl hover:bg-gray-200 transition mt-4"
				>
					{data.hasPin ? 'Update PIN' : 'Set PIN'}
				</button>
			</form>
		</section>

		<section class="bg-[#111] border border-[#222] rounded-3xl p-8 opacity-50 cursor-not-allowed">
			<h2 class="text-xl font-bold mb-4">Security Preferences</h2>
			<div class="flex items-center justify-between">
				<div>
					<p class="font-medium">Auto-lock Vault</p>
					<p class="text-xs text-gray-500">Lock credentials after 15 minutes of inactivity</p>
				</div>
				<div class="w-12 h-6 bg-[#333] rounded-full relative">
					<div class="absolute left-1 top-1 w-4 h-4 bg-gray-500 rounded-full"></div>
				</div>
			</div>
		</section>
	</div>
</div>
