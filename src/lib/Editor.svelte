<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { Editor } from '@tiptap/core';
	import StarterKit from '@tiptap/starter-kit';
	import {
		Bold,
		Italic,
		List,
		ListOrdered,
		Quote,
		Heading1,
		Heading2,
		Heading3,
		Code
	} from 'lucide-svelte';

	let { value = $bindable(''), name = 'content' } = $props();

	let element: HTMLElement;
	let editor: Editor | undefined = $state();

	onMount(() => {
		editor = new Editor({
			element: element,
			extensions: [StarterKit],
			content: value,
			editorProps: {
				attributes: {
					class: 'focus:outline-none prose prose-invert max-w-none min-h-[300px] px-6 py-4'
				}
			},
			onUpdate: ({ editor }) => {
				value = editor.getHTML();
			}
		});
	});

	onDestroy(() => {
		if (editor) {
			editor.destroy();
		}
	});
</script>

<div
	class="w-full overflow-hidden rounded-2xl border border-[#222] bg-background transition focus-within:border-orange-500"
>
	{#if editor}
		<div class="flex flex-wrap items-center gap-1 border-b border-[#222] bg-[#111] p-2">
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleBold().run()}
				class="rounded-lg p-2 transition hover:bg-[#222] {editor.isActive('bold')
					? 'bg-[#222] text-orange-500'
					: 'text-gray-400'}"
				title="Bold"
			>
				<Bold size={18} />
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleItalic().run()}
				class="rounded-lg p-2 transition hover:bg-[#222] {editor.isActive('italic')
					? 'bg-[#222] text-orange-500'
					: 'text-gray-400'}"
				title="Italic"
			>
				<Italic size={18} />
			</button>
			<div class="mx-1 h-4 w-px bg-[#222]"></div>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()}
				class="rounded-lg p-2 transition hover:bg-[#222] {editor.isActive('heading', { level: 1 })
					? 'bg-[#222] text-orange-500'
					: 'text-gray-400'}"
				title="H1"
			>
				<Heading1 size={18} />
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
				class="rounded-lg p-2 transition hover:bg-[#222] {editor.isActive('heading', { level: 2 })
					? 'bg-[#222] text-orange-500'
					: 'text-gray-400'}"
				title="H2"
			>
				<Heading2 size={18} />
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleBulletList().run()}
				class="rounded-lg p-2 transition hover:bg-[#222] {editor.isActive('bulletList')
					? 'bg-[#222] text-orange-500'
					: 'text-gray-400'}"
				title="Bullet List"
			>
				<List size={18} />
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleOrderedList().run()}
				class="rounded-lg p-2 transition hover:bg-[#222] {editor.isActive('orderedList')
					? 'bg-[#222] text-orange-500'
					: 'text-gray-400'}"
				title="Ordered List"
			>
				<ListOrdered size={18} />
			</button>
			<div class="mx-1 h-4 w-px bg-[#222]"></div>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleCodeBlock().run()}
				class="rounded-lg p-2 transition hover:bg-[#222] {editor.isActive('codeBlock')
					? 'bg-[#222] text-orange-500'
					: 'text-gray-400'}"
				title="Code Block"
			>
				<Code size={18} />
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleBlockquote().run()}
				class="rounded-lg p-2 transition hover:bg-[#222] {editor.isActive('blockquote')
					? 'bg-[#222] text-orange-500'
					: 'text-gray-400'}"
				title="Blockquote"
			>
				<Quote size={18} />
			</button>
		</div>
	{/if}

	<div bind:this={element}></div>
	<input type="hidden" {name} {value} />
</div>

<style>
	:global(.tiptap p.is-editor-empty:first-child::before) {
		color: #52525b;
		content: attr(data-placeholder);
		float: left;
		height: 0;
		pointer-events: none;
	}
</style>
