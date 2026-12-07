<template>
  <USidebar title="Project RORA" v-model:open="open">
    <UNavigationMenu orientation="vertical" variant="link" :items="items" />
  </USidebar>
</template>

<script lang="ts" setup>
import type { NavigationMenuItem } from '@nuxt/ui'

const open = defineModel< boolean >( 'open', { required: true } )

const { data: session } = await authClient.useSession( useFetch )

const main: NavigationMenuItem[] = [
  {
    label: 'Dashboard',
    type: 'link',
    to: '/dashboard',
  },
]

const specimen: NavigationMenuItem[] = [
  {
    label: 'Specimen',
    type: 'label',
  },
  {
    label: 'Add Specimen',
    type: 'link',
    to: '/specimen/add',
  },
  {
    label: 'Masterlist',
    type: 'link',
    to: '/specimen/masterlist',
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
  {
    label: 'Laboratory Tests',
    type: 'link',
    to: '/admin/tests',
  },
]

const items = computed( () => {
  let composedItems = main
  composedItems.push( ...specimen )

  if ( session.value?.user.role === 'admin' ) {
    composedItems.push( ...admin )
  }

  return composedItems
} )
</script>

<style scoped>
</style>
