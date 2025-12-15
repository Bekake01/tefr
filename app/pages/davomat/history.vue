<script setup lang="ts">
const router = useRouter()

interface Student {
    ism: string
    stid: number
    status: 'present' | 'absent' | 'late'
    note?: string
}

const students = ref<Student[]>([])
const isLoading = ref(true)
const error = ref<string | null>(null)
const selectedDv = ref<{ dvid: number; fl: number } | null>(null)

const getStatusIcon = (status: string) => {
    switch (status) {
        case 'present':
            return 'i-heroicons-check'
        case 'late':
            return 'i-heroicons-exclamation-triangle'
        case 'absent':
            return 'i-heroicons-x-mark'
        default:
            return 'i-heroicons-question-mark-circle'
    }
}

const getSummary = () => {
    return {
        present: students.value.filter(s => s.status === 'present').length,
        late: students.value.filter(s => s.status === 'late').length,
        absent: students.value.filter(s => s.status === 'absent').length
    }
}

onMounted(async () => {
    const stored = localStorage.getItem('selectedDv')
    if (!stored) {
        router.push('/davomat')
        return
    }

    selectedDv.value = JSON.parse(stored)
    
    try {
        isLoading.value = true
        error.value = null
        const res = await api.post('/davomat/students', { 
            id: selectedDv.value!.dvid, 
            fl: selectedDv.value!.fl 
        })
        students.value = res.data || []
    } catch (err) {
        error.value = 'Talabalarni yuklashda xatolik'
        console.error(err)
    } finally {
        isLoading.value = false
    }
})
</script>

<template>
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-4 sm:py-6">
        <div class="max-w-4xl mx-auto px-4">
            <!-- Header -->
            <div class="mb-6">
                <button 
                    @click="router.push('/davomat')"
                    class="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-4 transition-colors"
                >
                    <UIcon name="i-heroicons-arrow-left" class="w-5 h-5" />
                    <span class="text-sm sm:text-base">Orqaga</span>
                </button>
                <h1 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">Davomat tarixi</h1>
            </div>

            <!-- Loading State -->
            <div v-if="isLoading" class="flex justify-center items-center py-20">
                <UIcon name="i-heroicons-arrow-path" class="w-8 h-8 animate-spin text-blue-500 dark:text-blue-400" />
            </div>

            <!-- Error State -->
            <div v-else-if="error" class="text-center py-20">
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 mb-4">
                    <UIcon name="i-heroicons-exclamation-circle" class="w-8 h-8 text-red-600 dark:text-red-400" />
                </div>
                <p class="text-red-600 dark:text-red-400 mb-4 text-sm sm:text-base">{{ error }}</p>
                <UButton @click="router.push('/davomat')" color="primary">
                    Orqaga qaytish
                </UButton>
            </div>

            <!-- Empty State -->
            <div v-else-if="students.length === 0" class="text-center py-20">
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                    <UIcon name="i-heroicons-users" class="w-8 h-8 text-gray-400 dark:text-gray-500" />
                </div>
                <p class="text-gray-500 dark:text-gray-400 text-base sm:text-lg">Talabalar topilmadi</p>
            </div>

            <!-- Content -->
            <div v-else class="space-y-4 sm:space-y-6">
                <!-- Summary Cards -->
                <div class="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-blue-100 dark:border-blue-900/50">
                    <div class="grid grid-cols-3 gap-3 sm:gap-6">
                        <!-- Present -->
                        <div class="text-center">
                            <div class="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-green-50 dark:bg-green-900/30 mb-2">
                                <span class="text-lg sm:text-2xl font-bold text-green-700 dark:text-green-400">
                                    {{ getSummary().present }}
                                </span>
                            </div>
                            <p class="text-xs sm:text-sm font-medium text-green-700 dark:text-green-400">Keldi</p>
                        </div>

                        <!-- Late -->
                        <div class="text-center">
                            <div class="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-amber-50 dark:bg-amber-900/30 mb-2">
                                <span class="text-lg sm:text-2xl font-bold text-amber-700 dark:text-amber-400">
                                    {{ getSummary().late }}
                                </span>
                            </div>
                            <p class="text-xs sm:text-sm font-medium text-amber-700 dark:text-amber-400">Kech</p>
                        </div>

                        <!-- Absent -->
                        <div class="text-center">
                            <div class="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-red-50 dark:bg-red-900/30 mb-2">
                                <span class="text-lg sm:text-2xl font-bold text-red-700 dark:text-red-400">
                                    {{ getSummary().absent }}
                                </span>
                            </div>
                            <p class="text-xs sm:text-sm font-medium text-red-700 dark:text-red-400">Kelmadi</p>
                        </div>
                    </div>
                </div>

                <!-- Students List -->
                <div class="space-y-2 sm:space-y-3">
                    <div 
                        v-for="(student, index) in students" 
                        :key="student.stid"
                        class="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-sm overflow-hidden"
                        :class="{
                            'border-2 border-green-100 dark:border-green-900/50': student.status === 'present',
                            'border-2 border-red-100 dark:border-red-900/50': student.status === 'absent',
                            'border-2 border-amber-100 dark:border-amber-900/50': student.status === 'late'
                        }"
                    >
                        <!-- Student Card -->
                        <div class="p-3 sm:p-4">
                            <div class="flex items-center gap-3 sm:gap-4">
                                <!-- Serial Number -->
                                <div class="flex-shrink-0 w-6 sm:w-8 text-gray-600 dark:text-gray-400 font-medium text-sm sm:text-base">
                                    {{ index + 1 }}
                                </div>

                                <!-- Student Name -->
                                <div class="flex-1 min-w-0">
                                    <p class="text-gray-900 dark:text-gray-100 font-medium text-sm sm:text-base truncate sm:whitespace-normal">
                                        {{ student.ism }}
                                    </p>
                                </div>

                                <!-- Status Icon -->
                                <div class="flex-shrink-0">
                                    <div 
                                        class="p-2 sm:p-2.5 rounded-lg sm:rounded-xl"
                                        :class="{
                                            'bg-green-100 dark:bg-green-900/40': student.status === 'present',
                                            'bg-amber-100 dark:bg-amber-900/40': student.status === 'late',
                                            'bg-red-100 dark:bg-red-900/40': student.status === 'absent',
                                            'bg-gray-100 dark:bg-gray-700': !['present', 'late', 'absent'].includes(student.status)
                                        }"
                                    >
                                        <UIcon 
                                            :name="getStatusIcon(student.status)" 
                                            class="w-4 h-4 sm:w-5 sm:h-5"
                                            :class="{
                                                'text-green-600 dark:text-green-400': student.status === 'present',
                                                'text-amber-600 dark:text-amber-400': student.status === 'late',
                                                'text-red-600 dark:text-red-400': student.status === 'absent',
                                                'text-gray-600 dark:text-gray-400': !['present', 'late', 'absent'].includes(student.status)
                                            }"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Note Section -->
                        <div 
                            v-if="student.note && student.note.trim()"
                            class="px-3 pb-3 sm:px-4 sm:pb-4"
                        >
                            <div class="bg-gray-50 dark:bg-gray-900/50 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-200 dark:border-gray-700">
                                <div class="flex gap-2">
                                    <span class="text-xs sm:text-sm font-bold text-gray-800 dark:text-gray-200 flex-shrink-0">
                                        ESLATMA:
                                    </span>
                                    <p class="text-xs sm:text-sm text-gray-700 dark:text-gray-300 font-medium">
                                        {{ student.note }}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>