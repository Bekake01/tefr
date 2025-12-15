<template>
    <div class="relative min-h-screen h-screen w-screen overflow-hidden flex items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <!-- Background Image -->
        <div class="fixed inset-0 z-0">
            <img 
                src="~/assets/back.jpeg" 
                alt="Background" 
                class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-black/40"></div>
        </div>

        <!-- Login Form Card -->
        <div class="relative z-10 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md p-6 sm:p-8 md:p-10 lg:p-12 rounded-2xl shadow-2xl w-full max-w-[90%] sm:max-w-md md:max-w-lg">
            <!-- Logo and Header -->
            <div class="text-center mb-6 sm:mb-8 md:mb-10">
                <img 
                    src="~/assets/logo.png" 
                    alt="Logo" 
                    class="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto drop-shadow-lg" 
                />
                <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold mt-4 sm:mt-5 md:mt-6 text-gray-900 dark:text-white">
                    Tizimga kirish
                </h1>
                <p class="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-2 sm:mt-3">
                    O'qituvchilar uchun platforma
                </p>
            </div>

            <!-- Form -->
            <UForm :schema="loginSchema" :state="formData" @submit="handleSubmit" autocomplete="on" class="space-y-5 sm:space-y-6">
                <UFormField name="username" label="Foydalanuvchi nomi">
                    <UInput
                        v-model="formData.username"
                        placeholder="Foydalanuvchi nomi"
                        size="lg"
                        :disabled="loading"
                        icon="i-heroicons-user"
                        class="text-base sm:text-lg w-full"
                        autocomplete="username"
                        name="username"
                    />
                </UFormField>

                <UFormField name="password" label="Parol">
                    <UInput
                        v-model="formData.password"
                        placeholder="Parol"
                        type="password"
                        size="lg"
                        :disabled="loading"
                        icon="i-heroicons-lock-closed"
                        class="text-base sm:text-lg w-full"
                        autocomplete="current-password"
                        name="password"
                    />
                </UFormField>

                <UButton 
                    type="submit" 
                    size="lg"
                    block
                    class="text-base sm:text-lg py-3"
                    >
                    {{ loading ? 'Yuklanmoqda...' : 'Kirish' }}
                </UButton>

                <UAlert
                    v-if="errorMessage"
                    color="error"
                    variant="soft"
                    :title="errorMessage"
                    icon="i-heroicons-exclamation-triangle"
                    class="mt-4"
                />
            </UForm>
        </div>
    </div>
</template>

<script setup lang="ts">
import { z } from 'zod'
import axios from 'axios'

definePageMeta({
  layout: 'login'
})

const loginSchema = z.object({
  username: z.string().min(3, 'Foydalanuvchi nomi kamida 3 ta belgidan iborat bo\'lishi kerak'),
  password: z.string().min(6, 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak')
})

const logapi = axios.create({
  // baseURL: 'http://localhost:4000',
  baseURL: 'https://tapi.qurbonovschool.uz',
  withCredentials: true,
})

const formData = ref({
  username: '',
  password: ''
})

const errors = ref<{ username?: string; password?: string }>({})
const errorMessage = ref('')
const loading = ref(false)

async function handleSubmit() {
  errors.value = {}
  errorMessage.value = ''

  try {
    const validatedData = loginSchema.parse(formData.value)
    loading.value = true

    const { data: { message } } = await logapi.post('/login', validatedData)
    if(message === 'success' || message === 'change') {
      navigateTo('/jadval')
    }
    // else if(message === 'change') {
    //   navigateTo('/change')
    // }
    else{
      errorMessage.value = message
    }
    // Handle successful login
    // console.log('Login successful:', response.data)
    // await navigateTo('/davomat')
    
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      error.issues.forEach((err) => {
        const field = err.path[0] as 'username' | 'password'
        errors.value[field] = err.message
      })
    } else if (axios.isAxiosError(error)) {
      errorMessage.value = error.response?.data?.message || 'Kirish xatosi. Iltimos, qaytadan urinib ko\'ring.'
    } else {
      errorMessage.value = 'Kutilmagan xato yuz berdi.'
    }
  } finally {
    loading.value = false
  }
}
</script>