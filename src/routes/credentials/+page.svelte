<script lang="ts">
	import { enhance } from '$app/forms';
	import { ChevronLeft, Plus, Trash2, Lock, Unlock, Eye, EyeOff, Server, AppWindow, Copy, Check, Pencil } from 'lucide-svelte';
	import AlertDialog from '$lib/AlertDialog.svelte';

	let { data, form } = $props();
	let showCreateModal = $state(false);
	let showUnlockModal = $state(!data.isUnlocked);
	let editingCred = $state<any>(null);
	let copiedId = $state('');
	
	let credToDelete = $state<string | null>(null);
	let showDeleteConfirm = $state(false);
	let deleteForm: HTMLFormElement;

	$effect(() => {
		showUnlockModal = !data.isUnlocked;
	});

	async function copyToClipboard(text: string, id: string) {
		await navigator.clipboard.writeText(text);
		copiedId = id;
		setTimeout(() => copiedId = '', 2000);
	}

	function openEditModal(cred: any) {
		editingCred = { ...cred };
	}

	function closeEditModal() {
		editingCred = null;
	}

	function confirmDelete(id: string) {
		credToDelete = id;
		showDeleteConfirm = true;
	}
</script>

<div class="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-10">
	<header class="mb-10 flex items-center justify-between">
		<div class="flex items-center gap-4">
			<a href="/" class="bg-[#1a1a1a] p-2 rounded-lg border border-[#333] hover:bg-[#222] transition">
				<ChevronLeft size={20} />
			</a>
			<h1 class="text-3xl font-bold tracking-tight">Credential Vault</h1>
		</div>
		<div class="flex gap-4">
			{#if data.isUnlocked}
				<form method="POST" action="?/lock" use:enhance>
					<button class="bg-[#1a1a1a] border border-[#333] text-gray-400 px-4 py-2 rounded-xl font-medium hover:bg-[#222] transition flex items-center gap-2">
						<Lock size={18} />
						Lock Vault
					</button>
				</form>
			{/if}
			<button 
				onclick={() => showCreateModal = true}
				class="bg-blue-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-blue-700 transition flex items-center gap-2">
				<Plus size={20} />
				Add Credential
			</button>
		</div>
	</header>

	{#if !data.isUnlocked}
		<div class="bg-blue-500/10 border border-blue-500/20 rounded-3xl p-10 text-center max-w-2xl mx-auto flex flex-col items-center">
			<div class="bg-blue-500/10 p-5 rounded-full text-blue-500 mb-6">
				<Lock size={48} />
			</div>
			<h2 class="text-2xl font-bold mb-4">Vault is Locked</h2>
			<p class="text-gray-400 mb-8">Please enter your Credential PIN to view and manage sensitive data.</p>
			<button 
				onclick={() => showUnlockModal = true}
				class="bg-white text-black font-bold py-3 px-10 rounded-2xl hover:bg-gray-200 transition">
				Unlock with PIN
			</button>
			{#if !data.hasPin}
				<p class="mt-6 text-sm text-orange-500">
					You haven't set a PIN yet. Go to <a href="/settings" class="underline">Settings</a> to set one.
				</p>
			{/if}
		</div>
	{/if}

	<div class="grid grid-cols-1 gap-4 mt-8">
		{#each data.credentials as cred (cred.id)}
			<div class="bg-[#111] border border-[#222] p-6 rounded-3xl group flex flex-col md:flex-row md:items-center justify-between gap-6">
				<div class="flex items-center gap-4 flex-1">
					<div class="bg-blue-500/10 p-3 rounded-2xl text-blue-500">
						<Lock size={24} />
					</div>
					<div class="flex-1">
						<div class="flex items-center gap-2 mb-1">
							<h3 class="font-bold text-lg text-gray-200">{cred.key}</h3>
							<div class="flex gap-1">
								{#if cred.server}
									<span class="bg-[#1a1a1a] text-gray-500 text-[10px] px-2 py-0.5 rounded-full border border-[#222] flex items-center gap-1">
										<Server size={10} /> {cred.server.name}
									</span>
								{/if}
								{#if cred.application}
									<span class="bg-[#1a1a1a] text-gray-500 text-[10px] px-2 py-0.5 rounded-full border border-[#222] flex items-center gap-1">
										<AppWindow size={10} /> {cred.application.name}
									</span>
								{/if}
							</div>
						</div>
						<div class="flex items-center gap-3">
							<code class="bg-[#1a1a1a] px-3 py-1 rounded-lg text-sm font-mono text-blue-400 truncate max-w-xs md:max-w-md">
								{cred.value}
							</code>
							{#if data.isUnlocked}
								<button 
									onclick={() => copyToClipboard(cred.value, cred.id)}
									class="text-gray-500 hover:text-white transition">
									{#if copiedId === cred.id}
										<Check size={16} class="text-emerald-500" />
									{:else}
										<Copy size={16} />
									{/if}
								</button>
							{/if}
						</div>
					</div>
				</div>
				<div class="flex items-center gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-[#222]">
					{#if data.isUnlocked}
						<button 
							onclick={() => openEditModal(cred)}
							class="text-gray-600 hover:text-blue-500 transition opacity-0 group-hover:opacity-100 p-2">
							<Pencil size={20} />
						</button>
					{/if}
					<button 
						onclick={() => confirmDelete(cred.id)}
						class="text-gray-600 hover:text-red-500 transition opacity-0 group-hover:opacity-100 p-2">
						<Trash2 size={20} />
					</button>
				</div>
			</div>
		{:else}
			{#if data.isUnlocked}
				<div class="text-center py-20 bg-[#111] border border-[#222] border-dashed rounded-3xl opacity-50">
					<p>Your vault is empty. Add your first credential.</p>
				</div>
			{/if}
		{/each}
	</div>
</div>

<!-- Hidden delete form -->
<form method="POST" action="?/delete" use:enhance bind:this={deleteForm} class="hidden">
	<input type="hidden" name="id" value={credToDelete} />
</form>

<AlertDialog 
	bind:show={showDeleteConfirm} 
	title="Delete Credential?"
	description="This will permanently remove the credential from your vault."
	onConfirm={() => deleteForm.requestSubmit()}
/>

{#if showUnlockModal && !data.isUnlocked}
	<div class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
		<div class="bg-[#111] border border-[#222] w-full max-sm rounded-3xl p-8 shadow-2xl">
			<div class="text-center mb-6">
				<div class="inline-flex bg-blue-500/10 p-3 rounded-2xl text-blue-500 mb-4">
					<Unlock size={32} />
				</div>
				<h2 class="text-2xl font-bold">Unlock Vault</h2>
			</div>

			<form method="POST" action="?/unlock" use:enhance={() => {
				return async ({ result, update }) => {
					await update();
					if (result.type === 'success') {
						showUnlockModal = false;
					}
				};
			}}>
				<div class="space-y-4 text-center">
					<div class="space-y-2">
						<label for="pin" class="text-sm font-medium text-gray-400">Credential PIN</label>
						<input
							id="pin"
							name="pin"
							type="password"
							inputmode="numeric"
							pattern="[0-9]*"
							required
							autofocus
							placeholder="••••"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-4 text-center text-2xl tracking-[1em] focus:outline-none focus:border-blue-500 transition"
						/>
					</div>
					{#if form?.message}
						<p class="text-red-500 text-sm">{form.message}</p>
					{/if}
					<div class="flex gap-4 mt-6">
						<button 
							type="button"
							onclick={() => showUnlockModal = false}
							class="flex-1 bg-[#222] text-white font-bold py-3 rounded-2xl hover:bg-[#333] transition"
						>
							Cancel
						</button>
						<button 
							type="submit"
							class="flex-1 bg-white text-black font-bold py-3 rounded-2xl hover:bg-gray-200 transition"
						>
							Unlock
						</button>
					</div>
				</div>
			</form>
		</div>
	</div>
{/if}

{#if showCreateModal}
	<div class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
		<div class="bg-[#111] border border-[#222] w-full max-w-lg rounded-3xl p-8 shadow-2xl">
			<h2 class="text-2xl font-bold mb-6">Add Credential</h2>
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
						<label for="key" class="text-sm font-medium text-gray-400">Key / Name</label>
						<input
							id="key"
							name="key"
							type="text"
							required
							placeholder="DATABASE_URL"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-blue-500 transition"
						/>
					</div>
					<div class="space-y-2">
						<label for="value" class="text-sm font-medium text-gray-400">Value (Secret)</label>
						<input
							id="value"
							name="value"
							type="password"
							required
							placeholder="••••••••"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-blue-500 transition"
						/>
					</div>
					<div class="grid grid-cols-2 gap-4">
						<div class="space-y-2">
							<label for="serverId" class="text-sm font-medium text-gray-400">Link to Server</label>
							<select
								id="serverId"
								name="serverId"
								class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-blue-500 transition"
							>
								<option value="">None</option>
								{#each data.servers as srv (srv.id)}
									<option value={srv.id}>{srv.name}</option>
								{/each}
							</select>
						</div>
						<div class="space-y-2">
							<label for="applicationId" class="text-sm font-medium text-gray-400">Link to App</label>
							<select
								id="applicationId"
								name="applicationId"
								class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-blue-500 transition"
							>
								<option value="">None</option>
								{#each data.applications as app (app.id)}
									<option value={app.id}>{app.name}</option>
								{/each}
							</select>
						</div>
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
						Add Credential
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

{#if editingCred}
	<div class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
		<div class="bg-[#111] border border-[#222] w-full max-w-lg rounded-3xl p-8 shadow-2xl">
			<h2 class="text-2xl font-bold mb-6">Edit Credential</h2>
			<form method="POST" action="?/update" use:enhance={() => {
				return async ({ result, update }) => {
					await update();
					if (result.type === 'success') {
						editingCred = null;
					}
				};
			}}>
				<input type="hidden" name="id" value={editingCred.id} />
				<div class="space-y-4">
					<div class="space-y-2">
						<label for="edit-key" class="text-sm font-medium text-gray-400">Key / Name</label>
						<input
							id="edit-key"
							name="key"
							type="text"
							required
							bind:value={editingCred.key}
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-blue-500 transition"
						/>
					</div>
					<div class="space-y-2">
						<label for="edit-value" class="text-sm font-medium text-gray-400">Value (Secret)</label>
						<input
							id="edit-value"
							name="value"
							type="password"
							required
							bind:value={editingCred.value}
							placeholder="Keep current or enter new"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-blue-500 transition"
						/>
					</div>
					<div class="grid grid-cols-2 gap-4">
						<div class="space-y-2">
							<label for="edit-serverId" class="text-sm font-medium text-gray-400">Link to Server</label>
							<select
								id="edit-serverId"
								name="serverId"
								bind:value={editingCred.serverId}
								class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-blue-500 transition"
							>
								<option value="">None</option>
								{#each data.servers as srv (srv.id)}
									<option value={srv.id}>{srv.name}</option>
								{/each}
							</select>
						</div>
						<div class="space-y-2">
							<label for="edit-applicationId" class="text-sm font-medium text-gray-400">Link to App</label>
							<select
								id="edit-applicationId"
								name="applicationId"
								bind:value={editingCred.applicationId}
								class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-blue-500 transition"
							>
								<option value="">None</option>
								{#each data.applications as app (app.id)}
									<option value={app.id}>{app.name}</option>
								{/each}
							</select>
						</div>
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
