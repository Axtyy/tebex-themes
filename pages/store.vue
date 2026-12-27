<template>
    <div></div>
</template>

<script setup lang="ts">
// /store opens the first category
const categoryStore = useCategoryStore();
const first = categoryStore.categories[0];
await navigateTo(first ? `/category/${categorySlug(first)}` : "/", {
    replace: true,
});
</script>
