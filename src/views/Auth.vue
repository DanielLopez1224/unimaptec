<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'

const isLoggedIn = ref(!!localStorage.getItem('token'))
const router = useRouter()

function logout() {
  localStorage.removeItem('token')
  isLoggedIn.value = false
  router.push('/login')
}
</script>

<template>
  <header class="top-bar">
    <img alt="Vue logo" class="logo" src="../../public/LOGO.jpg" width="50" height="50" />

    <nav>
      <RouterLink to="/home">Home</RouterLink>

      <template v-if="!isLoggedIn">
        <RouterLink to="/login">Login</RouterLink>
        <RouterLink to="/register">Register</RouterLink>
      </template>

      <template v-else>
        <a @click.prevent="logout" class="nav-link">Logout</a>
      </template>
    </nav>
  </header>

  <main class="main-content">
    <RouterView />
  </main>
</template>

<style scoped>
/* tu estilo existente */
.top-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 60px;
  background-color: #42b983;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  z-index: 1000;
}
.logo {
  display: block;
}
nav {
  display: flex;
  gap: 1rem;
}
nav a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background 0.2s;
}
nav a:hover {
  background-color: rgba(255,255,255,0.2);
}
.main-content {
  margin-top: 60px;
}
</style>
