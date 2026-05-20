<script lang="ts">
	import { enhance } from '$app/forms';
	import { ChevronLeft, Lock, ShieldCheck, ShieldAlert } from 'lucide-svelte';

	let { data, form } = $props();
</script>

<div class="min-h-screen bg-background p-6 text-white md:p-10">
	<header class="mb-10 flex items-center gap-4">
		<a href="/" class="rounded-lg border border-[#333] bg-[#1a1a1a] p-2 transition hover:bg-[#222]">
			<ChevronLeft size={20} />
		</a>
		<h1 class="text-3xl font-bold tracking-tight">Settings</h1>
	</header>

	<div class="max-w-2xl space-y-8">
		<section class="rounded-3xl border border-[#222] bg-[#111] p-8">
			<div class="mb-6 flex items-center gap-4">
				<div class={data.hasPin ? 'text-emerald-500' : 'text-orange-500'}>
					{#if data.hasPin}
						<ShieldCheck size={32} />
					{:else}
						<ShieldAlert size={32} />
					{/if}
				</div>
				<div>
					<h2 class="text-xl font-bold">Credential PIN</h2>
					<p class="text-sm text-gray-500">
						{data.hasPin
							? 'Your PIN is set. You can change it below.'
							: 'Set a PIN to secure your sensitive credentials.'}
					</p>
				</div>
			</div>

			{#if form?.message}
				<div
					class="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-500"
				>
					{form.message}
				</div>
			{/if}

			<form method="POST" action="?/setPin" use:enhance class="space-y-4">
				<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
					<div class="space-y-2">
						<label for="pin" class="text-sm font-medium text-gray-400">New PIN</label>
						<input
							id="pin"
							name="pin"
							type="password"
							inputmode="numeric"
							pattern="[0-9]*"
							placeholder="••••"
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-blue-500 focus:outline-none"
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
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-blue-500 focus:outline-none"
						/>
					</div>
				</div>
				<button
					type="submit"
					class="mt-4 rounded-2xl bg-white px-8 py-3 font-bold text-black transition hover:bg-gray-200"
				>
					{data.hasPin ? 'Update PIN' : 'Set PIN'}
				</button>
			</form>
		</section>

		<section class="cursor-not-allowed rounded-3xl border border-[#222] bg-[#111] p-8 opacity-50">
			<h2 class="mb-4 text-xl font-bold">Security Preferences</h2>
			<div class="flex items-center justify-between">
				<div>
					<p class="font-medium">Auto-lock Vault</p>
					<p class="text-xs text-gray-500">Lock credentials after 15 minutes of inactivity</p>
				</div>
				<div class="relative h-6 w-12 rounded-full bg-[#333]">
					<div class="absolute top-1 left-1 h-4 w-4 rounded-full bg-gray-500"></div>
				</div>
			</div>
		</section>
	</div>
</div>
