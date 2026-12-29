<script lang="ts">
	import Policy from '#lib/components/Policy.svelte';
	import { CONTACT } from '#lib/policies.ts';
</script>

<Policy title="Terms of service">
	<h2>Using lockbox</h2>
	<p>lockbox is a free tool that I run at lockbox.dpinse.com. By using it, you agree to these terms. Please don't:</p>
	<ul>
		<li>break the law with it or use it to harm someone</li>
		<li>encrypt files you have no right to lock, such as someone else's</li>
		<li>overload the site or interfere with other visitors</li>
	</ul>
	<p>Some places limit the use of encryption. Check the rules where you are.</p>

	<h2>Passwords and keys can't be recovered</h2>
	<p>If you lose the password or private key for a file, nobody can open it, including me. Keep an unencrypted copy of anything important until you have checked that you can open the encrypted one.</p>

	<h2>What lockbox can and can't promise</h2>
	<p>lockbox uses established encryption from the libsodium library, but its file format is my own design and no outside cryptographer has reviewed it yet. The <a href="https://github.com/dpinse/lockbox/blob/main/docs/open-items.md">known gaps</a> are public. Don't rely on it where a failure could put someone in danger.</p>
	<p>It can't protect a file from a weak password, or from someone who already controls your device.</p>

	<h2>The code</h2>
	<p>lockbox is open source under the GPL-3.0, and <a href="https://github.com/dpinse/lockbox">the code is on GitHub</a>. That license covers copying, changing and running your own version. Files you encrypt stay yours.</p>

	<h2>Responsibility</h2>
	<p>lockbox is provided as is. I try to keep it working and online, but I can't promise either.</p>
	<p>As far as the law allows, I'm not responsible for losses that come from using it, such as files you can't open or files someone else opens. Some places don't allow limits like this. Nothing here takes away rights the law gives you.</p>

	<h2>Changes</h2>
	<p>I may update these terms. The date at the top changes when I do, and a change applies only from that date on.</p>

	<h2>Contact</h2>
	<p><a href="mailto:{CONTACT}">{CONTACT}</a></p>
</Policy>
