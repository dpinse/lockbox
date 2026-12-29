<script lang="ts">
	import type { Snippet } from 'svelte';
	let { title, children }: { title: string; children: Snippet } = $props();
</script>

<svelte:head><title>{title} · lockbox</title></svelte:head>

<div class="page-head">
	<h1>{title}</h1>
	<p>In effect since <time datetime="2026-12-29">December 29, 2026</time></p>
</div>

<article class="card">{@render children()}</article>

<style>
	article :global(h2) {
		font-size: 18px;
		font-weight: 600;
		margin: 28px 0 8px;
	}
	article :global(h2:first-child) {
		margin-top: 0;
	}
	article :global(p + p),
	article :global(ul) {
		margin: 12px 0 0;
	}
	article :global(ul) {
		padding-left: 20px;
	}
	article :global(ul + p) {
		margin-top: 12px;
	}
	article :global(li + li) {
		margin-top: 6px;
	}
</style>
