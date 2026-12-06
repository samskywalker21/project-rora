<template>
  <div
    class="flex flex-row-reverse justify-between items-center w-full min-h-(--ui-header-height) px-4"
  >
    <div class="flex flex-row gap-2">
      <UColorModeButton variant="link" />
      <SessionUser />
    </div>
    <UButton
      class="lg:hidden"
      color="neutral"
      icon="i-lucide-panel-left-open"
      variant="link"
      @click="open = ! open"
    />
  </div>
</template>

<script lang="ts" setup>
const open = defineModel< boolean >( 'open', { required: true } )
</script>

<style scoped>
</style>
