<script lang="ts">
  import { useRegisterSW } from 'virtual:pwa-register/svelte';

  const {
    needRefresh,
    updateServiceWorker,
    offlineReady
  } = useRegisterSW({
    onRegistered(r) {
      console.log('SW Registered');
    },
    onRegisterError(error) {
      console.log('SW registration error', error);
    },
  });

  const close = () => {
    offlineReady.set(false);
    needRefresh.set(false);
  };

  let toast = $derived($offlineReady || $needRefresh);
</script>

{#if toast}
<div class="fixed right-0 bottom-0 m-4 p-4 bg-[#111] border border-[#222] rounded-2xl shadow-2xl z-[100] flex flex-col gap-3 min-w-[300px]" role="alert">
  <div class="text-sm font-medium text-gray-200">
    {#if $offlineReady}
      <span class="flex items-center gap-2 text-emerald-500">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
        App ready to work offline
      </span>
    {:else}
      <span class="flex items-center gap-2 text-blue-500">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
        New update available
      </span>
    {/if}
  </div>
  <div class="flex gap-2">
    {#if $needRefresh}
      <button 
        onclick={() => updateServiceWorker(true)}
        class="flex-1 bg-white text-black text-xs font-bold py-2 rounded-lg hover:bg-gray-200 transition"
      >
        Reload
      </button>
    {/if}
    <button 
      onclick={close}
      class="flex-1 bg-[#222] text-white text-xs font-bold py-2 rounded-lg hover:bg-[#333] transition"
    >
      Close
    </button>
  </div>
</div>
{/if}
