<template>
  <UForm
    class="flex flex-col gap-4 max-w-250"
    :schema="specimenInputSchema"
    :state="state"
    @submit="submitForm"
  >
    <div class="grid grid-cols-1 gap-4">
      <!-- Facility and Dates Section -->
      <div class="gap-4 grid grid-cols-1">
        <UFormField label="Facility" name="facilityId">
          <USelectMenu
            class="w-full"
            label-key="name"
            value-key="id"
            v-model="state.facilityId"
            :items="facilities ?? []"
          />
        </UFormField>
        <div class="grid grid-cols-2 gap-4">
          <UFormField label="Date Collected" name="dateCollected">
            <UInput class="w-full" type="date" v-model="state.dateCollected" />
          </UFormField>
          <UFormField label="Date Received" name="dateReceived">
            <UInput class="w-full" type="date" v-model="state.dateReceived" />
          </UFormField>
        </div>
      </div>
      <USeparator />
      <!-- Facility and Dates Section -->
      <!-- Patient Information Section -->
      <h4 class="text-md font-semibold">Patient Information</h4>
      <div class="grid grid-cols-3 gap-4">
        <UFormField label="Last Name" name="lastName">
          <UInput class="w-full" v-model="state.lastName" />
        </UFormField>
        <UFormField label="First Name" name="firstName">
          <UInput class="w-full" v-model="state.firstName" />
        </UFormField>
        <UFormField label="Middle Name" name="middleName">
          <UInput class="w-full" v-model="state.middleName" />
        </UFormField>
      </div>
      <USeparator />
      <!-- Patient Information Section -->
      <h4 class="text-md font-semibold">Specimen Information</h4>
      <div class="grid grid-cols-3 gap-4">
        <UFormField label="Serial" name="serial">
          <UInput class="w-full" v-model="state.serial" />
        </UFormField>
        <UFormField label="Volume" name="volume">
          <UInput class="w-full" v-model="state.volume" />
        </UFormField>
        <UFormField label="Consistency" name="consistency">
          <UInput class="w-full" v-model="state.consistency" />
        </UFormField>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <UFormField label="History of Treatment" name="history">
          <UToggleGroup
            attached
            variant="soft"
            v-model="state.history"
            :items="hot"
          />
        </UFormField>
        <UFormField label="Status" name="status">
          <UToggleGroup
            attached
            variant="soft"
            v-model="state.status"
            :items="statusItems"
          />
        </UFormField>
      </div>
      <UFormField class="w-full" label="Reason for Examination" name="reason">
        <UToggleGroup
          attached
          variant="soft"
          v-model="state.reason"
          :items="rfe"
        />
      </UFormField>
      <UFormField
        label="Follow-up Number"
        name="followUp"
        v-show="state.reason === 'M'"
      >
        <UInput class="w-full" v-model="state.followUp" />
      </UFormField>
      <!-- Specimen Information Section -->
      <UFormField label="Specimen Tests" name="specimenTests">
        <UCheckboxGroup
          class="w-full"
          description-key="name"
          label-key="code"
          orientation="horizontal"
          value-key="id"
          variant="card"
          v-model="state.specimenTests"
          :items="labs"
        />
      </UFormField>
      <UFormField label="Remarks" name="remarks">
        <UTextarea class="w-full" v-model="state.remarks" />
      </UFormField>
    </div>
    <UButton class="justify-center" label="Submit" type="submit" />
  </UForm>
</template>

<script lang="ts" setup>
import type { FormSubmitEvent, ToggleGroupItem } from '@nuxt/ui'

const toast = useToast()

const { data: facilities } = await useFetch( '/api/v1/facilities', {
  key: 'facilities',
  dedupe: 'cancel',
  lazy: true,
} )

const { data: labs } = await useFetch( '/api/v1/labs', {
  key: 'labs',
  dedupe: 'cancel',
  lazy: true,
} )

const hot: ToggleGroupItem[] = [
  {
    label: 'New',
    value: 'N',
  },
  {
    label: 'Re-treatment',
    value: 'R',
  },
]

const rfe: ToggleGroupItem[] = [
  {
    label: '(B) Baseline',
    value: 'B',
  },
  {
    label: '(M) Follow-up',
    value: 'M',
  },
  {
    label: '(PT1) Post-Treatment 1',
    value: 'PT1',
  },
  {
    label: '(PT2) Post-Treatment 2',
    value: 'PT2',
  },
  {
    label: '(D) Diagnosis',
    value: 'D',
  },
]

const statusItems: ToggleGroupItem[] = [
  {
    label: 'Accepted',
    value: 'A',
  },
  {
    label: 'Rejected',
    value: 'R',
  },
  {
    label: 'On-hold',
    value: 'O',
  },
]

const state: Partial< SpecimenInput > = reactive( {
  facilityId: undefined,
  dateCollected: undefined,
  dateReceived: undefined,
  lastName: undefined,
  firstName: undefined,
  middleName: undefined,
  serial: undefined,
  volume: undefined,
  consistency: undefined,
  history: undefined,
  status: undefined,
  reason: undefined,
  followUp: undefined,
  specimenTests: [],
  remarks: undefined,
} )

function resetForm() {
  state.facilityId = undefined
  state.dateCollected = undefined
  state.dateReceived = undefined
  state.lastName = undefined
  state.firstName = undefined
  state.middleName = undefined
  state.serial = undefined
  state.volume = undefined
  state.consistency = undefined
  state.history = undefined
  state.status = undefined
  state.reason = undefined
  state.followUp = undefined
  state.specimenTests = []
  state.remarks = undefined
}

async function submitForm( event: FormSubmitEvent< SpecimenInput > ) {
  const body = event.data

  await $fetch( '/api/v1/specimen/add', {
    method: 'POST',
    body,
  } )
    .then( () => {
      toast.add( {
        title: 'Success',
        description: 'Specimen added successfully',
        color: 'success',
      } )

      resetForm()
    } )
    .catch( error => {
      useFetchError( error )
    } )
}
</script>

<style scoped>
</style>
