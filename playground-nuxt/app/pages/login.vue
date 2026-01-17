<script lang="ts" setup>
import { SfButton, SfInput } from '@storefront-ui/vue';
import type { LoginMutationResponse } from '~/graphql/types';
import { MutationName } from '~/server/mutations';

const { $sdk } = useNuxtApp();
const email = ref('');
const password = ref('');
const loading = ref(false);
const errorMessage = ref('');
const user = useState('user', () => null);

const submit = async () => {
  if (loading.value) return;
  loading.value = true;
  errorMessage.value = '';

  try {
    const response = await $sdk.odoo.mutation<LoginMutationResponse, { email: string; password: string }>(
      { mutationName: MutationName.LoginMutation },
      { email: email.value, password: password.value }
    );

    const partner = response?.login?.user?.partner || null;

    if (!partner) {
      errorMessage.value = 'Login failed. Please check your credentials.';
      return;
    }

    user.value = partner;
    await navigateTo('/');
  } catch (error: any) {
    errorMessage.value = error?.data?.[0]?.message || error?.message || 'Login failed.';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="flex items-center justify-center min-h-[70vh] px-4">
    <div class="w-full max-w-md border border-neutral-200 rounded-md p-6 bg-white">
      <h1 class="text-xl font-semibold mb-4">Log in</h1>
      <form class="flex flex-col gap-4" @submit.prevent="submit">
        <SfInput v-model="email" type="email" placeholder="Email" label="Email" autocomplete="email" />
        <SfInput
          v-model="password"
          type="password"
          placeholder="Password"
          label="Password"
          autocomplete="current-password"
        />
        <p v-if="errorMessage" class="text-red-600 text-sm">{{ errorMessage }}</p>
        <SfButton type="submit" :disabled="loading">
          {{ loading ? 'Logging in...' : 'Log in' }}
        </SfButton>
      </form>
    </div>
  </div>
</template>
