<script setup lang="ts">
defineProps<{
	link?: string;
}>();
</script>

<template>
	<div class="mid-page-heading">
		<h2><slot></slot></h2>
		<NuxtLink v-if="link" :to="link">
			<slot name="link"></slot>
		</NuxtLink>
	</div>
</template>

<style scoped>
.mid-page-heading {
	display: flex;
	flex-flow: column-reverse nowrap;
	gap: var(--gap-xs);
	font-family: "Ovo", sans-serif;

	& h2 {
		margin: 0;
		font-weight: 400;
	}

	& a {
		color: var(--color-text-dim);
		text-decoration: none;
		transition: var(--transition-s) ease color;

		&:is(:focus-visible, :hover) {
			color: inherit;
		}
	}
}
</style>
