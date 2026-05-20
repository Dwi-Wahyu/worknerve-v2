<!-- Worknerve Notes Page -->
<script lang="ts">
	import { enhance } from '$app/forms';
	import { ChevronLeft, Plus, Trash2, BookOpen, User, Server, AppWindow } from 'lucide-svelte';
	import { marked } from 'marked';

	let { data, form } = $props();
	let activeTab = $state('all'); // all, personal, project

	const filteredNotes = $derived(
		data.notes.filter(n => {
			if (activeTab === 'personal') return !n.serverId && !n.applicationId;
			if (activeTab === 'project') return n.serverId || n.applicationId;
			return true;
		})
	);
</script>

<div class="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-10">
	<header class="mb-10 flex items-center justify-between">
		<div class="flex items-center gap-4">
			<a href="/" class="bg-[#1a1a1a] p-2 rounded-lg border border-[#333] hover:bg-[#222] transition">
				<ChevronLeft size={20} />
			</a>
			<h1 class="text-3xl font-bold tracking-tight">Notes</h1>
		</div>
		<a 
			href="/notes/new"
			class="bg-orange-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-orange-700 transition flex items-center gap-2">
			<Plus size={20} />
			New Note
		</a>
	</header>

	<div class="flex gap-2 mb-8 bg-[#111] p-1 rounded-xl w-fit border border-[#222]">
		<button 
			onclick={() => activeTab = 'all'}
			class="px-4 py-2 rounded-lg text-sm font-medium transition {activeTab === 'all' ? 'bg-[#222] text-white' : 'text-gray-500 hover:text-gray-300'}">
			All
		</button>
		<button 
			onclick={() => activeTab = 'personal'}
			class="px-4 py-2 rounded-lg text-sm font-medium transition {activeTab === 'personal' ? 'bg-[#222] text-white' : 'text-gray-500 hover:text-gray-300'}">
			Personal
		</button>
		<button 
			onclick={() => activeTab = 'project'}
			class="px-4 py-2 rounded-lg text-sm font-medium transition {activeTab === 'project' ? 'bg-[#222] text-white' : 'text-gray-500 hover:text-gray-300'}">
			Project
		</button>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
		{#each filteredNotes as n (n.id)}
			<div class="group relative">
				<a 
					href="/notes/{n.id}" 
					class="block h-full bg-[#111] border border-[#222] p-6 rounded-3xl flex flex-col hover:border-orange-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/5"
				>
					<div class="flex justify-between items-start mb-4">
						<div class="flex items-center gap-2">
							<div class="bg-orange-500/10 p-2 rounded-xl text-orange-500">
								<BookOpen size={20} />
							</div>
							<div class="flex gap-1">
								{#if !n.serverId && !n.applicationId}
									<span class="bg-blue-500/10 text-blue-500 text-[10px] px-2 py-0.5 rounded-full border border-blue-500/20">Personal</span>
								{:else}
									<span class="bg-purple-500/10 text-purple-500 text-[10px] px-2 py-0.5 rounded-full border border-purple-500/20">Project</span>
								{/if}
							</div>
						</div>
					</div>
					<h3 class="text-xl font-bold mb-2 group-hover:text-orange-500 transition">{n.title}</h3>
					<div class="prose prose-invert prose-sm line-clamp-3 text-gray-400 mb-6 flex-1">
						{@html marked(n.content)}
					</div>
					<div class="flex items-center justify-between pt-4 border-t border-[#222] text-[10px] text-gray-500 uppercase tracking-widest font-bold">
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
						<button class="text-gray-600 hover:text-red-500 transition opacity-0 group-hover:opacity-100 p-1">
							<Trash2 size={16} />
						</button>
					</form>
				</div>
			</div>
		{:else}
			<div class="col-span-full text-center py-20 bg-[#111] border border-[#222] border-dashed rounded-3xl opacity-50">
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
