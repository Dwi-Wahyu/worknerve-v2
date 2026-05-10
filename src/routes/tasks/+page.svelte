<script lang="ts">
	import { enhance } from '$app/forms';
	import { ChevronLeft, Plus, Trash2, CheckCircle2, Clock, AlertCircle, MoreVertical, ArrowRight } from 'lucide-svelte';

	let { data, form } = $props();

	const priorityColors = {
		0: 'text-emerald-500',
		1: 'text-blue-500',
		2: 'text-orange-500',
		3: 'text-red-500'
	};

	const priorityLabels = {
		0: 'Low',
		1: 'Medium',
		2: 'High',
		3: 'Critical'
	};

	const statuses = ['Pending', 'In Progress', 'Blocked', 'Completed', 'Cancelled'];

	let showCreateModal = $state(false);

	const tasksByStatus = $derived(
		statuses.reduce((acc, status) => {
			acc[status] = data.tasks.filter((t) => t.status === status);
			return acc;
		}, {} as Record<string, typeof data.tasks>)
	);
</script>

<div class="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-10">
	<header class="mb-10 flex items-center justify-between">
		<div class="flex items-center gap-4">
			<a href="/" class="bg-[#1a1a1a] p-2 rounded-lg border border-[#333] hover:bg-[#222] transition">
				<ChevronLeft size={20} />
			</a>
			<h1 class="text-3xl font-bold tracking-tight">Task Board</h1>
		</div>
		<button 
			onclick={() => showCreateModal = true}
			class="bg-blue-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-blue-700 transition flex items-center gap-2">
			<Plus size={20} />
			New Task
		</button>
	</header>

	<div class="flex flex-col md:flex-row gap-6 overflow-x-auto pb-10 min-h-[70vh]">
		{#each statuses as status}
			<div class="flex-shrink-0 w-full md:w-80 bg-[#111]/50 border border-[#222] rounded-3xl p-4 flex flex-col">
				<div class="flex items-center justify-between mb-6 px-2">
					<div class="flex items-center gap-2">
						<h2 class="font-bold text-sm uppercase tracking-widest text-gray-400">{status}</h2>
						<span class="bg-[#222] text-gray-500 text-[10px] px-2 py-0.5 rounded-full border border-[#333]">
							{tasksByStatus[status].length}
						</span>
					</div>
				</div>

				<div class="space-y-4 flex-1">
					{#each tasksByStatus[status] as task}
						<div class="bg-[#111] border border-[#222] p-5 rounded-2xl group hover:border-[#333] transition shadow-sm">
							<div class="flex justify-between items-start mb-3">
								<span class="text-[10px] px-2 py-0.5 rounded-full border {priorityColors[task.priority]} bg-opacity-10 border-opacity-20 uppercase font-bold">
									{priorityLabels[task.priority]}
								</span>
								<div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
									<form method="POST" action="?/delete" use:enhance={() => {
										return async ({ result, update }) => {
											await update();
										};
									}}>
										<input type="hidden" name="id" value={task.id} />
										<button class="text-gray-600 hover:text-red-500 p-1">
											<Trash2 size={14} />
										</button>
									</form>
								</div>
							</div>
							
							<h3 class="font-bold text-gray-200 mb-2">{task.title}</h3>
							{#if task.description}
								<p class="text-xs text-gray-500 line-clamp-2 mb-4">{task.description}</p>
							{/if}

							<div class="flex items-center justify-between pt-4 border-t border-[#222]">
								<div class="flex items-center gap-2">
									<Clock size={12} class="text-gray-600" />
									<span class="text-[10px] text-gray-600">
										{new Date(task.createdAt).toLocaleDateString()}
									</span>
								</div>
								
								<form method="POST" action="?/updateStatus" use:enhance={() => {
									return async ({ result, update }) => {
										await update();
									};
								}}>
									<input type="hidden" name="id" value={task.id} />
									<select 
										name="status" 
										value={task.status}
										onchange={(e) => e.currentTarget.form?.requestSubmit()}
										class="bg-transparent border-none text-[10px] font-bold text-blue-500 cursor-pointer focus:ring-0 p-0 text-right uppercase tracking-tighter"
									>
										{#each statuses as s}
											<option value={s} class="bg-[#111] text-white">{s}</option>
										{/each}
									</select>
								</form>
							</div>
						</div>
					{:else}
						<div class="h-32 border-2 border-dashed border-[#222] rounded-2xl flex items-center justify-center opacity-30">
							<span class="text-xs">No tasks</span>
						</div>
					{/each}
				</div>

				<button 
					onclick={() => showCreateModal = true}
					class="mt-4 w-full py-3 rounded-2xl border border-[#222] border-dashed text-gray-500 text-xs font-bold hover:bg-[#1a1a1a] transition flex items-center justify-center gap-2">
					<Plus size={14} />
					Add Task
				</button>
			</div>
		{/each}
	</div>
</div>

{#if showCreateModal}
	<div class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
		<div class="bg-[#111] border border-[#222] w-full max-w-lg rounded-3xl p-8 shadow-2xl">
			<h2 class="text-2xl font-bold mb-6">Create New Task</h2>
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
						<label for="title" class="text-sm font-medium text-gray-400">Title</label>
						<input
							id="title"
							name="title"
							type="text"
							required
							placeholder="What needs to be done?"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-blue-500 transition"
						/>
					</div>
					<div class="space-y-2">
						<label for="description" class="text-sm font-medium text-gray-400">Description (Optional)</label>
						<textarea
							id="description"
							name="description"
							placeholder="Add more details..."
							rows="3"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-blue-500 transition"
						></textarea>
					</div>
					<div class="space-y-2">
						<label for="priority" class="text-sm font-medium text-gray-400">Priority</label>
						<select
							id="priority"
							name="priority"
							class="w-full bg-[#1a1a1a] border border-[#222] rounded-2xl py-3 px-4 focus:outline-none focus:border-blue-500 transition"
						>
							<option value="0">Low</option>
							<option value="1" selected>Medium</option>
							<option value="2">High</option>
							<option value="3">Critical</option>
						</select>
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
						Create Task
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}
