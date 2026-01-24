<script setup lang="ts">
import {useAuthStore} from "~/stores/auth.store";
import {useForm} from 'vee-validate';
import * as yup from 'yup';
import {AtSymbolIcon} from "@heroicons/vue/24/solid";

const authStore = useAuthStore();

definePageMeta({
  layout: 'tight'
})

const {errors, handleSubmit, defineField} = useForm({
  validationSchema: yup.object({
    email: yup.string().email().required(),
  }),
});

const onSubmit = handleSubmit(values => {
  authStore.requestPasswordChange(values)
})

const [email, emailAttrs] = defineField('email');

</script>

<template>
  <section class="">
    <h1 class="mb-2 text-center mb-8">Pozabljeno geslo</h1>
    <div class="mb-2">Na vnešeni račun boš dobil povezavo za ponastavitev gesla</div>

    <form @submit.stop.prevent="onSubmit" class="flex flex-col gap-2">
      <div class="form-control">
        <label class="input input-bordered flex items-center gap-2">
          <AtSymbolIcon class="w-6" />
          <input type="text" v-model="email" v-bind="emailAttrs" class="grow"
                 placeholder="Elektronski naslov"/>
        </label>
        <div v-if="errors.email" class="badge badge-error my-2">{{ errors.email }}</div>
      </div>


      <button class="btn btn-primary">Zahtevaj ponastavitev</button>
      <div v-if="authStore.error" class="badge badge-error w-full">{{ authStore.error }}</div>
    </form>

  </section>
</template>

<style scoped>

</style>