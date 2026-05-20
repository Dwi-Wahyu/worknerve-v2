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

<div class="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-10">
	<header class="mb-10 flex items-center gap-4">
		<a href="/tasks" class="bg-[#1a1a1a] p-2 rounded-lg border border-[#333] hover:bg-[#222] transition">
			<ChevronLeft size={20} />
		</a>
		<h1 class="text-3xl font-bold tracking-tight">Edit Task</h1>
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
						value={t.title}
						placeholder="What needs to be done?"
						class="w-full bg-[#0a0a0a] border border-[#222] rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 transition text-lg font-bold"
					/>
				</div>

				<div class="space-y-2">
					<label for="description" class="text-sm font-medium text-gray-400">Description</label>
					<textarea
						id="description"
						name="description"
						placeholder="Add some details..."
						rows="4"
						class="w-full bg-[#0a0a0a] border border-[#222] rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 transition leading-relaxed"
					>{t.description || ''}</textarea>
				</div>

				<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
					<div class="space-y-2">
						<label for="priority" class="text-sm font-medium text-gray-400">Priority</label>
						<select
							id="priority"
							name="priority"
							value={t.priority}
							class="w-full bg-[#0a0a0a] border border-[#222] rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 transition appearance-none cursor-pointer"
						>
							<option value="0">Low</option>
							<option value="1">Medium</option>
							<option value="2">High</option>
							<option value="3">Critical</option>
						</select>
					</div>

					<div class="space-y-2">
						<label for="startDate" class="text-sm font-medium text-gray-400">Start Date & Time (Optional)</label>
						<input
							id="startDate"
							name="startDate"
							type="datetime-local"
							value={formatDateForInput(t.startDate)}
							class="w-full bg-[#0a0a0a] border border-[#222] rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 transition"
						/>
					</div>

					<div class="space-y-2 md:col-start-2">
						<label for="dueDate" class="text-sm font-medium text-gray-400">Deadline (Optional)</label>
						<input
							id="dueDate"
							name="dueDate"
							type="datetime-local"
							value={formatDateForInput(t.dueDate)}
							class="w-full bg-[#0a0a0a] border border-[#222] rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 transition"
						/>
					</div>
				</div>

				<div class="flex justify-end pt-4">
					<button 
						type="submit"
						class="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition flex items-center gap-2 shadow-lg shadow-blue-600/10"
					>
						<Save size={20} />
						Update Task
					</button>
				</div>
			</div>
		</form>
	</div>
</div>
