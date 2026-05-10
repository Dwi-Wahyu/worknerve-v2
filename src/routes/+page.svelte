<script lang="ts">
	import { useSession, signOut } from '$lib/auth-client';
	import { Server, AppWindow, ClipboardList, BookOpen, Lock, Settings, Plus, ExternalLink } from 'lucide-svelte';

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
	<div class="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-10 font-sans">
		<header class="mb-10 flex justify-between items-center">
			<div>
				<h1 class="text-3xl font-bold tracking-tight">Worknerve</h1>
				<p class="text-gray-400 mt-1">Welcome back, {$session.data.user.name}</p>
			</div>
			<div class="flex gap-4">
				<button class="bg-[#1a1a1a] p-2 rounded-lg border border-[#333] hover:bg-[#222] transition">
					<Settings size={20} />
				</button>
				<button 
					onclick={() => signOut()}
					class="bg-white text-black px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition">
					Sign Out
				</button>
			</div>
		</header>

		<main class="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 auto-rows-min gap-6">
			<!-- Tasks Widget (Large) -->
			<section class="md:col-span-3 lg:col-span-4 bg-[#111] border border-[#222] rounded-3xl p-6 flex flex-col">
				<div class="flex justify-between items-center mb-6">
					<div class="flex items-center gap-3">
						<div class="bg-blue-500/10 p-2 rounded-xl text-blue-500">
							<ClipboardList size={24} />
						</div>
						<h2 class="text-xl font-bold">Tasks</h2>
					</div>
					<div class="flex gap-3">
						<a href="/tasks" class="text-sm text-blue-500 hover:underline">View All</a>
						<button class="bg-blue-500 text-white p-1 rounded-lg hover:bg-blue-600 transition">
							<Plus size={16} />
						</button>
					</div>
				</div>
				
				{#if data.tasks.length > 0}
					<div class="space-y-4">
						{#each data.tasks as task}
							<div class="bg-[#1a1a1a] p-4 rounded-2xl border border-[#222] flex justify-between items-center">
								<div>
									<h3 class="font-medium text-gray-200">{task.title}</h3>
									{#if task.description}
										<p class="text-sm text-gray-500 mt-1">{task.description}</p>
									{/if}
								</div>
								<div class="flex items-center gap-3">
									<span class="text-xs text-gray-500">{task.status}</span>
									<span class="text-xs px-2 py-1 rounded-full border {priorityColors[task.priority]}">
										{priorityLabels[task.priority]}
									</span>
								</div>
							</div>
						{/each}
					</div>
				{:else}
					<div class="flex-1 flex flex-col items-center justify-center text-center py-10 opacity-50">
						<ClipboardList size={48} class="mb-4" />
						<p>No tasks found. Start by creating one!</p>
					</div>
				{/if}
			</section>

			<!-- Servers Widget -->
			<a href="/servers" class="md:col-span-1 lg:col-span-2 bg-[#111] border border-[#222] rounded-3xl p-6 hover:border-emerald-500/50 transition group">
				<div class="flex justify-between items-center mb-6">
					<div class="flex items-center gap-3">
						<div class="bg-emerald-500/10 p-2 rounded-xl text-emerald-500 group-hover:scale-110 transition">
							<Server size={24} />
						</div>
						<h2 class="text-xl font-bold">Servers</h2>
					</div>
					<Plus size={16} class="text-gray-600 group-hover:text-emerald-500 transition" />
				</div>
				<div class="text-4xl font-bold mb-1">{data.servers.length}</div>
				<p class="text-gray-500 text-sm">Managed instances</p>
				
				<div class="mt-8 space-y-2">
					{#each data.servers.slice(0, 2) as srv}
						<div class="flex justify-between items-center text-sm bg-[#1a1a1a] p-3 rounded-xl border border-[#222]">
							<span class="truncate">{srv.name}</span>
							<span class="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
						</div>
					{:else}
						<p class="text-sm text-gray-600 text-center py-4">No servers connected</p>
					{/each}
				</div>
			</a>

			<!-- Apps Widget -->
			<a href="/applications" class="md:col-span-2 lg:col-span-2 bg-[#111] border border-[#222] rounded-3xl p-6 hover:border-purple-500/50 transition group">
				<div class="flex justify-between items-center mb-6">
					<div class="flex items-center gap-3">
						<div class="bg-purple-500/10 p-2 rounded-xl text-purple-500 group-hover:scale-110 transition">
							<AppWindow size={24} />
						</div>
						<h2 class="text-xl font-bold">Apps</h2>
					</div>
					<Plus size={16} class="text-gray-600 group-hover:text-purple-500 transition" />
				</div>
				<div class="flex items-baseline gap-2 mb-6">
					<span class="text-4xl font-bold">{data.applications.length}</span>
					<span class="text-gray-500 text-sm">Active Apps</span>
				</div>
				
				<div class="space-y-3">
					{#each data.applications.slice(0, 2) as app}
						<div class="flex items-center gap-3 bg-[#1a1a1a] p-3 rounded-xl border border-[#222]">
							<div class="w-8 h-8 rounded-lg bg-[#222] flex items-center justify-center overflow-hidden">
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
			<a href="/credentials" class="md:col-span-2 lg:col-span-2 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#222] rounded-3xl p-6 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-blue-500 transition">
				<div class="bg-blue-500/10 p-4 rounded-full text-blue-500 mb-4 group-hover:scale-110 transition">
					<Lock size={32} />
				</div>
				<h2 class="text-xl font-bold mb-2">Credential Vault</h2>
				<p class="text-gray-500 text-sm px-4">Secure access to your secrets and environment variables.</p>
				<div class="mt-6 text-sm font-medium bg-[#222] px-4 py-2 rounded-xl border border-[#333] group-hover:bg-[#333] transition">
					Unlock Vault
				</div>
			</a>

			<!-- Notes Widget -->
			<a href="/notes" class="md:col-span-2 lg:col-span-2 bg-[#111] border border-[#222] rounded-3xl p-6 flex flex-col hover:border-orange-500/50 transition group">
				<div class="flex justify-between items-center mb-6">
					<div class="flex items-center gap-3">
						<div class="bg-orange-500/10 p-2 rounded-xl text-orange-500 group-hover:scale-110 transition">
							<BookOpen size={24} />
						</div>
						<h2 class="text-xl font-bold">Notes</h2>
					</div>
					<Plus size={16} class="text-gray-600 group-hover:text-orange-500 transition" />
				</div>
				
				<div class="space-y-4 flex-1">
					{#each data.notes.slice(0, 2) as note}
						<div class="border-l-2 border-orange-500/30 pl-4 py-1">
							<h4 class="text-sm font-medium truncate">{note.title}</h4>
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
	<div class="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-6 text-center">
		<h1 class="text-5xl font-extrabold tracking-tighter mb-4">Worknerve</h1>
		<p class="text-gray-400 text-xl max-w-lg mb-10">
			Centralized infrastructure, security, and workflow management for modern developers.
		</p>
		<div class="flex gap-4">
			<a href="/login" class="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition">
				Get Started
			</a>
			<a href="https://github.com" class="bg-[#111] border border-[#222] text-white px-8 py-3 rounded-full font-bold hover:bg-[#222] transition">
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
