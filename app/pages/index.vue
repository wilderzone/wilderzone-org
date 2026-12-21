<template>
	<NavBar />
	<PanoramaBar />
	<main>
		<PageHeading>Home</PageHeading>
		<section class="intro">
			<p><b>Welcome to the Wilderzone.org restoration project.</b></p>
			<p>We are in the process of restoring the <a href="https://web.archive.org/web/20160622130520/http://www.wilderzone.org/" target="_blank" rel="noreferrer">original Wilderzone.org website</a> that you may be familiar with, as well as bringing it up-to-date with the latest TA community content.</p>
			<p>You can contribute to the project through <a href="https://github.com/wilderzone/wilderzone-org" target="_blank" rel="noreferrer">our GitHub repository</a>, or get in contact with us via the <a href="https://discord.gg/dd8JgzJ">TA Community Hub Discord server</a>.</p>
			<p>Have a nice day!</p>
		</section>

		<section class="page-content">
			<MidPageHeading link="/news">
				<template v-slot:default>News & Announcements</template>
				<template v-slot:link>More &gt;</template>
			</MidPageHeading>
			<NewsComponentsInlineFeed />
		</section>
	</main>
	<Footer />
</template>

<style scoped>
.intro {
	width: 100%;
	max-width: var(--content-width);
	margin: var(--gap-l) auto;
	padding: 0 var(--gap-m);
	font-size: var(--font-size-s);
	background: #6699BF50;
	border: 1px solid #6699BF;
	border-radius: var(--border-radius-m);
}

.page-content {
	display: flex;
	flex-flow: column nowrap;
	gap: var(--gap-m);
	width: 100%;
	max-width: var(--content-width);
	margin: var(--gap-xl) auto;
	padding: 0 var(--gap-m);

	& .row {
		display: flex;
		flex-flow: row wrap;
		gap: var(--gap-m);
	}
}
</style>
