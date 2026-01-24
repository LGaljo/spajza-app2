import { defineStore } from 'pinia'
import type {ChangePassData, ExtChangePassData, LoginData, ResendData, VerificationData} from "~/lib/interfaces";
import {ref} from "vue";
import {toast} from "vue3-toastify";
import type {RegistrationData} from "vscode-languageclient";
import {useRouter} from "#vue-router";

export const useAuthStore = defineStore('auth', () => {
  const user = ref()
  const token = ref('')
  const error = ref(null)
  const loading = ref(false)

  const runtimeConfig = useRuntimeConfig()
  const router = useRouter()

  // if (localStorage.getItem('jwt')) {
  //   token.value = localStorage.getItem('jwt')
  // }

  const login = async (data: LoginData) => {
    loading.value = true
    await $fetch(runtimeConfig.public.apiUrl +  '/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    })
      .then(res => {
        user.value = res.data.user
        token.value = res.data.access_token
        // localStorage.setItem('jwt', res.data.access_token)
        router.replace('/')
      })
      .catch(err => {
        if (err.status === 401) {
          error.value = "Napačni prijavni podatki"
        } else {
          toast.error(err.message, {
            position: "top-right",
            autoClose: 5000,
          })
        }
      })
      .finally(() => {
        loading.value = false
      })
  }

  const changePassword = async (data: ChangePassData) => {
    loading.value = true
    await $fetch(runtimeConfig.public.apiUrl +  '/auth/change-password', {
      method: 'POST',
      body: JSON.stringify(data),
    })
      .then(() => {
        toast.success("Geslo uspešno spremenjeno!", {
          autoClose: 2000,
          position: ToastifyOption.POSITION.TOP_CENTER,
        })
      })
      .catch(error => {
        console.log(error)
        toast.error("Napaka!", {
          autoClose: 2000,
          position: ToastifyOption.POSITION.TOP_CENTER,
        })
      })
      .finally(() => {
        loading.value = false
      })
  }

  const changePasswordExternal = async (data: ExtChangePassData) => {
    loading.value = true
    await $fetch(runtimeConfig.public.apiUrl +  '/auth/ext-change-password', {
      method: 'POST',
      body: JSON.stringify(data),
    })
      .then(() => {
        toast.success("Geslo uspešno spremenjeno!", {
          autoClose: 2000,
          position: ToastifyOption.POSITION.TOP_CENTER,
        })
      })
      .catch(error => {
        console.log(error)
        toast.error("Napaka!", {
          autoClose: 2000,
          position: ToastifyOption.POSITION.TOP_CENTER,
        })
      })
      .finally(() => {
        loading.value = false
      })
  }

  const requestPasswordChange = async (data: ResendData) => {
    loading.value = true
    await $fetch(runtimeConfig.public.apiUrl +  '/auth/request-password-change', {
      method: 'POST',
      body: JSON.stringify(data),
    })
      .then(() => {
        toast.success("Zahteva uspešno poslana!", {
          autoClose: 2000,
          position: ToastifyOption.POSITION.TOP_CENTER,
        })
      })
      .catch(error => {
        console.log(error)
        toast.error("Napaka!", {
          autoClose: 2000,
          position: ToastifyOption.POSITION.TOP_CENTER,
        })
      })
      .finally(() => {
        loading.value = false
      })
  }

  const profileVerification = async (data: VerificationData) => {
    loading.value = true
    await $fetch(runtimeConfig.public.apiUrl +  '/auth/verification', {
      method: 'POST',
      body: JSON.stringify(data),
    })
      .then(() => {
        setTimeout(() => {
          router.replace('/login');
        }, 5000);
      })
      .catch(error => {
        console.log(error)
        toast.error("Napaka pri zahtevi!", {
          autoClose: 2000,
          position: ToastifyOption.POSITION.TOP_CENTER,
        })
      })
      .finally(() => {
        loading.value = false
      })
  }

  const resendProfileVerification = async (userId: string) => {
    loading.value = true
    await $fetch(runtimeConfig.public.apiUrl +  '/auth/resend-verification', {
      method: 'POST',
      body: JSON.stringify({ userId }),
    })
      .then(() => {
        setTimeout(() => {
          router.replace('/login');
        }, 5000);
      })
      .catch(error => {
        console.log(error)
        toast.error("Napaka pri zahtevi!", {
          autoClose: 2000,
          position: ToastifyOption.POSITION.TOP_CENTER,
        })
      })
      .finally(() => {
        loading.value = false
      })
  }

  return {
    user,
    token,
    error,
    loading,
    login,
    changePassword,
    changePasswordExternal,
    requestPasswordChange,
    profileVerification,
    resendProfileVerification,
  }
})


