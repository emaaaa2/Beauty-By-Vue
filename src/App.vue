<template>
  <nav-bar v-if="!$route.meta.hideNavBar" />
  <router-view />
</template>

<script>
import NavBar from './components/NavBar.vue';

export default {
  components: { NavBar },
  name: "App",
}
</script>

<style scoped>
</style>
