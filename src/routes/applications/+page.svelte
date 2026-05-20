<script lang="ts">
	import { enhance } from '$app/forms';
	import {
		ChevronLeft,
		Plus,
		Trash2,
		AppWindow,
		ExternalLink,
		Server as ServerIcon
	} from 'lucide-svelte';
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

<div class="min-h-screen bg-background p-6 text-white md:p-10">
	<header class="mb-10 flex items-center justify-between">
		<div class="flex items-center gap-4">
			<a
				href="/"
				class="rounded-lg border border-[#333] bg-[#1a1a1a] p-2 transition hover:bg-[#222]"
			>
				<ChevronLeft size={20} />
			</a>
			<div>
				<h1 class="text-3xl font-bold tracking-tight">Applications</h1>
				{#if data.serverIdFilter}
					<div class="mt-2 flex items-center gap-2">
						<span
							class="rounded-full border border-purple-500/20 bg-purple-500/10 px-2 py-0.5 text-[10px] text-purple-500"
						>
							Filtered by Server
						</span>
						<a href="/applications" class="text-[10px] text-gray-500 underline hover:text-white"
							>Clear filter</a
						>
					</div>
				{/if}
			</div>
		</div>
		<button
			onclick={() => (showCreateModal = true)}
			class="flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2 font-medium text-white transition hover:bg-purple-700"
		>
			<Plus size={20} />
			Register App
		</button>
	</header>

	<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
		{#each data.applications as app (app.id)}
			<div class="group flex flex-col rounded-3xl border border-[#222] bg-[#111] p-6">
				<div class="mb-4 flex items-start justify-between">
					<div class="rounded-2xl bg-purple-500/10 p-3 text-purple-500">
						{#if app.logo}
							<img src={app.logo} alt={app.name} class="h-7 w-7 rounded object-cover" />
						{:else}
							<AppWindow size={28} />
						{/if}
					</div>
					<button
						onclick={() => confirmDelete(app.id)}
						class="p-2 text-gray-600 opacity-0 transition group-hover:opacity-100 hover:text-red-500"
					>
						<Trash2 size={20} />
					</button>
				</div>
				<h3 class="mb-1 text-xl font-bold">{app.name}</h3>
				<div class="mb-4 flex items-center gap-2 text-sm text-gray-500">
					<ServerIcon size={14} />
					<span>{app.server?.name || 'Unassigned'}</span>
					{#if app.port}
						<span class="text-[#333]">|</span>
						<span>Port {app.port}</span>
					{/if}
				</div>
				{#if app.description}
					<p class="mb-6 flex-1 text-sm text-gray-400">{app.description}</p>
				{/if}
				<div class="flex gap-3 border-t border-[#222] pt-4">
					{#if app.publicUrl}
						<a
							href={app.publicUrl}
							target="_blank"
							class="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#222] bg-[#1a1a1a] py-2 text-xs font-medium transition hover:bg-[#222]"
						>
							Visit <ExternalLink size={12} />
						</a>
					{/if}
					<button
						onclick={() => openEditModal(app)}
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
	<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm">
		<div class="w-full max-w-lg rounded-3xl border border-[#222] bg-[#111] p-8 shadow-2xl">
			<h2 class="mb-6 text-2xl font-bold">Register New App</h2>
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
						<label for="name" class="text-sm font-medium text-gray-400">App Name</label>
						<input
							id="name"
							name="name"
							type="text"
							required
							placeholder="My Project"
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-purple-500 focus:outline-none"
						/>
					</div>
					<div class="grid grid-cols-2 gap-4">
						<div class="space-y-2">
							<label for="serverId" class="text-sm font-medium text-gray-400">Server</label>
							<select
								id="serverId"
								name="serverId"
								class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-purple-500 focus:outline-none"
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
								class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-purple-500 focus:outline-none"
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
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-purple-500 focus:outline-none"
						/>
					</div>
					<div class="space-y-2">
						<label for="description" class="text-sm font-medium text-gray-400">Description</label>
						<textarea
							id="description"
							name="description"
							placeholder="App purpose and details..."
							rows="2"
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-purple-500 focus:outline-none"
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
						Register App
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

{#if editingApp}
	<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm">
		<div class="w-full max-w-lg rounded-3xl border border-[#222] bg-[#111] p-8 shadow-2xl">
			<h2 class="mb-6 text-2xl font-bold">Edit Application</h2>
			<form
				method="POST"
				action="?/update"
				use:enhance={() => {
					return async ({ result, update }) => {
						await update();
						if (result.type === 'success') {
							editingApp = null;
						}
					};
				}}
			>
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
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-purple-500 focus:outline-none"
						/>
					</div>
					<div class="grid grid-cols-2 gap-4">
						<div class="space-y-2">
							<label for="edit-serverId" class="text-sm font-medium text-gray-400">Server</label>
							<select
								id="edit-serverId"
								name="serverId"
								bind:value={editingApp.serverId}
								class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-purple-500 focus:outline-none"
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
								class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-purple-500 focus:outline-none"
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
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-purple-500 focus:outline-none"
						/>
					</div>
					<div class="space-y-2">
						<label for="edit-description" class="text-sm font-medium text-gray-400"
							>Description</label
						>
						<textarea
							id="edit-description"
							name="description"
							bind:value={editingApp.description}
							rows="2"
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-purple-500 focus:outline-none"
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
