<script lang="ts">
	import { enhance } from '$app/forms';
	import { ChevronLeft, Save } from 'lucide-svelte';

	let { data, form } = $props();
	const t = $derived(data.task);

	function formatDateForInput(date: Date | string | null) {
		if (!date) return '';
		const d = new Date(date);
		const year = d.getFullYear();
		const month = String(d.getMonth() + 1).padStart(2, '0');
		const day = String(d.getDate()).padStart(2, '0');
		const hours = String(d.getHours()).padStart(2, '0');
		const minutes = String(d.getMinutes()).padStart(2, '0');
		return `${year}-${month}-${day}T${hours}:${minutes}`;
	}
</script>

<div class="min-h-screen bg-background p-6 text-white md:p-10">
	<header class="mb-10 flex items-center gap-4">
		<a
			href="/tasks"
			class="rounded-lg border border-[#333] bg-[#1a1a1a] p-2 transition hover:bg-[#222]"
		>
			<ChevronLeft size={20} />
		</a>
		<h1 class="text-3xl font-bold tracking-tight">Edit Task</h1>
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
						value={t.title}
						placeholder="What needs to be done?"
						class="w-full rounded-2xl border border-[#222] bg-background px-6 py-4 text-lg font-bold transition focus:border-blue-500 focus:outline-none"
					/>
				</div>

				<div class="space-y-2">
					<label for="description" class="text-sm font-medium text-gray-400">Description</label>
					<textarea
						id="description"
						name="description"
						placeholder="Add some details..."
						rows="4"
						class="w-full rounded-2xl border border-[#222] bg-background px-6 py-4 leading-relaxed transition focus:border-blue-500 focus:outline-none"
						>{t.description || ''}</textarea
					>
				</div>

				<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
					<div class="space-y-2">
						<label for="priority" class="text-sm font-medium text-gray-400">Priority</label>
						<select
							id="priority"
							name="priority"
							value={t.priority}
							class="w-full cursor-pointer appearance-none rounded-2xl border border-[#222] bg-background px-6 py-4 transition focus:border-blue-500 focus:outline-none"
						>
							<option value="0">Low</option>
							<option value="1">Medium</option>
							<option value="2">High</option>
							<option value="3">Critical</option>
						</select>
					</div>

					<div class="space-y-2">
						<label for="startDate" class="text-sm font-medium text-gray-400"
							>Start Date & Time (Optional)</label
						>
						<input
							id="startDate"
							name="startDate"
							type="datetime-local"
							value={formatDateForInput(t.startDate)}
							class="w-full rounded-2xl border border-[#222] bg-background px-6 py-4 transition focus:border-blue-500 focus:outline-none"
						/>
					</div>

					<div class="space-y-2 md:col-start-2">
						<label for="dueDate" class="text-sm font-medium text-gray-400"
							>Deadline (Optional)</label
						>
						<input
							id="dueDate"
							name="dueDate"
							type="datetime-local"
							value={formatDateForInput(t.dueDate)}
							class="w-full rounded-2xl border border-[#222] bg-background px-6 py-4 transition focus:border-blue-500 focus:outline-none"
						/>
					</div>
				</div>

				<div class="flex justify-end pt-4">
					<button
						type="submit"
						class="flex items-center gap-2 rounded-2xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-600/10 transition hover:bg-blue-700"
					>
						<Save size={20} />
						Update Task
					</button>
				</div>
			</div>
		</form>
	</div>
</div>
