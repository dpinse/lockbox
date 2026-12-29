<script lang="ts">
	import Policy from '#lib/components/Policy.svelte';
	import { CONTACT } from '#lib/policies.ts';
</script>

<Policy title="Accessibility">
	<h2>The goal</h2>
	<p>Everyone should be able to use lockbox, including people who use a keyboard, screen reader, zoom or reduced motion. I build toward the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. Nobody independent has checked lockbox against it yet.</p>

	<h2>Known limits</h2>
	<ul>
		<li>Encrypting and decrypting need JavaScript.</li>
		<li>I haven't tested lockbox with a real screen reader or at 200% zoom yet.</li>
		<li>Keys are long strings of characters. The copy, download and share link options save you from typing or reading them out.</li>
	</ul>

	<h2>Report a problem</h2>
	<p>Email <a href="mailto:{CONTACT}">{CONTACT}</a> with the page, what went wrong and, if you want to share it, the device or assistive tool you use. Please don't send passwords, private keys or private files. I aim to reply within a week.</p>
</Policy>
