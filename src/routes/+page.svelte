<script lang="ts">
	import { useSession, signOut } from '$lib/auth-client';
	import {
		Server,
		AppWindow,
		ClipboardList,
		BookOpen,
		Lock,
		Settings,
		Plus,
		ExternalLink,
		Clock
	} from 'lucide-svelte';
	import Pomodoro from '$lib/Pomodoro.svelte';

	let { data } = $props();
	const session = useSession();

	const priorityColors = {
		0: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
		1: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
		2: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
		3: 'bg-red-500/10 text-red-500 border-red-500/20'
	};

	const priorityLabels = {
		0: 'Low',
		1: 'Medium',
		2: 'High',
		3: 'Critical'
	};
</script>

{#if $session.data}
	<div class="min-h-screen bg-background p-6 font-sans text-white md:p-10">
		<header class="mb-10 flex items-center justify-between">
			<div>
				<h1 class="text-3xl font-bold tracking-tight">Worknerve</h1>
				<p class="mt-1 text-gray-400">Welcome back, {$session.data.user.name}</p>
			</div>
			<div class="flex gap-4">
				<a
					href="/settings"
					class="rounded-lg border border-[#333] bg-[#1a1a1a] p-2 transition hover:bg-[#222]"
				>
					<Settings size={20} />
				</a>
				<button
					onclick={() => signOut()}
					class="rounded-lg bg-white px-4 py-2 font-medium text-black transition hover:bg-gray-200"
				>
					Sign Out
				</button>
			</div>
		</header>

		<main class="grid auto-rows-min grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-6">
			<!-- Tasks Widget (Large) -->
			<section
				class="flex flex-col rounded-3xl border border-[#222] bg-[#111] p-6 md:col-span-3 lg:col-span-4"
			>
				<div class="mb-6 flex items-center justify-between">
					<div class="flex items-center gap-3">
						<div class="rounded-xl bg-blue-500/10 p-2 text-blue-500">
							<ClipboardList size={24} />
						</div>
						<h2 class="text-xl font-bold">Tasks</h2>
					</div>
					<div class="flex gap-3">
						<a
							href="/tasks"
							class="rounded-xl border border-[#333] bg-[#222] px-4 py-2 text-sm font-medium transition group-hover:bg-[#333]"
							>View All</a
						>
					</div>
				</div>

				{#if data.tasks.length > 0}
					<div class="space-y-4">
						{#each data.tasks as task}
							<div
								class="flex items-center justify-between rounded-2xl border border-[#222] bg-[#1a1a1a] p-4"
							>
								<div>
									<h3 class="font-medium text-gray-200">{task.title}</h3>
									{#if task.description}
										<p class="mt-1 text-sm text-gray-500">{task.description}</p>
									{/if}
								</div>
								<div class="flex items-center gap-3">
									<span class="text-xs text-gray-500">{task.status}</span>
									<span
										class="rounded-full border px-2 py-1 text-xs {priorityColors[task.priority]}"
									>
										{priorityLabels[task.priority]}
									</span>
								</div>
							</div>
						{/each}
					</div>
				{:else}
					<div
						class="flex flex-1 flex-col items-center justify-center py-10 text-center opacity-50"
					>
						<ClipboardList size={48} class="mb-4" />
						<p>No tasks found. Start by creating one!</p>
					</div>
				{/if}
			</section>

			<!-- Pomodoro Widget (Featured) -->
			<section
				class="relative flex flex-col overflow-hidden rounded-3xl border border-[#222] bg-[#111] p-8 md:col-span-3 lg:col-span-2"
			>
				<Pomodoro />
			</section>

			<!-- Servers Widget -->
			<a
				href="/servers"
				class="group rounded-3xl border border-[#222] bg-[#111] p-6 transition hover:border-emerald-500/50 md:col-span-1 lg:col-span-2"
			>
				<div class="mb-6 flex items-center justify-between">
					<div class="flex items-center gap-3">
						<div
							class="rounded-xl bg-emerald-500/10 p-2 text-emerald-500 transition group-hover:scale-110"
						>
							<Server size={24} />
						</div>
						<h2 class="text-xl font-bold">Servers</h2>
					</div>
					<Plus size={16} class="text-gray-600 transition group-hover:text-emerald-500" />
				</div>
				<div class="mb-1 text-4xl font-bold">{data.servers.length}</div>
				<p class="text-sm text-gray-500">Managed instances</p>

				<div class="mt-8 space-y-2">
					{#each data.servers.slice(0, 2) as srv}
						<div
							class="flex items-center justify-between rounded-xl border border-[#222] bg-[#1a1a1a] p-3 text-sm"
						>
							<span class="truncate">{srv.name}</span>
							<span
								class="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
							></span>
						</div>
					{:else}
						<p class="text-sm text-gray-600 text-center py-4">No servers connected</p>
					{/each}
				</div>
			</a>

			<!-- Apps Widget -->
			<a
				href="/applications"
				class="group rounded-3xl border border-[#222] bg-[#111] p-6 transition hover:border-purple-500/50 md:col-span-2 lg:col-span-2"
			>
				<div class="mb-6 flex items-center justify-between">
					<div class="flex items-center gap-3">
						<div
							class="rounded-xl bg-purple-500/10 p-2 text-purple-500 transition group-hover:scale-110"
						>
							<AppWindow size={24} />
						</div>
						<h2 class="text-xl font-bold">Apps</h2>
					</div>
					<Plus size={16} class="text-gray-600 transition group-hover:text-purple-500" />
				</div>
				<div class="mb-6 flex items-baseline gap-2">
					<span class="text-4xl font-bold">{data.applications.length}</span>
					<span class="text-sm text-gray-500">Active Apps</span>
				</div>

				<div class="space-y-3">
					{#each data.applications.slice(0, 2) as app}
						<div class="flex items-center gap-3 rounded-xl border border-[#222] bg-[#1a1a1a] p-3">
							<div
								class="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg bg-[#222]"
							>
								<AppWindow size={16} />
							</div>
							<div class="flex-1 truncate">
								<p class="text-sm font-medium">{app.name}</p>
							</div>
						</div>
					{:else}
						<p class="text-sm text-gray-600 text-center py-4">No applications registered</p>
					{/each}
				</div>
			</a>

			<!-- Credentials (PIN Protected) -->
			<a
				href="/credentials"
				class="group flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-[#222] bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] p-6 text-center transition hover:border-blue-500 md:col-span-2 lg:col-span-2"
			>
				<div
					class="mb-4 rounded-full bg-blue-500/10 p-4 text-blue-500 transition group-hover:scale-110"
				>
					<Lock size={32} />
				</div>
				<h2 class="mb-2 text-xl font-bold">Credential Vault</h2>
				<p class="px-4 text-sm text-gray-500">
					Secure access to your secrets and environment variables.
				</p>
				<div
					class="mt-6 rounded-xl border border-[#333] bg-[#222] px-4 py-2 text-sm font-medium transition group-hover:bg-[#333]"
				>
					Unlock Vault
				</div>
			</a>

			<!-- Notes Widget -->
			<a
				href="/notes"
				class="group flex flex-col rounded-3xl border border-[#222] bg-[#111] p-6 transition hover:border-orange-500/50 md:col-span-2 lg:col-span-2"
			>
				<div class="mb-6 flex items-center justify-between">
					<div class="flex items-center gap-3">
						<div
							class="rounded-xl bg-orange-500/10 p-2 text-orange-500 transition group-hover:scale-110"
						>
							<BookOpen size={24} />
						</div>
						<h2 class="text-xl font-bold">Notes</h2>
					</div>
					<Plus size={16} class="text-gray-600 transition group-hover:text-orange-500" />
				</div>

				<div class="flex-1 space-y-4">
					{#each data.notes.slice(0, 2) as note}
						<div class="border-l-2 border-orange-500/30 py-1 pl-4">
							<h4 class="truncate text-sm font-medium">{note.title}</h4>
							<p class="text-xs text-gray-500">{new Date(note.createdAt).toLocaleDateString()}</p>
						</div>
					{:else}
						<div class="flex-1 flex flex-col items-center justify-center text-center opacity-50">
							<p class="text-sm">No notes yet</p>
						</div>
					{/each}
				</div>
			</a>
		</main>
	</div>
{:else}
	<div
		class="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center text-white"
	>
		<h1 class="mb-4 text-5xl font-extrabold tracking-tighter">Worknerve</h1>
		<p class="mb-10 max-w-lg text-xl text-gray-400">
			Centralized infrastructure, security, and workflow management for modern developers.
		</p>
		<div class="flex gap-4">
			<a
				href="/login"
				class="rounded-full bg-white px-8 py-3 font-bold text-black transition hover:bg-gray-200"
			>
				Get Started
			</a>
			<a
				href="https://github.com"
				class="rounded-full border border-[#222] bg-[#111] px-8 py-3 font-bold text-white transition hover:bg-[#222]"
			>
				Documentation
			</a>
		</div>
	</div>
{/if}

<style>
	:global(body) {
		background-color: #0a0a0a;
		margin: 0;
	}
</style>
