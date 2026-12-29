<script lang="ts">
	import Policy from '#lib/components/Policy.svelte';
	import { CONTACT } from '#lib/policies.ts';
</script>

<Policy title="Privacy policy">
	<h2>The short version</h2>
	<p>lockbox encrypts and decrypts files on your device. Your files, file names, passwords and private keys are never sent to me or anyone else.</p>
	<p>There are no accounts, ads, analytics or cookies. This page covers lockbox.dpinse.com, which I run on my own.</p>

	<h2>What is collected</h2>
	<p>When your browser loads lockbox, it sends your IP address, browser type, the page it asked for and the time. Amazon Web Services (AWS) hosts the site and uses this to send you the page and block attacks. I can see traffic totals and samples of recent requests. I don't use them to work out who you are.</p>
	<p>If you email me, I receive your address and what you wrote, and I use it to answer you. Apple provides my inbox.</p>

	<h2>Share links</h2>
	<p>A share link holds your public key after the # sign. Browsers don't send that part to the website, but anyone who has the link can read the key. Public keys are meant to be shared.</p>

	<h2>What stays on your device</h2>
	<ul>
		<li>Your light or dark theme, if you pick one, in local storage.</li>
		<li>A copy of the app itself, so lockbox works offline.</li>
	</ul>
	<p>Both stay until you clear this site's data. lockbox doesn't store your files, passwords or keys. Files and keys you download are saved wherever your browser puts downloads.</p>

	<h2>Who receives information</h2>
	<ul>
		<li>AWS, for the visit details above. <a href="https://aws.amazon.com/privacy/">AWS privacy notice</a></li>
		<li>Apple, if you email me. <a href="https://www.apple.com/legal/privacy/">Apple privacy policy</a></li>
	</ul>
	<p>They may handle information outside your province or country. I may also have to hand over information if the law requires it, but I can't hand over files, passwords or keys because I never have them.</p>

	<h2>How long it is kept</h2>
	<p>AWS keeps visit data on its own schedule, and I don't export a copy. Emails stay in my inbox until I no longer need them or you ask me to delete them, unless the law requires me to keep something.</p>

	<h2>Your choices</h2>
	<p>You can ask what I have about you, ask for a copy, or ask me to correct or delete it, wherever you live. In practice, all I could have is email you sent me. Write from the address you used before. I aim to answer within 30 days.</p>
	<p>You can also complain to your local privacy regulator.</p>

	<h2>Changes</h2>
	<p>If what lockbox does with information changes, I'll update this page and its date.</p>

	<h2>Contact</h2>
	<p>For privacy questions or requests, email <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>
</Policy>
