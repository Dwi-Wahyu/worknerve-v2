<script lang="ts">
	import { ChevronLeft, BookOpen, User, Server, AppWindow, Calendar, Clock } from 'lucide-svelte';
	import { marked } from 'marked';

	let { data } = $props();
	const n = $derived(data.note);
</script>

<div class="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-10">
	<header class="mb-10">
		<div class="flex items-center gap-4 mb-6">
			<a href="/notes" class="bg-[#1a1a1a] p-2 rounded-lg border border-[#333] hover:bg-[#222] transition">
				<ChevronLeft size={20} />
			</a>
			<div class="flex items-center gap-2">
				<div class="bg-orange-500/10 p-2 rounded-xl text-orange-500">
					<BookOpen size={20} />
				</div>
				<h1 class="text-3xl font-bold tracking-tight">{n.title}</h1>
			</div>
			<div class="ml-auto">
				<a 
					href="/notes/{n.id}/edit"
					class="bg-[#1a1a1a] border border-[#333] text-gray-400 px-4 py-2 rounded-xl font-medium hover:bg-[#222] hover:text-white transition flex items-center gap-2"
				>
					Edit Note
				</a>
			</div>
		</div>

		<div class="flex flex-wrap gap-4 text-xs text-gray-500 uppercase tracking-widest font-bold">
			<div class="flex items-center gap-2 bg-[#111] px-3 py-1.5 rounded-full border border-[#222]">
				<Calendar size={12} />
				<span>Created {new Date(n.createdAt).toLocaleDateString()}</span>
			</div>
			
			<div class="flex items-center gap-2 bg-[#111] px-3 py-1.5 rounded-full border border-[#222]">
				{#if n.server}
					<Server size={12} class="text-purple-500" />
					<span>{n.server.name}</span>
				{:else if n.application}
					<AppWindow size={12} class="text-blue-500" />
					<span>{n.application.name}</span>
				{:else}
					<User size={12} class="text-green-500" />
					<span>Private Note</span>
				{/if}
			</div>

			{#if !n.serverId && !n.applicationId}
				<span class="bg-blue-500/10 text-blue-500 px-3 py-1.5 rounded-full border border-blue-500/20">Personal</span>
			{:else}
				<span class="bg-purple-500/10 text-purple-500 px-3 py-1.5 rounded-full border border-purple-500/20">Project</span>
			{/if}
		</div>
	</header>

	<div class="max-w-4xl">
		<div class="bg-[#111] border border-[#222] p-8 md:p-12 rounded-[2.5rem] shadow-xl">
			<article class="prose prose-invert prose-orange max-w-none">
				{@html marked(n.content)}
			</article>
		</div>
	</div>
</div>

<style>
	:global(.prose) {
		color: #a1a1aa;
	}
	:global(.prose h1, .prose h2, .prose h3, .prose h4) {
		color: #ffffff;
		font-weight: 800;
	}
	:global(.prose code) {
		background-color: #1a1a1a;
		padding: 0.2rem 0.4rem;
		border-radius: 0.375rem;
		border: 1px solid #333;
		font-size: 0.875em;
	}
	:global(.prose pre) {
		background-color: #050505 !important;
		border: 1px solid #222;
		border-radius: 1.5rem;
		padding: 1.5rem;
	}
	:global(.prose a) {
		color: #f97316;
		text-decoration: none;
	}
	:global(.prose a:hover) {
		text-decoration: underline;
	}
</style>
