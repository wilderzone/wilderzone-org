<script setup lang="ts">
import { feed, image, type NewsItem } from './news';

const { data, error } = await useFetch<NewsItem[]>(feed);
const route = useRoute();
const activeSort = computed(() => route.query.sort === 'oldest' ? 'oldest' : 'latest');
const items = computed(() => data.value ? activeSort.value === 'oldest' ? [...data.value].reverse() : data.value : []);

function matchesPreviousYear(index: number): boolean {
	const current = items.value[index];
	const previous = items.value[index - 1];
	return year(current?.date) === year(previous?.date)
}

function transitionDelay(index: number): string {
	const delay = 0.1;
	return `${index * delay}s`;
}

function year(date: string | undefined): number | undefined {
	if (!date) return;
	return new Date(date).getFullYear();
}
</script>

<template>
	<NavBar />
	<PanoramaBar />
	<main>
		<PageHeading>News</PageHeading>

		<nav class="news-navigation">
			<div class="links">
				<NuxtLink
					:to="{ query: {} }"
					class="link"
					:class="{ active: activeSort === 'latest' }"
				>
					<Icon name="nrk:latest-news" />
					Latest
				</NuxtLink>
				<NuxtLink
					:to="{ query: { sort: 'oldest' } }"
					class="link"
					:class="{ active: activeSort === 'oldest' }"
				>
					<Icon name="carbon:modified-oldest" />
					Oldest
				</NuxtLink>
			</div>
		</nav>

		<ol v-if="items.length && !error" :key="activeSort" class="news-feed">
			<template v-for="item, index of items">
				<div
					v-if="!matchesPreviousYear(index)"
					class="year-marker"
				>{{ year(item.date) }}</div>

				<li class="news-item" :style="{ transitionDelay: transitionDelay(index) }">
					<img :src="image(item.image)" alt="">
					<h3>{{ item.title }}</h3>
					<time datetime="">{{ item.date }}</time>
					<p>{{ item.description }}</p>
					<a
						v-if="item.link"
						:href="item.link"
						target="_blank"
						rel="noreferrer"
					>More info</a>
				</li>
			</template>
		</ol>

		<PageEndMarker>
			<template v-if="!items.length || error">
				<p class="page-end-content"><b>Something went wrong</b></p>
				<p class="page-end-content">The news couldn't be loaded. Please try again later.</p>
			</template>
			<p v-else class="page-end-content">You're all caught up!</p>
		</PageEndMarker>
	</main>
	<Footer />
</template>

<style scoped>
.news-navigation {
	margin-top: calc(var(--gap-xl) * -0.9);
	padding-top: var(--gap-xl);
	background: var(--color-card);

	& .links {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: var(--gap-s);
		width: 100%;
		max-width: var(--content-width);
		margin: auto;
		padding: var(--gap-s) var(--gap-xl);
	}

	& .link {
		all: unset;
		box-sizing: border-box;
		display: flex;
		justify-content: center;
		align-items: center;
		gap: var(--gap-s);
		padding: var(--gap-s) var(--gap-m);
		font-size: var(--font-size-m);
		border-radius: var(--border-radius-s);
		cursor: pointer;

		&:is(:focus-visible, :hover) {
			background: var(--color-orange-faint);
		}

		&.active {
			color: var(--color-orange);
		}

		& .iconify {
			font-size: 1.3em;
		}
	}
}

.news-feed {
	display: flex;
	flex-flow: column nowrap;
	gap: var(--gap-xl);
	max-width: var(--content-width);
	margin: auto;
	padding: var(--gap-xl);
	list-style: none;
}

.year-marker {
	display: flex;
	align-items: center;
	gap: var(--gap-m);
	padding: 0 var(--gap-s);
	color: var(--color-text-dim);

	&::before,
	&::after {
		content: '';
		display: block;
		width: 100%;
		height: 1px;
		background: currentColor;
		opacity: 0.4;
	}
}

.news-item {
	display: flex;
	flex-flow: column nowrap;
	gap: var(--gap-m);
	padding: var(--gap-m);
	background: var(--color-card-metal);
	border-radius: var(--border-radius-m);
	opacity: 1;
	transition: var(--transition-l) ease opacity;

	@starting-style {
		opacity: 0;
	}

	& * {
		margin: 0;
	}

	& img {
		width: 100%;
		height: 10em;
		object-fit: cover;
		border-radius: var(--border-radius-s);
	}

	& a {
		all: unset;
		box-sizing: border-box;
		display: grid;
		place-items: center;
		padding: var(--gap-s);
		font-size: var(--font-size-m);
		border-radius: var(--border-radius-s);
		cursor: pointer;

		&:is(:focus-visible, :hover) {
			background: var(--color-orange-faint);
		}
	}
}

.page-end-content {
	color: var(--color-text-dim);
	font-size: var(--font-size-s);
	text-align: center;
	text-wrap: balance;

	&:first-child {
		margin-block-start: 0;
	}

	&:last-child {
		margin-block-end: 0;
	}
}
</style>
