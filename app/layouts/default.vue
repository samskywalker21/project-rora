<template>
  <div class="flex flex-row h-dvh flex-1">
    <LayoutSidebar v-model:open="showSidebar" />
    <div class="flex flex-col flex-1">
      <div class="flex flex-col flex-1">
        <LayoutHeader v-model:open="showSidebar" />
        <div
          class="flex flex-col flex-1 border border-amber-400 p-6 overflow-y-auto"
        >
          <slot />
        </div>
        <LayoutFooter />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const showSidebar = ref( true )
</script>

<style scoped>
</style>
