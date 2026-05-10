<!-- Worknerve Notes Page -->
<script lang="ts">
	import { enhance } from '$app/forms';
	import { ChevronLeft, Plus, Trash2, BookOpen, User, Server, AppWindow } from 'lucide-svelte';
	import { marked } from 'marked';

	let { data, form } = $props();
	let showCreateModal = $state(false);
	let activeTab = $state('all'); // all, personal, project
	let relType = $state('none');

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
		<button 
			onclick={() => showCreateModal = true}
			class="bg-orange-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-orange-700 transition flex items-center gap-2">
			<Plus size={20} />
			New Note
		</button>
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
		{#each filteredNotes as n}
			<div class="bg-[#111] border border-[#222] p-6 rounded-3xl group flex flex-col hover:border-[#333] transition">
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
					<form method="POST" action="?/delete" use:enhance>
						<input type="hidden" name="id" value={n.id} />
						<button class="text-gray-600 hover:text-red-500 transition opacity-0 group-hover:opacity-100 p-1">
							<Trash2 size={16} />
						</button>
					</form>
				</div>
				<h3 class="text-xl font-bold mb-2">{n.title}</h3>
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
			</div>
		{:else}
			<div class="col-span-full text-center py-20 bg-[#111] border border-[#222] border-dashed rounded-3xl opacity-50">
				<p>No notes found in this category.</p>
			</div>
		{/each}
	</div>
</div>

{#if showCreateModal}
	<div class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
		<div class="bg-[#111] border border-[#222] w-full max-w-2xl rounded-3xl p-8 shadow-2xl">
			<h2 class="text-2xl font-bold mb-6">Create New Note</h2>
			<form method="POST" action="?/create" use:enhance={() => {
				return async ({ result, update }) => {
					await update();
					if (result.type === 'success') {
						showCreateModal = false;
						relType = 'none';
					}
				};
			}}>
				<div class="space-y-4">
					<div class="space-y-2">
						<label for="title" class="text-sm font-medium text-gray-400">Title</label>
						<input
							id="title"
							name="title"
							type="text"
							required
							placeholder="Note Title"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-orange-500 transition"
						/>
					</div>
					
					<div class="grid grid-cols-2 gap-4">
						<div class="space-y-2">
							<label for="relType" class="text-sm font-medium text-gray-400">Link to (Optional)</label>
							<select
								id="relType"
								bind:value={relType}
								class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-orange-500 transition"
							>
								<option value="none">None (Personal)</option>
								<option value="server">Server</option>
								<option value="app">Application</option>
							</select>
						</div>
						
						{#if relType === 'server'}
							<div class="space-y-2">
								<label for="serverId" class="text-sm font-medium text-gray-400">Select Server</label>
								<select
									id="serverId"
									name="serverId"
									required
									class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-orange-500 transition"
								>
									<option value="">Choose Server</option>
									{#each data.servers as s}
										<option value={s.id}>{s.name}</option>
									{/each}
								</select>
							</div>
						{:else if relType === 'app'}
							<div class="space-y-2">
								<label for="applicationId" class="text-sm font-medium text-gray-400">Select App</label>
								<select
									id="applicationId"
									name="applicationId"
									required
									class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-orange-500 transition"
								>
									<option value="">Choose App</option>
									{#each data.applications as a}
										<option value={a.id}>{a.name}</option>
									{/each}
								</select>
							</div>
						{/if}
					</div>

					<div class="space-y-2">
						<label for="content" class="text-sm font-medium text-gray-400">Content (Markdown)</label>
						<textarea
							id="content"
							name="content"
							required
							placeholder="Write your note here..."
							rows="8"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-orange-500 transition font-mono text-sm"
						></textarea>
					</div>
				</div>
				<div class="flex gap-4 mt-8">
					<button 
						type="button"
						onclick={() => showCreateModal = false}
						class="flex-1 bg-[#222] text-white font-bold py-3 rounded-2xl hover:bg-[#333] transition"
					>
						Cancel
					</button>
					<button 
						type="submit"
						class="flex-1 bg-white text-black font-bold py-3 rounded-2xl hover:bg-gray-200 transition"
					>
						Save Note
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}
