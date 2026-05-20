<script lang="ts">
	import { onMount } from 'svelte';
	import { Bell } from 'lucide-svelte';

	let { tasks = [] } = $props();
	let permission = $state('default');

	onMount(() => {
		if ('Notification' in window) {
			permission = Notification.permission;
		}

		// Check every minute
		const interval = setInterval(checkDeadlines, 60000);
		checkDeadlines();

		return () => clearInterval(interval);
	});

	async function requestPermission() {
		if ('Notification' in window) {
			const res = await Notification.requestPermission();
			permission = res;
		}
	}

	function checkDeadlines() {
		if (permission !== 'granted') return;

		const now = new Date();
		tasks.forEach((task: any) => {
			if (!task.dueDate || task.status === 'Completed' || task.status === 'Cancelled') return;

			const deadline = new Date(task.dueDate);
			const diff = deadline.getTime() - now.getTime();
			const minutes = diff / (1000 * 60);

			// Notify if deadline is exactly in 30 minutes, 15 minutes, or 5 minutes (approx)
			// Using a small window to avoid duplicate notifications in case of slight delays
			if (minutes > 0 && minutes <= 30) {
				const storageKey = `notified_${task.id}_${Math.floor(minutes / 5)}`;
				if (!localStorage.getItem(storageKey)) {
					showNotification(task, Math.round(minutes));
					localStorage.setItem(storageKey, 'true');
				}
			}
		});
	}

	function showNotification(task: any, minutes: number) {
		const title = `Task Deadline: ${task.title}`;
		const options = {
			body: `This task is due in ${minutes} minutes!`,
			icon: '/pwa-192x192.png',
			badge: '/favicon.svg',
			tag: `task-${task.id}`,
			renotify: true
		};

		if ('serviceWorker' in navigator && 'showNotification' in ServiceWorkerRegistration.prototype) {
			navigator.serviceWorker.ready.then(registration => {
				registration.showNotification(title, options);
			});
		} else {
			new Notification(title, options);
		}
	}
</script>

{#if permission === 'default'}
	<div class="fixed bottom-6 left-6 z-50 animate-bounce">
		<button 
			onclick={requestPermission}
			class="bg-blue-600 text-white p-4 rounded-full shadow-2xl flex items-center gap-2 hover:bg-blue-700 transition group"
		>
			<Bell size={20} />
			<span class="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap text-sm font-bold">
				Enable Notifications
			</span>
		</button>
	</div>
{/if}
