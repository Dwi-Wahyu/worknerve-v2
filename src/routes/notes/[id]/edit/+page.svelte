<script lang="ts">
	import { enhance } from '$app/forms';
	import { ChevronLeft, Save } from 'lucide-svelte';
	import Editor from '$lib/Editor.svelte';

	let { data, form } = $props();
	const n = $derived(data.note);
	
	let relType = $state('none');
	let content = $state('');

	$effect(() => {
		relType = n.serverId ? 'server' : (n.applicationId ? 'app' : 'none');
		content = n.content;
	});
</script>

<div class="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-10">
	<header class="mb-10 flex items-center gap-4">
		<a href="/notes/{n.id}" class="bg-[#1a1a1a] p-2 rounded-lg border border-[#333] hover:bg-[#222] transition">
			<ChevronLeft size={20} />
		</a>
		<h1 class="text-3xl font-bold tracking-tight">Edit Note</h1>
	</header>

	<div class="max-w-3xl">
		<form method="POST" use:enhance class="bg-[#111] border border-[#222] p-8 rounded-[2.5rem] shadow-xl">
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
						class="w-full bg-[#0a0a0a] border border-[#222] rounded-2xl py-4 px-6 focus:outline-none focus:border-orange-500 transition text-lg font-bold"
					/>
				</div>
				
				<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
					<div class="space-y-2">
						<label for="relType" class="text-sm font-medium text-gray-400">Relation Type</label>
						<select
							id="relType"
							bind:value={relType}
							class="w-full bg-[#0a0a0a] border border-[#222] rounded-2xl py-4 px-6 focus:outline-none focus:border-orange-500 transition appearance-none cursor-pointer"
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
								class="w-full bg-[#0a0a0a] border border-[#222] rounded-2xl py-4 px-6 focus:outline-none focus:border-orange-500 transition appearance-none cursor-pointer"
							>
								<option value="">Select a Server</option>
								{#each data.servers as s (s.id)}
									<option value={s.id}>{s.name}</option>
								{/each}
							</select>
						</div>
					{:else if relType === 'app'}
						<div class="space-y-2">
							<label for="applicationId" class="text-sm font-medium text-gray-400">Application</label>
							<select
								id="applicationId"
								name="applicationId"
								required
								value={n.applicationId}
								class="w-full bg-[#0a0a0a] border border-[#222] rounded-2xl py-4 px-6 focus:outline-none focus:border-orange-500 transition appearance-none cursor-pointer"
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
						class="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:bg-gray-200 transition flex items-center gap-2 shadow-lg shadow-white/5"
					>
						<Save size={20} />
						Update Note
					</button>
				</div>
			</div>
		</form>
	</div>
</div>
