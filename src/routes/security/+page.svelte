<script lang="ts">
	import Policy from '#lib/components/Policy.svelte';
	import { CONTACT } from '#lib/policies.ts';
</script>

<Policy title="Report a security problem">
	<h2>Report a problem</h2>
	<p>If you find a weakness in lockbox, its file format or this site, email <a href="mailto:{CONTACT}">{CONTACT}</a> instead of opening a public GitHub issue. Include what you did and what happened. A small test file helps, but please don't send real passwords, private keys or private files.</p>
	<p>Some gaps are <a href="https://github.com/dpinse/lockbox/blob/main/docs/open-items.md">already listed</a>. Tell me if one is worse than it says.</p>

	<h2>Ground rules</h2>
	<p>If you act in good faith and stay inside these rules, I won't take legal action against you for the research:</p>
	<ul>
		<li>test only lockbox.dpinse.com and the lockbox code, not AWS, GitHub or anyone else's systems</li>
		<li>use your own files and keys, and run your own copy for anything that could break the site</li>
		<li>no denial of service, heavy automated scanning, spam or social engineering</li>
		<li>give me a fair chance to fix it before you publish, normally 90 days</li>
	</ul>

	<h2>What happens next</h2>
	<p>This is a one-person project, so I aim to reply within a week. I'll tell you whether I can reproduce it and when it's fixed. There is no bug bounty or payment. I'm happy to credit you if you want.</p>
</Policy>
