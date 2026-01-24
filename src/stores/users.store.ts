import { defineStore } from 'pinia'
import {ref} from "vue";
import {toast} from "vue3-toastify";

export const useUserStore = defineStore('users', () => {
  const user = ref()
  const token = ref('')
  const error = ref(null)
  const loading = ref(false)
  const runtimeConfig = useRuntimeConfig()
  const router = useRouter()

  const fetchUser = async (userId) => {
    const data = await $fetch(runtimeConfig.public.apiUrl +  '/users/' + userId)
    console.log(data)
    user.value = data
  }

  const registration = async (data: RegistrationData) => {
    await $fetch(runtimeConfig.public.apiUrl +  '/users', {
      method: 'POST',
      body: JSON.stringify(data),
    })
      .then((res) => {
        console.log(res)
        if (!res.success) {
          if (res?.code === 11000 && res?.key?.hasOwnProperty('email')) {
            error.value = `Uporabnik z emailom "${res?.key?.email}" že obstaja`;
          } else if (res?.code === 11000 && res?.key?.hasOwnProperty('username')) {
            error.value = `Uporabnik z uporabniškim imenom "${res?.key?.username}" že obstaja`;
          }
        } else {
          router.replace({ path: '/registration/complete', query: { userId: res?.user?._id }})
        }
      })
      .catch((err) => {
        console.log(err)
        toast.error(err.message)
      })
  }

  return {
    error,
    loading,
    token,
    user,
    fetchUser,
    registration,
  }
})


