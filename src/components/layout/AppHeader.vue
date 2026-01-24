<script setup lang="ts">
  import {storeToRefs} from "pinia";
  import {useRouter} from "#vue-router";

  const router = useRouter()

  const logout = async () => {
    localStorage.removeItem('jwt');
    localStorage.removeItem('userId');
    // await this.unsetUser();
    await this.$router.replace('/login')
  }

</script>

<template>
  <div class="navbar bg-base-100">
    <div class="flex-1">
      <a class="btn btn-ghost text-xl">Špajza</a>
    </div>

    <div class="flex-none">
      <div class="dropdown dropdown-end">
        <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
          <div class="w-10 rounded-full flex justify-center content-center uppercase text-xl font-light bg-primary text-white">
            <div>T</div>
          </div>
        </div>
        <ul
            tabindex="0"
            class="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
          <li><a @click="router.push({ path: '/admin/add'})">Dodaj</a></li>
          <li><a @click="router.push({ path: '/admin/import'})">Uvozi</a></li>
          <li><a @click="router.push({ path: '/admin/tags'})">Značke</a></li>
          <li><a @click="router.push({ path: '/admin/categories'})">Kategorije</a></li>
          <li><a @click="router.push({ path: '/admin/templates'})">Predloge slik kategorij</a></li>
          <li><a @click="router.push({ path: '/admin/users'})">Uporabniki</a></li>
          <li><a @click="router.push({ path: '/profile'})">Profil</a></li>
          <li><a @click="logout">Odjava</a></li>
        </ul>
      </div>
    </div>
  </div>

</template>

<style scoped>

</style>