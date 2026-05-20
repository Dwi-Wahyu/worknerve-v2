<!-- Worknerve Notes Page -->
<script lang="ts">
	import { enhance } from '$app/forms';
	import { ChevronLeft, Plus, Trash2, BookOpen, User, Server, AppWindow } from 'lucide-svelte';
	import { marked } from 'marked';

	let { data, form } = $props();
	let activeTab = $state('all'); // all, personal, project

	const filteredNotes = $derived(
		data.notes.filter((n) => {
			if (activeTab === 'personal') return !n.serverId && !n.applicationId;
			if (activeTab === 'project') return n.serverId || n.applicationId;
			return true;
		})
	);
</script>

<div class="min-h-screen bg-background p-6 text-white md:p-10">
	<header class="mb-10 flex items-center justify-between">
		<div class="flex items-center gap-4">
			<a
				href="/"
				class="rounded-lg border border-[#333] bg-[#1a1a1a] p-2 transition hover:bg-[#222]"
			>
				<ChevronLeft size={20} />
			</a>
			<h1 class="text-3xl font-bold tracking-tight">Notes</h1>
		</div>
		<a
			href="/notes/new"
			class="flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2 font-medium text-white transition hover:bg-orange-700"
		>
			<Plus size={20} />
			New Note
		</a>
	</header>

	<div class="mb-8 flex w-fit gap-2 rounded-xl border border-[#222] bg-[#111] p-1">
		<button
			onclick={() => (activeTab = 'all')}
			class="rounded-lg px-4 py-2 text-sm font-medium transition {activeTab === 'all'
				? 'bg-[#222] text-white'
				: 'text-gray-500 hover:text-gray-300'}"
		>
			All
		</button>
		<button
			onclick={() => (activeTab = 'personal')}
			class="rounded-lg px-4 py-2 text-sm font-medium transition {activeTab === 'personal'
				? 'bg-[#222] text-white'
				: 'text-gray-500 hover:text-gray-300'}"
		>
			Personal
		</button>
		<button
			onclick={() => (activeTab = 'project')}
			class="rounded-lg px-4 py-2 text-sm font-medium transition {activeTab === 'project'
				? 'bg-[#222] text-white'
				: 'text-gray-500 hover:text-gray-300'}"
		>
			Project
		</button>
	</div>

	<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
		{#each filteredNotes as n (n.id)}
			<div class="group relative">
				<a
					href="/notes/{n.id}"
					class="block flex h-full flex-col rounded-3xl border border-[#222] bg-[#111] p-6 transition-all duration-300 hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/5"
				>
					<div class="mb-4 flex items-start justify-between">
						<div class="flex items-center gap-2">
							<div class="rounded-xl bg-orange-500/10 p-2 text-orange-500">
								<BookOpen size={20} />
							</div>
							<div class="flex gap-1">
								{#if !n.serverId && !n.applicationId}
									<span
										class="rounded-full border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[10px] text-blue-500"
										>Personal</span
									>
								{:else}
									<span
										class="rounded-full border border-purple-500/20 bg-purple-500/10 px-2 py-0.5 text-[10px] text-purple-500"
										>Project</span
									>
								{/if}
							</div>
						</div>
					</div>
					<h3 class="mb-2 text-xl font-bold transition group-hover:text-orange-500">{n.title}</h3>
					<div class="prose prose-sm mb-6 line-clamp-3 flex-1 text-gray-400 prose-invert">
						{@html marked(n.content)}
					</div>
					<div
						class="flex items-center justify-between border-t border-[#222] pt-4 text-[10px] font-bold tracking-widest text-gray-500 uppercase"
					>
						<div class="flex items-center gap-2">
							{#if n.server}
								<Server size={12} />
								<span>{n.server.name}</span>
							{:else if n.application}
								<AppWindow size={12} />
								<span>{n.application.name}</span>
							{:else}
								<User size={12} />
								<span>Private</span>
							{/if}
						</div>
						<span>{new Date(n.createdAt).toLocaleDateString()}</span>
					</div>
				</a>

				<div class="absolute top-6 right-6 z-10">
					<form method="POST" action="?/delete" use:enhance>
						<input type="hidden" name="id" value={n.id} />
						<button
							class="p-1 text-gray-600 opacity-0 transition group-hover:opacity-100 hover:text-red-500"
						>
							<Trash2 size={16} />
						</button>
					</form>
				</div>
			</div>
		{:else}
			<div
				class="col-span-full text-center py-20 bg-[#111] border border-[#222] border-dashed rounded-3xl opacity-50"
			>
				<p>No notes found in this category.</p>
			</div>
		{/each}
	</div>
</div>

<style>
	:global(.prose) {
		max-width: none;
	}
</style>
