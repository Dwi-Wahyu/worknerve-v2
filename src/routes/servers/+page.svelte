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

<div class="min-h-screen bg-background p-6 text-white md:p-10">
	<header class="mb-10 flex items-center justify-between">
		<div class="flex items-center gap-4">
			<a
				href="/"
				class="rounded-lg border border-[#333] bg-[#1a1a1a] p-2 transition hover:bg-[#222]"
			>
				<ChevronLeft size={20} />
			</a>
			<h1 class="text-3xl font-bold tracking-tight">Servers</h1>
		</div>
		<button
			onclick={() => (showCreateModal = true)}
			class="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 font-medium text-white transition hover:bg-emerald-700"
		>
			<Plus size={20} />
			Add Server
		</button>
	</header>

	<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
		{#each data.servers as srv (srv.id)}
			<div class="group flex flex-col rounded-3xl border border-[#222] bg-[#111] p-6">
				<div class="mb-4 flex items-start justify-between">
					<div class="rounded-2xl bg-emerald-500/10 p-3 text-emerald-500">
						<Server size={28} />
					</div>
					<button
						onclick={() => confirmDelete(srv.id)}
						class="p-2 text-gray-600 opacity-0 transition group-hover:opacity-100 hover:text-red-500"
					>
						<Trash2 size={20} />
					</button>
				</div>
				<h3 class="mb-1 text-xl font-bold">{srv.name}</h3>
				<div class="mb-4 flex items-center gap-2 text-sm text-gray-500">
					<Globe size={14} />
					<span>{srv.ip || 'Local/Internal'}</span>
				</div>
				{#if srv.description}
					<p class="mb-6 flex-1 text-sm text-gray-400">{srv.description}</p>
				{/if}
				<div class="flex gap-3 border-t border-[#222] pt-4">
					<a
						href="/applications?serverId={srv.id}"
						class="flex flex-1 items-center justify-center rounded-lg border border-[#222] bg-[#1a1a1a] py-2 text-center text-xs font-medium transition hover:bg-[#222]"
					>
						View Apps
					</a>
					<button
						onclick={() => openEditModal(srv)}
						class="flex-1 rounded-lg border border-[#222] bg-[#1a1a1a] py-2 text-xs font-medium text-white transition hover:bg-[#222]"
					>
						Edit
					</button>
				</div>
			</div>
		{:else}
			<div
				class="col-span-full text-center py-20 bg-[#111] border border-[#222] border-dashed rounded-3xl opacity-50"
			>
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
	<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm">
		<div class="w-full max-w-lg rounded-3xl border border-[#222] bg-[#111] p-8 shadow-2xl">
			<h2 class="mb-6 text-2xl font-bold">Add New Server</h2>
			<form
				method="POST"
				action="?/create"
				use:enhance={() => {
					return async ({ result, update }) => {
						await update();
						if (result.type === 'success') {
							showCreateModal = false;
						}
					};
				}}
			>
				<div class="space-y-4">
					<div class="space-y-2">
						<label for="name" class="text-sm font-medium text-gray-400">Server Name</label>
						<input
							id="name"
							name="name"
							type="text"
							required
							placeholder="Production Main"
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-emerald-500 focus:outline-none"
						/>
					</div>
					<div class="space-y-2">
						<label for="ip" class="text-sm font-medium text-gray-400">IP Address / Host</label>
						<input
							id="ip"
							name="ip"
							type="text"
							placeholder="1.2.3.4"
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-emerald-500 focus:outline-none"
						/>
					</div>
					<div class="space-y-2">
						<label for="description" class="text-sm font-medium text-gray-400">Description</label>
						<textarea
							id="description"
							name="description"
							placeholder="What is this server used for?"
							rows="3"
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-emerald-500 focus:outline-none"
						></textarea>
					</div>
				</div>
				<div class="mt-8 flex gap-4">
					<button
						type="button"
						onclick={() => (showCreateModal = false)}
						class="flex-1 rounded-2xl bg-[#222] py-3 font-bold text-white transition hover:bg-[#333]"
					>
						Cancel
					</button>
					<button
						type="submit"
						class="flex-1 rounded-2xl bg-white py-3 font-bold text-black transition hover:bg-gray-200"
					>
						Add Server
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

{#if editingServer}
	<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm">
		<div class="w-full max-w-lg rounded-3xl border border-[#222] bg-[#111] p-8 shadow-2xl">
			<h2 class="mb-6 text-2xl font-bold">Edit Server</h2>
			<form
				method="POST"
				action="?/update"
				use:enhance={() => {
					return async ({ result, update }) => {
						await update();
						if (result.type === 'success') {
							editingServer = null;
						}
					};
				}}
			>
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
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-emerald-500 focus:outline-none"
						/>
					</div>
					<div class="space-y-2">
						<label for="edit-ip" class="text-sm font-medium text-gray-400">IP Address / Host</label>
						<input
							id="edit-ip"
							name="ip"
							type="text"
							bind:value={editingServer.ip}
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-emerald-500 focus:outline-none"
						/>
					</div>
					<div class="space-y-2">
						<label for="edit-description" class="text-sm font-medium text-gray-400"
							>Description</label
						>
						<textarea
							id="edit-description"
							name="description"
							bind:value={editingServer.description}
							rows="3"
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-emerald-500 focus:outline-none"
						></textarea>
					</div>
				</div>
				<div class="mt-8 flex gap-4">
					<button
						type="button"
						onclick={closeEditModal}
						class="flex-1 rounded-2xl bg-[#222] py-3 font-bold text-white transition hover:bg-[#333]"
					>
						Cancel
					</button>
					<button
						type="submit"
						class="flex-1 rounded-2xl bg-white py-3 font-bold text-black transition hover:bg-gray-200"
					>
						Save Changes
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}
