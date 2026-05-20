<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { Play, Pause, RotateCcw, Coffee, Brain, Bell, BellOff } from 'lucide-svelte';
	import { fade, scale } from 'svelte/transition';

	let timeLeft = $state(25 * 60);
	let isRunning = $state(false);
	let mode = $state('focus'); // focus, short-break, long-break
	let timer: any;
	let permission = $state('default');

	const modes = {
		focus: { label: 'Focus', time: 25 * 60, color: 'text-orange-500', bg: 'bg-orange-500/10' },
		'short-break': { label: 'Short Break', time: 5 * 60, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
		'long-break': { label: 'Long Break', time: 15 * 60, color: 'text-blue-500', bg: 'bg-blue-500/10' }
	};

	onMount(() => {
		if ('Notification' in window) {
			permission = Notification.permission;
		}

		// Load saved state
		const savedMode = localStorage.getItem('pomodoro_mode');
		const savedIsRunning = localStorage.getItem('pomodoro_running') === 'true';
		const savedEndTime = localStorage.getItem('pomodoro_endTime');
		const savedTimeLeft = localStorage.getItem('pomodoro_timeLeft');

		if (savedMode) mode = savedMode;

		if (savedIsRunning && savedEndTime) {
			const endTime = parseInt(savedEndTime);
			const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
			
			if (remaining > 0) {
				timeLeft = remaining;
				isRunning = true;
				startInterval();
			} else {
				timeLeft = 0;
				handleComplete();
			}
		} else if (savedTimeLeft) {
			timeLeft = parseInt(savedTimeLeft);
		} else {
			timeLeft = modes[mode as keyof typeof modes].time;
		}
	});

	function startInterval() {
		clearInterval(timer);
		timer = setInterval(() => {
			if (timeLeft > 0) {
				timeLeft--;
				if (timeLeft % 10 === 0) {
					updateNotification();
					saveState();
				}
			} else {
				handleComplete();
			}
		}, 1000);
	}

	function saveState() {
		localStorage.setItem('pomodoro_mode', mode);
		localStorage.setItem('pomodoro_running', isRunning.toString());
		localStorage.setItem('pomodoro_timeLeft', timeLeft.toString());
		if (isRunning) {
			const endTime = Date.now() + timeLeft * 1000;
			localStorage.setItem('pomodoro_endTime', endTime.toString());
		} else {
			localStorage.removeItem('pomodoro_endTime');
		}
	}

	onDestroy(() => {
		clearInterval(timer);
	});

	function toggleTimer() {
		if (isRunning) {
			clearInterval(timer);
			isRunning = false;
		} else {
			if (permission === 'default') requestPermission();
			isRunning = true;
			startInterval();
		}
		saveState();
		updateNotification();
	}

	function resetTimer() {
		clearInterval(timer);
		isRunning = false;
		timeLeft = modes[mode as keyof typeof modes].time;
		saveState();
		updateNotification();
	}

	function setMode(newMode: string) {
		mode = newMode;
		resetTimer();
	}

	function handleComplete() {
		clearInterval(timer);
		isRunning = false;
		timeLeft = 0;
		saveState();
		showCompletionNotification();
	}

	function formatTime(seconds: number) {
		const mins = Math.floor(seconds / 60);
		const secs = seconds % 60;
		return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
	}

	async function requestPermission() {
		if ('Notification' in window) {
			permission = await Notification.requestPermission();
		}
	}

	function updateNotification() {
		if (permission !== 'granted' || !isRunning) {
			// Clear notification if stopped
			if ('serviceWorker' in navigator && !isRunning) {
				navigator.serviceWorker.ready.then(reg => {
					reg.getNotifications({ tag: 'pomodoro-timer' }).then(notifications => {
						notifications.forEach(n => n.close());
					});
				});
			}
			return;
		}

		const title = `${modes[mode as keyof typeof modes].label}: ${formatTime(timeLeft)}`;
		const options = {
			body: isRunning ? 'Session in progress...' : 'Timer paused',
			icon: '/pwa-192x192.png',
			badge: '/favicon.svg',
			tag: 'pomodoro-timer',
			silent: true, // Don't buzz every 10 seconds
			renotify: false
		};

		if ('serviceWorker' in navigator) {
			navigator.serviceWorker.ready.then(reg => {
				reg.showNotification(title, options);
			});
		}
	}

	function showCompletionNotification() {
		if (permission !== 'granted') return;

		const title = 'Time is up!';
		const options = {
			body: `Your ${modes[mode as keyof typeof modes].label} session has ended.`,
			icon: '/pwa-192x192.png',
			badge: '/favicon.svg',
			tag: 'pomodoro-complete',
			vibrate: [200, 100, 200]
		};

		if ('serviceWorker' in navigator) {
			navigator.serviceWorker.ready.then(reg => {
				reg.showNotification(title, options);
			});
		} else {
			new Notification(title, options);
		}
	}
</script>

<div class="flex flex-col h-full">
	<div class="flex items-center justify-between mb-6">
		<div class="flex items-center gap-3">
			<div class="p-2 rounded-xl {modes[mode as keyof typeof modes].bg} {modes[mode as keyof typeof modes].color}">
				<Brain size={24} />
			</div>
			<h2 class="text-xl font-bold">Pomodoro</h2>
		</div>
		<button 
			onclick={requestPermission}
			class="p-2 rounded-lg hover:bg-[#222] transition {permission === 'granted' ? 'text-emerald-500' : 'text-gray-600'}"
			title={permission === 'granted' ? 'Notifications Enabled' : 'Enable Notifications'}
		>
			{#if permission === 'granted'}
				<Bell size={18} />
			{:else}
				<BellOff size={18} />
			{/if}
		</button>
	</div>

	<div class="flex gap-2 mb-8 bg-[#1a1a1a] p-1 rounded-xl w-fit border border-[#222]">
		{#each Object.entries(modes) as [key, m] (key)}
			<button 
				onclick={() => setMode(key)}
				class="px-3 py-1.5 rounded-lg text-xs font-bold transition {mode === key ? 'bg-[#222] text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}"
			>
				{m.label}
			</button>
		{/each}
	</div>

	<div class="flex-1 flex flex-col items-center justify-center py-4">
		<div class="relative group">
			<!-- Outer glow -->
			<div class="absolute inset-0 blur-3xl opacity-20 {modes[mode as keyof typeof modes].bg} rounded-full transition-all duration-1000 {isRunning ? 'scale-125 opacity-30' : 'scale-100'}"></div>
			
			<div class="text-7xl font-black tracking-tighter tabular-nums mb-8 relative z-10">
				{formatTime(timeLeft)}
			</div>
		</div>

		<div class="flex items-center gap-4 relative z-10">
			<button 
				onclick={resetTimer}
				class="p-4 rounded-2xl bg-[#1a1a1a] border border-[#222] text-gray-400 hover:text-white hover:bg-[#222] transition"
			>
				<RotateCcw size={24} />
			</button>
			
			<button 
				onclick={toggleTimer}
				class="px-10 py-4 rounded-2xl {isRunning ? 'bg-orange-600 hover:bg-orange-700' : 'bg-white text-black hover:bg-gray-200'} font-bold transition flex items-center gap-2 shadow-xl shadow-white/5"
			>
				{#if isRunning}
					<Pause size={24} fill="currentColor" />
					<span>Pause</span>
				{:else}
					<Play size={24} fill="currentColor" />
					<span>Start</span>
				{/if}
			</button>

			<button 
				onclick={() => setMode(mode === 'focus' ? 'short-break' : 'focus')}
				class="p-4 rounded-2xl bg-[#1a1a1a] border border-[#222] text-gray-400 hover:text-white hover:bg-[#222] transition"
			>
				<Coffee size={24} />
			</button>
		</div>
	</div>
</div>

<style>
	@keyframes pulse {
		0%, 100% { opacity: 0.2; transform: scale(1); }
		50% { opacity: 0.3; transform: scale(1.1); }
	}
</style>
