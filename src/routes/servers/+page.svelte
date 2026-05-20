<script lang="ts">
	import { enhance } from '$app/forms';
	import { ChevronLeft, Plus, Trash2, Server, Globe, Info } from 'lucide-svelte';
	import AlertDialog from '$lib/AlertDialog.svelte';

	let { data, form } = $props();
	let showCreateModal = $state(false);
	let editingServer = $state<any>(null);
	
	let serverToDelete = $state<string | null>(null);
	let showDeleteConfirm = $state(false);
	let deleteForm: HTMLFormElement;

	function openEditModal(srv: any) {
		editingServer = { ...srv };
	}

	function closeEditModal() {
		editingServer = null;
	}

	function confirmDelete(id: string) {
		serverToDelete = id;
		showDeleteConfirm = true;
	}
</script>

<div class="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-10">
	<header class="mb-10 flex items-center justify-between">
		<div class="flex items-center gap-4">
			<a href="/" class="bg-[#1a1a1a] p-2 rounded-lg border border-[#333] hover:bg-[#222] transition">
				<ChevronLeft size={20} />
			</a>
			<h1 class="text-3xl font-bold tracking-tight">Servers</h1>
		</div>
		<button 
			onclick={() => showCreateModal = true}
			class="bg-emerald-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-emerald-700 transition flex items-center gap-2">
			<Plus size={20} />
			Add Server
		</button>
	</header>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
		{#each data.servers as srv (srv.id)}
			<div class="bg-[#111] border border-[#222] p-6 rounded-3xl group flex flex-col">
				<div class="flex justify-between items-start mb-4">
					<div class="bg-emerald-500/10 p-3 rounded-2xl text-emerald-500">
						<Server size={28} />
					</div>
					<button 
						onclick={() => confirmDelete(srv.id)}
						class="text-gray-600 hover:text-red-500 transition opacity-0 group-hover:opacity-100 p-2">
						<Trash2 size={20} />
					</button>
				</div>
				<h3 class="text-xl font-bold mb-1">{srv.name}</h3>
				<div class="flex items-center gap-2 text-gray-500 text-sm mb-4">
					<Globe size={14} />
					<span>{srv.ip || 'Local/Internal'}</span>
				</div>
				{#if srv.description}
					<p class="text-gray-400 text-sm mb-6 flex-1">{srv.description}</p>
				{/if}
				<div class="flex gap-3 pt-4 border-t border-[#222]">
					<a href="/applications?serverId={srv.id}" class="flex-1 bg-[#1a1a1a] text-xs font-medium py-2 rounded-lg border border-[#222] hover:bg-[#222] transition text-center flex items-center justify-center">
						View Apps
					</a>
					<button 
						onclick={() => openEditModal(srv)}
						class="flex-1 bg-[#1a1a1a] text-xs font-medium py-2 rounded-lg border border-[#222] hover:bg-[#222] transition text-white">
						Edit
					</button>
				</div>
			</div>
		{:else}
			<div class="col-span-full text-center py-20 bg-[#111] border border-[#222] border-dashed rounded-3xl opacity-50">
				<p>No servers found. Add your first server to get started.</p>
			</div>
		{/each}
	</div>
</div>

<!-- Hidden delete form -->
<form method="POST" action="?/delete" use:enhance bind:this={deleteForm} class="hidden">
	<input type="hidden" name="id" value={serverToDelete} />
</form>

<AlertDialog 
	bind:show={showDeleteConfirm} 
	title="Delete Server?"
	description="This will permanently remove the server. Note: Apps linked to this server will not be deleted but will lose their server link."
	onConfirm={() => deleteForm.requestSubmit()}
/>

{#if showCreateModal}
	<div class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
		<div class="bg-[#111] border border-[#222] w-full max-w-lg rounded-3xl p-8 shadow-2xl">
			<h2 class="text-2xl font-bold mb-6">Add New Server</h2>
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
						<label for="name" class="text-sm font-medium text-gray-400">Server Name</label>
						<input
							id="name"
							name="name"
							type="text"
							required
							placeholder="Production Main"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-emerald-500 transition"
						/>
					</div>
					<div class="space-y-2">
						<label for="ip" class="text-sm font-medium text-gray-400">IP Address / Host</label>
						<input
							id="ip"
							name="ip"
							type="text"
							placeholder="1.2.3.4"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-emerald-500 transition"
						/>
					</div>
					<div class="space-y-2">
						<label for="description" class="text-sm font-medium text-gray-400">Description</label>
						<textarea
							id="description"
							name="description"
							placeholder="What is this server used for?"
							rows="3"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-emerald-500 transition"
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
						Add Server
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

{#if editingServer}
	<div class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
		<div class="bg-[#111] border border-[#222] w-full max-w-lg rounded-3xl p-8 shadow-2xl">
			<h2 class="text-2xl font-bold mb-6">Edit Server</h2>
			<form method="POST" action="?/update" use:enhance={() => {
				return async ({ result, update }) => {
					await update();
					if (result.type === 'success') {
						editingServer = null;
					}
				};
			}}>
				<input type="hidden" name="id" value={editingServer.id} />
				<div class="space-y-4">
					<div class="space-y-2">
						<label for="edit-name" class="text-sm font-medium text-gray-400">Server Name</label>
						<input
							id="edit-name"
							name="name"
							type="text"
							required
							bind:value={editingServer.name}
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-emerald-500 transition"
						/>
					</div>
					<div class="space-y-2">
						<label for="edit-ip" class="text-sm font-medium text-gray-400">IP Address / Host</label>
						<input
							id="edit-ip"
							name="ip"
							type="text"
							bind:value={editingServer.ip}
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-emerald-500 transition"
						/>
					</div>
					<div class="space-y-2">
						<label for="edit-description" class="text-sm font-medium text-gray-400">Description</label>
						<textarea
							id="edit-description"
							name="description"
							bind:value={editingServer.description}
							rows="3"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-emerald-500 transition"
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
