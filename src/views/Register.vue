<template>
  <div class="container mt-5">
    <h2>Register</h2>
    <form @submit.prevent="handleRegister">
      <div class="mb-3">
        <label for="name" class="form-label">Full Name</label>
        <input type="text" class="form-control" id="name" v-model="name" required />
      </div>

      <div class="mb-3">
        <label for="email" class="form-label">Email address</label>
        <input type="email" class="form-control" id="email" v-model="email" required />
      </div>

      <div class="mb-3">
        <label for="password" class="form-label">Password</label>
        <input :type="showPassword ? 'text' : 'password'" class="form-control" id="password" v-model="password"
          required />
      </div>

      <div class="mb-3">
        <label for="confirmPassword" class="form-label">Confirm Password</label>
        <input :type="showPassword ? 'text' : 'password'" class="form-control" id="confirmPassword"
          v-model="confirmPassword" required />
      </div>

      <div class="mb-3 form-check">
        <input type="checkbox" class="form-check-input" id="showPassword" v-model="showPassword" />
        <label class="form-check-label" for="showPassword">Show Password</label>
      </div>

      <button type="submit" class="btn btn-primary mt-2">Register</button>
    </form>

    <div v-if="errorMessage" class="alert alert-danger mt-3">{{ errorMessage }}</div>
    <div v-if="successMessage" class="alert alert-success mt-3">{{ successMessage }}</div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import axios from 'axios'  // importamos axios

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)

const errorMessage = ref('')
const successMessage = ref('')

const handleRegister = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (password.value !== confirmPassword.value) {
    errorMessage.value = "Passwords do not match!"
    return
  }

  try {
    const response = await axios.post('http://localhost:5000/api/auth/register', {
      name: name.value,
      email: email.value,
      password: password.value
    })
    successMessage.value = 'Registration successful!'
    // Opcional: limpiar campos
    name.value = ''
    email.value = ''
    password.value = ''
    confirmPassword.value = ''
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Registration failed'
    console.error(error)
  }
  router.push('/login')
}
import { useRouter } from 'vue-router'
const router = useRouter()

</script>

<style scoped>
.container {
  max-width: 500px;
}
</style>
