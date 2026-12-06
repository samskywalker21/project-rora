<template>
  <div class="flex flex-row items-center gap-2">
    <UIcon v-if="icon" :name="icon" />
    <div class="flex flex-col">
      <h3 class="text-lg font-bold">{{ title }}</h3>
      <p v-if="description">{{ description }}</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps< {
  title: string
  description?: string
  icon?: string
} >()
</script>

<style scoped>
</style>
