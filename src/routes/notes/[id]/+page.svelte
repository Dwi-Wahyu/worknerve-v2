<script lang="ts">
	import { ChevronLeft, BookOpen, User, Server, AppWindow, Calendar, Clock } from 'lucide-svelte';
	import { marked } from 'marked';

	let { data } = $props();
	const n = $derived(data.note);
</script>

<div class="min-h-screen bg-background p-6 text-white md:p-10">
	<header class="mb-10">
		<div class="mb-6 flex items-center gap-4">
			<a
				href="/notes"
				class="rounded-lg border border-[#333] bg-[#1a1a1a] p-2 transition hover:bg-[#222]"
			>
				<ChevronLeft size={20} />
			</a>
			<div class="flex items-center gap-2">
				<div class="rounded-xl bg-orange-500/10 p-2 text-orange-500">
					<BookOpen size={20} />
				</div>
				<h1 class="text-3xl font-bold tracking-tight">{n.title}</h1>
			</div>
			<div class="ml-auto">
				<a
					href="/notes/{n.id}/edit"
					class="flex items-center gap-2 rounded-xl border border-[#333] bg-[#1a1a1a] px-4 py-2 font-medium text-gray-400 transition hover:bg-[#222] hover:text-white"
				>
					Edit Note
				</a>
			</div>
		</div>

		<div class="flex flex-wrap gap-4 text-xs font-bold tracking-widest text-gray-500 uppercase">
			<div class="flex items-center gap-2 rounded-full border border-[#222] bg-[#111] px-3 py-1.5">
				<Calendar size={12} />
				<span>Created {new Date(n.createdAt).toLocaleDateString()}</span>
			</div>

			<div class="flex items-center gap-2 rounded-full border border-[#222] bg-[#111] px-3 py-1.5">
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
				<span
					class="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-blue-500"
					>Personal</span
				>
			{:else}
				<span
					class="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1.5 text-purple-500"
					>Project</span
				>
			{/if}
		</div>
	</header>

	<div class="max-w-4xl">
		<div class="rounded-[2.5rem] border border-[#222] bg-[#111] p-8 shadow-xl md:p-12">
			<article class="prose max-w-none prose-invert prose-orange">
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
