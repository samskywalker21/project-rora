<template>
  <UDropdownMenu :items="items">
    <UButton variant="link">
      <UAvatar />
    </UButton>
  </UDropdownMenu>
</template>

<script lang="ts" setup>
import type { DropdownMenuItem } from '@nuxt/ui'

// const { session, user } = await useExistingSession()

const items: DropdownMenuItem[][] = [
  [
    {
      label: 'Profile',
      type: 'link',
      to: '/profile',
    },
  ],
  [
    {
      label: 'Logout',
      color: 'error',
      onSelect: handleLogout,
    },
  ],
]

async function handleLogout() {
  await authClient.signOut()
  clearNuxtData()
  return navigateTo( '/' )
}
</script>

<style scoped>
</style>
