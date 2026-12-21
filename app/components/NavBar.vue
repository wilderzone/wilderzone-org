<script setup lang="ts">
</script>

<template>
	<nav>
		<div class="stripe"></div>
		<div class="angle"></div>
		<NuxtLink to="/" class="logo">
			<h1>
				<img src="~/assets/images/logo.png" alt="Wilderzone">
				<img src="~/assets/images/logo-collapsed.png" alt="Wilderzone">
			</h1>
		</NuxtLink>
		<ul>
			<li>
				<NuxtLink to="/news">News</NuxtLink>
			</li>
			<li>
				<NuxtLink to="/wiki">Wiki</NuxtLink>
			</li>
			<li>
				<a href="https://llamagrab.net" target="_blank" rel="noreferrer">Servers</a>
			</li>
			<li>
				<NuxtLink to="/transparency">About</NuxtLink>
			</li>
		</ul>
	</nav>
</template>

<style scoped>
nav {
	--background: var(--background-noise) var(--color-grey);
	--chamfer: var(--gap-l);
	--overshoot: 1px;
	position: sticky;
	top: 0;
	right: 0;
	left: 0;
	z-index: var(--z-index-top);
	display: grid;
	grid-template:
		'logo     links          links' minmax(40px, auto)
		'logo     angle          .    ' var(--chamfer)
		/ auto    var(--chamfer) 1fr;
	flex-shrink: 0;
	font-size: var(--font-size-s);
	filter: drop-shadow(0 -2px 10px #0006);
}

.logo {
	grid-area: logo;
	display: grid;
	place-items: center;
	height: 100%;
	padding: var(--gap-xs) var(--gap-s);
	color: inherit;
	text-decoration: none;
	background: var(--background);

	& h1 {
		display: flex;
		align-items: center;
		margin: 0;
	}

	& img {
		opacity: 0.75;
		transition: var(--transition-s) ease all;

		&:last-of-type {
			display: none;
			margin-right: calc(var(--gap-s) * -1);
		}
	}

	&:is(:focus-visible, :hover) img {
		opacity: 1;
	}
}

ul {
	grid-area: links;
	display: flex;
	justify-content: flex-end;
	margin: 0;
	padding: 0 var(--gap-m) 0 0;
	list-style: none;
	background: var(--background);

	& a {
		display: grid;
		place-items: center;
		height: 100%;
		padding: 0 var(--gap-m);
		color: #ffffffb2;
		font-weight: 400;
		text-decoration: none;
		text-transform: uppercase;
		transition: var(--transition-s) ease all;

		&:is(:focus-visible, :hover) {
			color: #fff;
			background: #fff1;
		}
	}
}

.angle {
	grid-area: angle;
	background: var(--background);
	clip-path: polygon(
		calc(0% - var(--overshoot)) calc(0% - var(--overshoot)),
		calc(100% + var(--overshoot)) calc(0% - var(--overshoot)),
		calc(0% - var(--overshoot)) calc(100% + var(--overshoot))
	);
}

.stripe {
	grid-area: 2 / 1 / 3 / 4;
	place-self: start;
	width: 100%;
	height: 3px;
	background: var(--color-orange);
}

@media only screen and (max-width: 700px) {
	.logo img:first-of-type {
		display: none;
	}
	.logo img:last-of-type {
		display: inline;
	}
}
</style>
