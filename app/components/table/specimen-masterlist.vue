<template>
  <UTable :columns="column" :data="data.data" />
</template>

<script lang="ts" setup>
import type { TableColumn } from '@nuxt/ui'

const { data } = await useFetch( '/api/v1/specimen/masterlist', {
  key: 'specimen-masterlist',
  dedupe: 'cancel',
  lazy: true,
  default: () => ( { data: [] } ),
} )

type SpecimenRow = ( typeof data.value.data )[ number ]

const column: TableColumn< SpecimenRow >[] = [
  {
    accessorKey: 'status',
    header: 'Status',
  },
  {
    accessorKey: 'facility.name',
    header: 'Requesting Facility',
  },
  {
    id: 'name',
    header: 'Name of Patient',
    accessorFn: row =>
      `${ row.lastName }, ${ row.firstName } ${ row.middleName ?? '' }`,
  },
  {
    accessorKey: 'reason',
    header: 'Reason for Examination',
    accessorFn: row => {
      if ( ! row.reason ) {
        return ''
      }
      return `${ parseReason( row.reason ) } ${ row.followUp ? `(${ row.followUp })` : '' }`
    },
  },
  {
    accessorKey: 'history',
    header: 'History of Treatment',
    accessorFn: row => {
      return row.history ? parseHistory( row.history ) : ''
    },
  },
  {
    accessorKey: 'dateCollected',
    header: 'Date Collected',
  },
  {
    accessorKey: 'dateReceived',
    header: 'Date Received',
  },
]
</script>

<style scoped>
</style>
