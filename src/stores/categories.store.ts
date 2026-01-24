import { defineStore } from 'pinia'
import {ref} from "vue";

export const useCategoriesStore = defineStore('categories', () => {
  const list = ref()
  const error = ref(null)
  const loading = ref(false)

  const runtimeConfig = useRuntimeConfig()

  const fetchAll() = () => {

  }

  return {
    error,
    loading,
    list,
  }
})


