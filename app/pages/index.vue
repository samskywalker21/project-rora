<template>
  <UForm
    class="w-[320px] flex flex-col gap-4"
    :schema="schema"
    :state="state"
    @submit="submitForm"
  >
    <UFormField label="Username" name="username">
      <UInput class="w-full" v-model="state.username" />
    </UFormField>
    <UFormField label="Password" name="password">
      <UInput
        class="w-full"
        v-model="state.password"
        :type="showPassword ? 'text' : 'password'"
      >
        <template #trailing>
          <UButton
            color="neutral"
            variant="link"
            :icon="showPassword ? 'i-lucide-eye-closed' : 'i-lucide-eye'"
            @click="showPassword = ! showPassword"
          />
        </template>
      </UInput>
    </UFormField>
    <UButton class="w-full justify-center" label="Login" type="submit" />
  </UForm>
</template>

<script lang="ts" setup>
import type { FormSubmitEvent } from '@nuxt/ui'
import * as z from 'zod'

definePageMeta( {
  layout: 'auth',
  middleware: 'no-auth',
} )

const toast = useToast()
const showPassword = ref( false )

const schema = z.object( {
  username: z.string().trim().min( 1, 'Required' ).max( 30, 'Too long' ),
  password: z.string().trim().min( 1, 'Required' ).max( 30, 'Too long' ),
} )

type FormSchema = z.infer< typeof schema >

const state = reactive< FormSchema >( {
  username: '',
  password: '',
} )

async function submitForm( event: FormSubmitEvent< FormSchema > ) {
  const { username, password } = event.data

  clearNuxtData()
  const res = await authClient.signIn.username( { username, password } )

  if ( res.error ) {
    toast.add( {
      title: 'Error',
      description: res.error.message,
      color: 'error',
    } )
    return
  }

  toast.add( {
    title: 'Success',
    description: 'Welcome',
    color: 'success',
  } )
  return navigateTo( '/dashboard', {
    replace: true,
  } )
}
</script>

<style scoped>
</style>
