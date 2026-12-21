<script setup lang="ts">
import { feed, image, type NewsItem } from '../news';

const { data, error } = await useFetch<NewsItem[]>(feed);
const items = computed(() => data.value?.slice(0, 2) ?? []);
</script>

<template>
	<ol v-if="items.length && !error" class="inline-news-feed">
		<li v-for="item of items" class="news-item">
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
	</ol>

	<template v-else>
		<div class="error-message">
			<p><b>Something went wrong.</b></p>
			<p>The news couldn't be loaded. Please try again later.</p>
		</div>
	</template>
</template>

<style scoped>
.inline-news-feed {
	display: flex;
	gap: var(--gap-m);
	margin: 0;
	padding: 0;
	list-style: none;
}

.news-item {
	display: flex;
	flex-flow: column nowrap;
	gap: var(--gap-s);
	width: 100%;
	padding: var(--gap-m);
	font-size: var(--font-size-s);
	background: var(--color-card-metal);
	border-radius: var(--border-radius-m);

	& * {
		margin: 0;
	}

	& img {
		width: 100%;
		height: 5em;
		object-fit: cover;
		border-radius: var(--border-radius-s);
	}

	& a {
		all: unset;
		box-sizing: border-box;
		display: grid;
		place-items: center;
		margin-block-start: auto;
		padding: var(--gap-s);
		font-size: var(--font-size-s);
		border-radius: var(--border-radius-s);
		cursor: pointer;

		&:is(:focus-visible, :hover) {
			background: var(--color-orange-faint);
		}
	}
}

.error-message {
	width: 100%;
	padding-block: var(--gap-m);
	font-size: var(--font-size-s);
	text-align: center;
	text-wrap: balance;
	background: var(--color-card-metal);
	border-radius: var(--border-radius-m);
}
</style>
