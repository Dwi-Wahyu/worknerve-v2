<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { Editor } from '@tiptap/core';
	import StarterKit from '@tiptap/starter-kit';
	import { Bold, Italic, List, ListOrdered, Quote, Heading1, Heading2, Heading3, Code } from 'lucide-svelte';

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

<div class="w-full bg-[#0a0a0a] border border-[#222] rounded-2xl overflow-hidden focus-within:border-orange-500 transition">
	{#if editor}
		<div class="flex flex-wrap items-center gap-1 p-2 border-b border-[#222] bg-[#111]">
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleBold().run()}
				class="p-2 rounded-lg hover:bg-[#222] transition {editor.isActive('bold') ? 'text-orange-500 bg-[#222]' : 'text-gray-400'}"
				title="Bold"
			>
				<Bold size={18} />
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleItalic().run()}
				class="p-2 rounded-lg hover:bg-[#222] transition {editor.isActive('italic') ? 'text-orange-500 bg-[#222]' : 'text-gray-400'}"
				title="Italic"
			>
				<Italic size={18} />
			</button>
			<div class="w-px h-4 bg-[#222] mx-1"></div>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()}
				class="p-2 rounded-lg hover:bg-[#222] transition {editor.isActive('heading', { level: 1 }) ? 'text-orange-500 bg-[#222]' : 'text-gray-400'}"
				title="H1"
			>
				<Heading1 size={18} />
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
				class="p-2 rounded-lg hover:bg-[#222] transition {editor.isActive('heading', { level: 2 }) ? 'text-orange-500 bg-[#222]' : 'text-gray-400'}"
				title="H2"
			>
				<Heading2 size={18} />
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleBulletList().run()}
				class="p-2 rounded-lg hover:bg-[#222] transition {editor.isActive('bulletList') ? 'text-orange-500 bg-[#222]' : 'text-gray-400'}"
				title="Bullet List"
			>
				<List size={18} />
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleOrderedList().run()}
				class="p-2 rounded-lg hover:bg-[#222] transition {editor.isActive('orderedList') ? 'text-orange-500 bg-[#222]' : 'text-gray-400'}"
				title="Ordered List"
			>
				<ListOrdered size={18} />
			</button>
			<div class="w-px h-4 bg-[#222] mx-1"></div>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleCodeBlock().run()}
				class="p-2 rounded-lg hover:bg-[#222] transition {editor.isActive('codeBlock') ? 'text-orange-500 bg-[#222]' : 'text-gray-400'}"
				title="Code Block"
			>
				<Code size={18} />
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleBlockquote().run()}
				class="p-2 rounded-lg hover:bg-[#222] transition {editor.isActive('blockquote') ? 'text-orange-500 bg-[#222]' : 'text-gray-400'}"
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
