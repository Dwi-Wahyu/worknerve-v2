<script lang="ts">
	import { fade, scale } from 'svelte/transition';
	import { AlertTriangle, X } from 'lucide-svelte';

	let { 
		show = $bindable(false), 
		title = 'Are you sure?', 
		description = 'This action cannot be undone. This will permanently delete the record.',
		confirmText = 'Delete',
		cancelText = 'Cancel',
		onConfirm = () => {}
	} = $props();

	function handleConfirm() {
		onConfirm();
		show = false;
	}
</script>

{#if show}
	<div 
		transition:fade={{ duration: 200 }}
		class="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
	>
		<div 
			transition:scale={{ duration: 200, start: 0.95 }}
			class="bg-[#111] border border-[#222] w-full max-w-md rounded-[2rem] p-8 shadow-2xl relative overflow-hidden"
		>
			<!-- Accent line -->
			<div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500/50 to-orange-500/50"></div>

			<div class="flex flex-col items-center text-center">
				<div class="bg-red-500/10 p-4 rounded-2xl text-red-500 mb-6">
					<AlertTriangle size={32} />
				</div>
				
				<h2 class="text-2xl font-bold mb-2">{title}</h2>
				<p class="text-gray-400 text-sm mb-8 leading-relaxed">
					{description}
				</p>

				<div class="flex gap-4 w-full">
					<button 
						onclick={() => show = false}
						class="flex-1 bg-[#222] text-white font-bold py-4 rounded-2xl hover:bg-[#333] transition"
					>
						{cancelText}
					</button>
					<button 
						onclick={handleConfirm}
						class="flex-1 bg-red-600 text-white font-bold py-4 rounded-2xl hover:bg-red-700 transition shadow-lg shadow-red-600/10"
					>
						{confirmText}
					</button>
				</div>
			</div>

			<button 
				onclick={() => show = false}
				class="absolute top-4 right-4 text-gray-500 hover:text-white transition"
			>
				<X size={20} />
			</button>
		</div>
	</div>
{/if}
