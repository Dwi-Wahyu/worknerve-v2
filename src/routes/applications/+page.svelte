<script lang="ts">
	import { enhance } from '$app/forms';
	import { ChevronLeft, Plus, Trash2, AppWindow, ExternalLink, Server as ServerIcon } from 'lucide-svelte';
	import AlertDialog from '$lib/AlertDialog.svelte';

	let { data, form } = $props();
	let showCreateModal = $state(false);
	let editingApp = $state<any>(null);
	
	let appToDelete = $state<string | null>(null);
	let showDeleteConfirm = $state(false);
	let deleteForm: HTMLFormElement;

	function openEditModal(app: any) {
		editingApp = { ...app };
	}

	function closeEditModal() {
		editingApp = null;
	}

	function confirmDelete(id: string) {
		appToDelete = id;
		showDeleteConfirm = true;
	}
</script>

<div class="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-10">
	<header class="mb-10 flex items-center justify-between">
		<div class="flex items-center gap-4">
			<a href="/" class="bg-[#1a1a1a] p-2 rounded-lg border border-[#333] hover:bg-[#222] transition">
				<ChevronLeft size={20} />
			</a>
			<div>
				<h1 class="text-3xl font-bold tracking-tight">Applications</h1>
				{#if data.serverIdFilter}
					<div class="flex items-center gap-2 mt-2">
						<span class="bg-purple-500/10 text-purple-500 text-[10px] px-2 py-0.5 rounded-full border border-purple-500/20">
							Filtered by Server
						</span>
						<a href="/applications" class="text-[10px] text-gray-500 hover:text-white underline">Clear filter</a>
					</div>
				{/if}
			</div>
		</div>
		<button 
			onclick={() => showCreateModal = true}
			class="bg-purple-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-purple-700 transition flex items-center gap-2">
			<Plus size={20} />
			Register App
		</button>
	</header>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
		{#each data.applications as app (app.id)}
			<div class="bg-[#111] border border-[#222] p-6 rounded-3xl group flex flex-col">
				<div class="flex justify-between items-start mb-4">
					<div class="bg-purple-500/10 p-3 rounded-2xl text-purple-500">
						{#if app.logo}
							<img src={app.logo} alt={app.name} class="w-7 h-7 object-cover rounded" />
						{:else}
							<AppWindow size={28} />
						{/if}
					</div>
					<button 
						onclick={() => confirmDelete(app.id)}
						class="text-gray-600 hover:text-red-500 transition opacity-0 group-hover:opacity-100 p-2"
					>
						<Trash2 size={20} />
					</button>
				</div>
				<h3 class="text-xl font-bold mb-1">{app.name}</h3>
				<div class="flex items-center gap-2 text-gray-500 text-sm mb-4">
					<ServerIcon size={14} />
					<span>{app.server?.name || 'Unassigned'}</span>
					{#if app.port}
						<span class="text-[#333]">|</span>
						<span>Port {app.port}</span>
					{/if}
				</div>
				{#if app.description}
					<p class="text-gray-400 text-sm mb-6 flex-1">{app.description}</p>
				{/if}
				<div class="flex gap-3 pt-4 border-t border-[#222]">
					{#if app.publicUrl}
						<a href={app.publicUrl} target="_blank" class="flex-1 bg-[#1a1a1a] text-xs font-medium py-2 rounded-lg border border-[#222] hover:bg-[#222] transition flex items-center justify-center gap-2">
							Visit <ExternalLink size={12} />
						</a>
					{/if}
					<button 
						onclick={() => openEditModal(app)}
						class="flex-1 bg-[#1a1a1a] text-xs font-medium py-2 rounded-lg border border-[#222] hover:bg-[#222] transition text-white">
						Edit
					</button>
				</div>
			</div>
		{:else}
			<div class="col-span-full text-center py-20 bg-[#111] border border-[#222] border-dashed rounded-3xl opacity-50">
				<p>No applications found. Register your first app to get started.</p>
			</div>
		{/each}
	</div>
</div>

<!-- Hidden delete form -->
<form method="POST" action="?/delete" use:enhance bind:this={deleteForm} class="hidden">
	<input type="hidden" name="id" value={appToDelete} />
</form>

<AlertDialog 
	bind:show={showDeleteConfirm} 
	title="Delete Application?"
	description="This will permanently remove the application and its configuration."
	onConfirm={() => deleteForm.requestSubmit()}
/>

{#if showCreateModal}
	<div class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
		<div class="bg-[#111] border border-[#222] w-full max-w-lg rounded-3xl p-8 shadow-2xl">
			<h2 class="text-2xl font-bold mb-6">Register New App</h2>
			<form method="POST" action="?/create" use:enhance={() => {
				return async ({ result, update }) => {
					await update();
					if (result.type === 'success') {
						showCreateModal = false;
					}
				};
			}}>
				<div class="space-y-4">
					<div class="space-y-2">
						<label for="name" class="text-sm font-medium text-gray-400">App Name</label>
						<input
							id="name"
							name="name"
							type="text"
							required
							placeholder="My Project"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-purple-500 transition"
						/>
					</div>
					<div class="grid grid-cols-2 gap-4">
						<div class="space-y-2">
							<label for="serverId" class="text-sm font-medium text-gray-400">Server</label>
							<select
								id="serverId"
								name="serverId"
								class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-purple-500 transition"
							>
								<option value="">None / External</option>
								{#each data.servers as srv (srv.id)}
									<option value={srv.id}>{srv.name}</option>
								{/each}
							</select>
						</div>
						<div class="space-y-2">
							<label for="port" class="text-sm font-medium text-gray-400">Port</label>
							<input
								id="port"
								name="port"
								type="number"
								placeholder="3000"
								class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-purple-500 transition"
							/>
						</div>
					</div>
					<div class="space-y-2">
						<label for="publicUrl" class="text-sm font-medium text-gray-400">Public URL</label>
						<input
							id="publicUrl"
							name="publicUrl"
							type="url"
							placeholder="https://my-app.com"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-purple-500 transition"
						/>
					</div>
					<div class="space-y-2">
						<label for="description" class="text-sm font-medium text-gray-400">Description</label>
						<textarea
							id="description"
							name="description"
							placeholder="App purpose and details..."
							rows="2"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-purple-500 transition"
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
						Register App
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

{#if editingApp}
	<div class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
		<div class="bg-[#111] border border-[#222] w-full max-w-lg rounded-3xl p-8 shadow-2xl">
			<h2 class="text-2xl font-bold mb-6">Edit Application</h2>
			<form method="POST" action="?/update" use:enhance={() => {
				return async ({ result, update }) => {
					await update();
					if (result.type === 'success') {
						editingApp = null;
					}
				};
			}}>
				<input type="hidden" name="id" value={editingApp.id} />
				<div class="space-y-4">
					<div class="space-y-2">
						<label for="edit-name" class="text-sm font-medium text-gray-400">App Name</label>
						<input
							id="edit-name"
							name="name"
							type="text"
							required
							bind:value={editingApp.name}
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-purple-500 transition"
						/>
					</div>
					<div class="grid grid-cols-2 gap-4">
						<div class="space-y-2">
							<label for="edit-serverId" class="text-sm font-medium text-gray-400">Server</label>
							<select
								id="edit-serverId"
								name="serverId"
								bind:value={editingApp.serverId}
								class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-purple-500 transition"
							>
								<option value="">None / External</option>
								{#each data.servers as srv (srv.id)}
									<option value={srv.id}>{srv.name}</option>
								{/each}
							</select>
						</div>
						<div class="space-y-2">
							<label for="edit-port" class="text-sm font-medium text-gray-400">Port</label>
							<input
								id="edit-port"
								name="port"
								type="number"
								bind:value={editingApp.port}
								class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-purple-500 transition"
							/>
						</div>
					</div>
					<div class="space-y-2">
						<label for="edit-publicUrl" class="text-sm font-medium text-gray-400">Public URL</label>
						<input
							id="edit-publicUrl"
							name="publicUrl"
							type="url"
							bind:value={editingApp.publicUrl}
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-purple-500 transition"
						/>
					</div>
					<div class="space-y-2">
						<label for="edit-description" class="text-sm font-medium text-gray-400">Description</label>
						<textarea
							id="edit-description"
							name="description"
							bind:value={editingApp.description}
							rows="2"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-purple-500 transition"
						></textarea>
					</div>
				</div>
				<div class="flex gap-4 mt-8">
					<button 
						type="button"
						onclick={closeEditModal}
						class="flex-1 bg-[#222] text-white font-bold py-3 rounded-2xl hover:bg-[#333] transition"
					>
						Cancel
					</button>
					<button 
						type="submit"
						class="flex-1 bg-white text-black font-bold py-3 rounded-2xl hover:bg-gray-200 transition"
					>
						Save Changes
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}
