import { defineStore } from 'pinia'
import {ref} from "vue";

export const useTracingStore = defineStore('tracing', () => {
  const list = ref()
  const error = ref(null)
  const loading = ref(false)

  const runtimeConfig = useRuntimeConfig()

  return {
    error,
    loading,
    list,
  }
})


