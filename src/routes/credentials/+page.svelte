<script lang="ts">
	import { enhance } from '$app/forms';
	import {
		ChevronLeft,
		Plus,
		Trash2,
		Lock,
		Unlock,
		Eye,
		EyeOff,
		Server,
		AppWindow,
		Copy,
		Check,
		Pencil
	} from 'lucide-svelte';
	import AlertDialog from '$lib/AlertDialog.svelte';

	let { data, form } = $props();
	let showCreateModal = $state(false);
	let showUnlockModal = $state(false);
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
		setTimeout(() => (copiedId = ''), 2000);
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

<div class="min-h-screen bg-background p-6 text-white md:p-10">
	<header class="mb-10 flex items-center justify-between">
		<div class="flex items-center gap-4">
			<a
				href="/"
				class="rounded-lg border border-[#333] bg-[#1a1a1a] p-2 transition hover:bg-[#222]"
			>
				<ChevronLeft size={20} />
			</a>
			<h1 class="text-3xl font-bold tracking-tight">Credential Vault</h1>
		</div>
		<div class="flex gap-4">
			{#if data.isUnlocked}
				<form method="POST" action="?/lock" use:enhance>
					<button
						class="flex items-center gap-2 rounded-xl border border-[#333] bg-[#1a1a1a] px-4 py-2 font-medium text-gray-400 transition hover:bg-[#222]"
					>
						<Lock size={18} />
						Lock Vault
					</button>
				</form>
			{/if}
			<button
				onclick={() => (showCreateModal = true)}
				class="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
			>
				<Plus size={20} />
				Add Credential
			</button>
		</div>
	</header>

	{#if !data.isUnlocked}
		<div
			class="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-blue-500/20 bg-blue-500/10 p-10 text-center"
		>
			<div class="mb-6 rounded-full bg-blue-500/10 p-5 text-blue-500">
				<Lock size={48} />
			</div>
			<h2 class="mb-4 text-2xl font-bold">Vault is Locked</h2>
			<p class="mb-8 text-gray-400">
				Please enter your Credential PIN to view and manage sensitive data.
			</p>
			<button
				onclick={() => (showUnlockModal = true)}
				class="rounded-2xl bg-white px-10 py-3 font-bold text-black transition hover:bg-gray-200"
			>
				Unlock with PIN
			</button>
			{#if !data.hasPin}
				<p class="mt-6 text-sm text-orange-500">
					You haven't set a PIN yet. Go to <a href="/settings" class="underline">Settings</a> to set one.
				</p>
			{/if}
		</div>
	{/if}

	<div class="mt-8 grid grid-cols-1 gap-4">
		{#each data.credentials as cred (cred.id)}
			<div
				class="group flex flex-col justify-between gap-6 rounded-3xl border border-[#222] bg-[#111] p-6 md:flex-row md:items-center"
			>
				<div class="flex flex-1 items-center gap-4">
					<div class="rounded-2xl bg-blue-500/10 p-3 text-blue-500">
						<Lock size={24} />
					</div>
					<div class="flex-1">
						<div class="mb-1 flex items-center gap-2">
							<h3 class="text-lg font-bold text-gray-200">{cred.key}</h3>
							<div class="flex gap-1">
								{#if cred.server}
									<span
										class="flex items-center gap-1 rounded-full border border-[#222] bg-[#1a1a1a] px-2 py-0.5 text-[10px] text-gray-500"
									>
										<Server size={10} />
										{cred.server.name}
									</span>
								{/if}
								{#if cred.application}
									<span
										class="flex items-center gap-1 rounded-full border border-[#222] bg-[#1a1a1a] px-2 py-0.5 text-[10px] text-gray-500"
									>
										<AppWindow size={10} />
										{cred.application.name}
									</span>
								{/if}
							</div>
						</div>
						<div class="flex items-center gap-3">
							<code
								class="max-w-xs truncate rounded-lg bg-[#1a1a1a] px-3 py-1 font-mono text-sm text-blue-400 md:max-w-md"
							>
								{cred.value}
							</code>
							{#if data.isUnlocked}
								<button
									onclick={() => copyToClipboard(cred.value, cred.id)}
									class="text-gray-500 transition hover:text-white"
								>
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
				<div class="flex items-center gap-4 border-t border-[#222] pt-4 md:border-t-0 md:pt-0">
					{#if data.isUnlocked}
						<button
							onclick={() => openEditModal(cred)}
							class="p-2 text-gray-600 opacity-0 transition group-hover:opacity-100 hover:text-blue-500"
						>
							<Pencil size={20} />
						</button>
					{/if}
					<button
						onclick={() => confirmDelete(cred.id)}
						class="p-2 text-gray-600 opacity-0 transition group-hover:opacity-100 hover:text-red-500"
					>
						<Trash2 size={20} />
					</button>
				</div>
			</div>
		{:else}
			{#if data.isUnlocked}
				<div
					class="text-center py-20 bg-[#111] border border-[#222] border-dashed rounded-3xl opacity-50"
				>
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
	<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm">
		<div class="max-sm w-full rounded-3xl border border-[#222] bg-[#111] p-8 shadow-2xl">
			<div class="mb-6 text-center">
				<div class="mb-4 inline-flex rounded-2xl bg-blue-500/10 p-3 text-blue-500">
					<Unlock size={32} />
				</div>
				<h2 class="text-2xl font-bold">Unlock Vault</h2>
			</div>

			<form
				method="POST"
				action="?/unlock"
				use:enhance={() => {
					return async ({ result, update }) => {
						await update();
						if (result.type === 'success') {
							showUnlockModal = false;
						}
					};
				}}
			>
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
							placeholder="••••"
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] py-4 text-center text-2xl tracking-[1em] transition focus:border-blue-500 focus:outline-none"
						/>
					</div>
					{#if form?.message}
						<p class="text-sm text-red-500">{form.message}</p>
					{/if}
					<div class="mt-6 flex gap-4">
						<button
							type="button"
							onclick={() => (showUnlockModal = false)}
							class="flex-1 rounded-2xl bg-[#222] py-3 font-bold text-white transition hover:bg-[#333]"
						>
							Cancel
						</button>
						<button
							type="submit"
							class="flex-1 rounded-2xl bg-white py-3 font-bold text-black transition hover:bg-gray-200"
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
	<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm">
		<div class="w-full max-w-lg rounded-3xl border border-[#222] bg-[#111] p-8 shadow-2xl">
			<h2 class="mb-6 text-2xl font-bold">Add Credential</h2>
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
						<label for="key" class="text-sm font-medium text-gray-400">Key / Name</label>
						<input
							id="key"
							name="key"
							type="text"
							required
							placeholder="DATABASE_URL"
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-blue-500 focus:outline-none"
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
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-blue-500 focus:outline-none"
						/>
					</div>
					<div class="grid grid-cols-2 gap-4">
						<div class="space-y-2">
							<label for="serverId" class="text-sm font-medium text-gray-400">Link to Server</label>
							<select
								id="serverId"
								name="serverId"
								class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-blue-500 focus:outline-none"
							>
								<option value="">None</option>
								{#each data.servers as srv (srv.id)}
									<option value={srv.id}>{srv.name}</option>
								{/each}
							</select>
						</div>
						<div class="space-y-2">
							<label for="applicationId" class="text-sm font-medium text-gray-400"
								>Link to App</label
							>
							<select
								id="applicationId"
								name="applicationId"
								class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-blue-500 focus:outline-none"
							>
								<option value="">None</option>
								{#each data.applications as app (app.id)}
									<option value={app.id}>{app.name}</option>
								{/each}
							</select>
						</div>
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
						Add Credential
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

{#if editingCred}
	<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm">
		<div class="w-full max-w-lg rounded-3xl border border-[#222] bg-[#111] p-8 shadow-2xl">
			<h2 class="mb-6 text-2xl font-bold">Edit Credential</h2>
			<form
				method="POST"
				action="?/update"
				use:enhance={() => {
					return async ({ result, update }) => {
						await update();
						if (result.type === 'success') {
							editingCred = null;
						}
					};
				}}
			>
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
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-blue-500 focus:outline-none"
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
							class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-blue-500 focus:outline-none"
						/>
					</div>
					<div class="grid grid-cols-2 gap-4">
						<div class="space-y-2">
							<label for="edit-serverId" class="text-sm font-medium text-gray-400"
								>Link to Server</label
							>
							<select
								id="edit-serverId"
								name="serverId"
								bind:value={editingCred.serverId}
								class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-blue-500 focus:outline-none"
							>
								<option value="">None</option>
								{#each data.servers as srv (srv.id)}
									<option value={srv.id}>{srv.name}</option>
								{/each}
							</select>
						</div>
						<div class="space-y-2">
							<label for="edit-applicationId" class="text-sm font-medium text-gray-400"
								>Link to App</label
							>
							<select
								id="edit-applicationId"
								name="applicationId"
								bind:value={editingCred.applicationId}
								class="w-full rounded-2xl border border-[#222] bg-[#1a1a1a] px-4 py-3 transition focus:border-blue-500 focus:outline-none"
							>
								<option value="">None</option>
								{#each data.applications as app (app.id)}
									<option value={app.id}>{app.name}</option>
								{/each}
							</select>
						</div>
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
