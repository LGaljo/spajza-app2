// import * as jwt from 'jsonwebtoken';
import {defineNuxtPlugin, useRoute} from "#app";
import {useAuthStore} from "~/stores/auth.store";
import {useRouter} from "#vue-router";

const unprotectedPaths = [
  '/login',
  '/registration',
  '/registration/complete',
  '/registration/verify',
  '/forgotten-password',
  '/change-password',
]

const adminOnlyPaths = [
  '/users',
  '/tags',
  '/categories',
  '/import',
  '/edit',
  '/add'
]

const keeperOnlyPaths = [
  '/import',
  '/edit',
  '/add'
]

export default defineNuxtPlugin(nuxtApp => {
  const authStore = useAuthStore()
  const router = useRouter()
  const route = useRoute()

  nuxtApp.hooks.hook('app:created', async () => {
    console.log('check auth')
    console.log(route)
    if (process.client) {
      await checkAuth(route, router);
    }
  })
})

export async function checkAuth(route, router) {
  if (
    !unprotectedPaths.find(path => decodeURI(route.fullPath).startsWith(path))
  ) {
    console.log('route is protected')
    if (localStorage.getItem('jwt')) {
      const decoded = jwt.decode(localStorage.getItem('jwt'), {complete: false})
      if (
        adminOnlyPaths.find(path => decodeURI(route.fullPath).startsWith(path)) &&
        decoded.role !== 'ADMIN'
      ) {
        if (
          keeperOnlyPaths.find(path => decodeURI(route.fullPath).startsWith(path)) &&
          decoded.role === 'KEEPER'
        ) {
          return;
        }
        await router.push('/')
      }
    } else {
      await router.push('/login')
    }
  } else {
    console.log('route is not protected')
  }
}
