<script lang="ts">
	import { enhance } from '$app/forms';
	import {
		ChevronLeft,
		Plus,
		Trash2,
		Pencil,
		Clock,
		ChevronDown,
		Calendar,
		AlertCircle
	} from 'lucide-svelte';
	import NotificationManager from '$lib/NotificationManager.svelte';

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

	let draggingTaskId = $state<string | null>(null);
	let dragOverStatus = $state<string | null>(null);

	const tasksByStatus = $derived(
		statuses.reduce(
			(acc, status) => {
				acc[status] = data.tasks.filter((t: any) => t.status === status);
				return acc;
			},
			{} as Record<string, typeof data.tasks>
		)
	);

	function handleDragStart(e: DragEvent, taskId: string) {
		draggingTaskId = taskId;
		if (e.dataTransfer) {
			e.dataTransfer.effectAllowed = 'move';
			e.dataTransfer.setData('text/plain', taskId);
		}
	}

	function handleDragOver(e: DragEvent, status: string) {
		e.preventDefault();
		dragOverStatus = status;
	}

	function handleDragLeave() {
		dragOverStatus = null;
	}

	async function handleDrop(e: DragEvent, status: string) {
		e.preventDefault();
		dragOverStatus = null;

		const taskId = draggingTaskId || e.dataTransfer?.getData('text/plain');
		if (!taskId) return;

		const task = data.tasks.find((t: any) => t.id === taskId);
		if (task && task.status !== status) {
			const hiddenForm = document.getElementById('drag-drop-form') as HTMLFormElement;
			if (hiddenForm) {
				const idInput = hiddenForm.querySelector('input[name="id"]') as HTMLInputElement;
				const statusInput = hiddenForm.querySelector('input[name="status"]') as HTMLInputElement;
				idInput.value = taskId;
				statusInput.value = status;
				hiddenForm.requestSubmit();
			}
		}
		draggingTaskId = null;
	}

	function isNearDeadline(date: Date | string | null) {
		if (!date) return false;
		const now = new Date();
		const deadline = new Date(date);
		const diff = deadline.getTime() - now.getTime();
		const hours = diff / (1000 * 60 * 60);
		return diff > 0 && hours < 24; // Within 24 hours
	}

	function isOverdue(date: Date | string | null) {
		if (!date) return false;
		const now = new Date();
		const deadline = new Date(date);
		return deadline.getTime() < now.getTime();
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
			<h1 class="text-3xl font-bold tracking-tight">Task Board</h1>
		</div>
		<a
			href="/tasks/new"
			class="flex items-center gap-1 rounded-xl border border-[#333] bg-[#222] px-4 py-2 text-sm font-medium transition group-hover:bg-[#333]"
		>
			<Plus size={20} />
			New Task
		</a>
	</header>

	<div class="flex min-h-[70vh] flex-col gap-6 overflow-x-auto pb-10 md:flex-row">
		{#each statuses as status (status)}
			<div
				role="list"
				aria-label="Tasks in {status}"
				class="w-full shrink-0 border bg-[#111]/50 md:w-80 {dragOverStatus === status
					? 'border-blue-500 bg-blue-500/5'
					: 'border-[#222]'} flex flex-col rounded-3xl p-4 transition-colors duration-200"
				ondragover={(e) => handleDragOver(e, status)}
				ondragleave={handleDragLeave}
				ondrop={(e) => handleDrop(e, status)}
			>
				<div class="mb-6 flex items-center justify-between px-2">
					<div class="flex items-center gap-2">
						<h2 class="text-sm font-bold tracking-widest text-gray-400 uppercase">{status}</h2>
						<span
							class="rounded-full border border-[#333] bg-[#222] px-2 py-0.5 text-[10px] text-gray-500"
						>
							{tasksByStatus[status].length}
						</span>
					</div>
				</div>

				<div class="flex-1 space-y-4">
					{#each tasksByStatus[status] as task (task.id)}
						<div
							role="listitem"
							draggable="true"
							ondragstart={(e) => handleDragStart(e, task.id)}
							class="group cursor-grab rounded-2xl border border-[#222] bg-[#111] p-5 shadow-sm transition hover:border-[#333] active:cursor-grabbing {draggingTaskId ===
							task.id
								? 'border-blue-500 opacity-50'
								: ''}"
						>
							<div class="mb-3 flex items-start justify-between">
								<div class="flex flex-wrap gap-1">
									<span
										class="rounded-full border px-2 py-0.5 text-[10px] {priorityColors[
											task.priority as keyof typeof priorityColors
										]} bg-opacity-10 border-opacity-20 font-bold uppercase"
									>
										{priorityLabels[task.priority as keyof typeof priorityLabels]}
									</span>
									{#if task.dueDate}
										<span
											class="rounded-full border px-2 py-0.5 text-[10px] {isOverdue(task.dueDate)
												? 'border-red-500/20 bg-red-500/10 text-red-500'
												: isNearDeadline(task.dueDate)
													? 'border-orange-500/20 bg-orange-500/10 text-orange-500'
													: 'border-[#222] bg-[#1a1a1a] text-gray-500'} flex items-center gap-1"
										>
											<Clock size={8} />
											{new Date(task.dueDate).toLocaleDateString()}
										</span>
									{/if}
								</div>
								<div class="flex items-center gap-1 opacity-0 transition group-hover:opacity-100">
									<a href="/tasks/{task.id}/edit" class="p-1 text-gray-600 hover:text-blue-500">
										<Pencil size={14} />
									</a>
									<form method="POST" action="?/delete" use:enhance>
										<input type="hidden" name="id" value={task.id} />
										<button class="p-1 text-gray-600 hover:text-red-500">
											<Trash2 size={14} />
										</button>
									</form>
								</div>
							</div>

							<h3 class="mb-2 font-bold text-gray-200">{task.title}</h3>
							{#if task.description}
								<p class="mb-4 line-clamp-2 text-xs text-gray-500">{task.description}</p>
							{/if}

							<div class="flex items-center justify-between border-t border-[#222] pt-4">
								<div class="flex flex-col gap-1">
									<div class="flex items-center gap-2">
										<Calendar size={10} class="text-gray-600" />
										<span class="text-[10px] text-gray-600">
											{new Date(task.createdAt).toLocaleDateString()}
										</span>
									</div>
									{#if task.startDate}
										<div class="flex items-center gap-2">
											<Clock size={10} class="text-emerald-500" />
											<span class="text-[10px] text-emerald-500/70">
												Starts: {new Date(task.startDate).toLocaleString([], {
													dateStyle: 'short',
													timeStyle: 'short'
												})}
											</span>
										</div>
									{/if}
								</div>

								<div class="md:hidden">
									<form method="POST" action="?/updateStatus" use:enhance>
										<input type="hidden" name="id" value={task.id} />
										<div
											class="relative flex items-center gap-1 rounded-lg border border-[#333] bg-[#1a1a1a] px-2 py-1"
										>
											<select
												name="status"
												value={task.status}
												onchange={(e) => e.currentTarget.form?.requestSubmit()}
												class="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
											>
												{#each statuses as s (s)}
													<option value={s}>{s}</option>
												{/each}
											</select>
											<span class="text-[9px] font-bold whitespace-nowrap text-blue-500 uppercase"
												>{task.status}</span
											>
											<ChevronDown size={10} class="text-blue-500" />
										</div>
									</form>
								</div>
							</div>
						</div>
					{:else}
						<div
							class="h-32 border-2 border-dashed border-[#222] rounded-2xl flex items-center justify-center opacity-30"
						>
							<span class="text-xs">No tasks</span>
						</div>
					{/each}
				</div>

				<a
					href="/tasks/new"
					class="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-[#222] py-3 text-xs font-bold text-gray-500 transition hover:bg-[#1a1a1a]"
				>
					<Plus size={14} />
					Add Task
				</a>
			</div>
		{/each}
	</div>
</div>

<form id="drag-drop-form" method="POST" action="?/updateStatus" use:enhance class="hidden">
	<input type="hidden" name="id" />
	<input type="hidden" name="status" />
</form>

<NotificationManager tasks={data.tasks} />
