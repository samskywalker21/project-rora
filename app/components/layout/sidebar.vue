<template>
  <USidebar v-model:open="open">
    <UNavigationMenu orientation="vertical" variant="link" :items="items" />
  </USidebar>
</template>

<script lang="ts" setup>
import type { NavigationMenuItem } from '@nuxt/ui'

const open = defineModel< boolean >( 'open', { required: true } )

const { data: session } = await authClient.useSession( useFetch )

const main: NavigationMenuItem[] = [
  {
    label: 'Home',
    type: 'label',
  },
  {
    label: 'Dashboard',
    type: 'link',
    to: '/dashboard',
  },
]

const admin: NavigationMenuItem[] = [
  {
    label: 'Admin',
    type: 'label',
  },
  {
    label: 'Users',
    type: 'link',
    to: '/admin/users',
  },
  {
    label: 'Facilities',
    type: 'link',
    to: '/admin/facilities',
  },
]

const items = computed( () => {
  let composedItems = main

  if ( session.value?.user.role === 'admin' ) {
    composedItems.push( ...admin )
  }

  return composedItems
} )
</script>

<style scoped>
</style>
