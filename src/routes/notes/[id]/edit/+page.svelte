<script lang="ts">
	import { enhance } from '$app/forms';
	import { ChevronLeft, Save } from 'lucide-svelte';
	import Editor from '$lib/Editor.svelte';

	let { data, form } = $props();
	const n = $derived(data.note);

	let relType = $state('none');
	let content = $state('');

	$effect(() => {
		relType = n.serverId ? 'server' : n.applicationId ? 'app' : 'none';
		content = n.content;
	});
</script>

<div class="min-h-screen bg-background p-6 text-white md:p-10">
	<header class="mb-10 flex items-center gap-4">
		<a
			href="/notes/{n.id}"
			class="rounded-lg border border-[#333] bg-[#1a1a1a] p-2 transition hover:bg-[#222]"
		>
			<ChevronLeft size={20} />
		</a>
		<h1 class="text-3xl font-bold tracking-tight">Edit Note</h1>
	</header>

	<div class="max-w-3xl">
		<form
			method="POST"
			use:enhance
			class="rounded-[2.5rem] border border-[#222] bg-[#111] p-8 shadow-xl"
		>
			<div class="space-y-6">
				<div class="space-y-2">
					<label for="title" class="text-sm font-medium text-gray-400">Title</label>
					<input
						id="title"
						name="title"
						type="text"
						required
						value={n.title}
						placeholder="Give your note a title..."
						class="w-full rounded-2xl border border-[#222] bg-background px-6 py-4 text-lg font-bold transition focus:border-orange-500 focus:outline-none"
					/>
				</div>

				<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
					<div class="space-y-2">
						<label for="relType" class="text-sm font-medium text-gray-400">Relation Type</label>
						<select
							id="relType"
							bind:value={relType}
							class="w-full cursor-pointer appearance-none rounded-2xl border border-[#222] bg-background px-6 py-4 transition focus:border-orange-500 focus:outline-none"
						>
							<option value="none">Personal Note</option>
							<option value="server">Link to Server</option>
							<option value="app">Link to Application</option>
						</select>
					</div>

					{#if relType === 'server'}
						<div class="space-y-2">
							<label for="serverId" class="text-sm font-medium text-gray-400">Server</label>
							<select
								id="serverId"
								name="serverId"
								required
								value={n.serverId}
								class="w-full cursor-pointer appearance-none rounded-2xl border border-[#222] bg-background px-6 py-4 transition focus:border-orange-500 focus:outline-none"
							>
								<option value="">Select a Server</option>
								{#each data.servers as s (s.id)}
									<option value={s.id}>{s.name}</option>
								{/each}
							</select>
						</div>
					{:else if relType === 'app'}
						<div class="space-y-2">
							<label for="applicationId" class="text-sm font-medium text-gray-400"
								>Application</label
							>
							<select
								id="applicationId"
								name="applicationId"
								required
								value={n.applicationId}
								class="w-full cursor-pointer appearance-none rounded-2xl border border-[#222] bg-background px-6 py-4 transition focus:border-orange-500 focus:outline-none"
							>
								<option value="">Select an Application</option>
								{#each data.applications as a (a.id)}
									<option value={a.id}>{a.name}</option>
								{/each}
							</select>
						</div>
					{/if}
				</div>

				<div class="space-y-2">
					<label for="content" class="text-sm font-medium text-gray-400">Content</label>
					<Editor bind:value={content} name="content" />
				</div>

				<div class="flex justify-end pt-4">
					<button
						type="submit"
						class="flex items-center gap-2 rounded-2xl bg-white px-8 py-4 font-bold text-black shadow-lg shadow-white/5 transition hover:bg-gray-200"
					>
						<Save size={20} />
						Update Note
					</button>
				</div>
			</div>
		</form>
	</div>
</div>
