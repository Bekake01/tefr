<script setup lang="ts">
const router = useRouter()

interface Student {
    ism: string
    stid: number
    status: 'present' | 'absent' | 'late'
}

const students = ref<Student[]>([])
const isLoading = ref(true)
const isSaving = ref(false)
const error = ref<string | null>(null)
const mydata = ref<any>({})

const cycleStatus = (index: number) => {
    const student = students.value[index]
    if (!student) return
    
    const currentStatus = student.status
    switch (currentStatus) {
        case 'present':
            student.status = 'absent'
            break
        case 'absent':
            student.status = 'late'
            break
        case 'late':
            student.status = 'present'
            break
    }
}

const saveAttendance = async () => {
    try {
        isSaving.value = true
        await api.post('/jadval/save', {
            fl: mydata.value.fl,
            dvindex: mydata.value.dvid,
            isdone: mydata.value.isdone,
            students: students.value
        })
        
        // Show success message and navigate back
        router.push('/jadval')
    } catch (err) {
        error.value = 'Davomatni saqlashda xatolik'
    } finally {
        isSaving.value = false
    }
}

onMounted(async () => {
    mydata.value = JSON.parse(localStorage.getItem('selectedDv') || '{}')
    if(mydata.value.dvid && mydata.value.fl){
        try {
            isLoading.value = true
            error.value = null
            const res = await api.post('/jadval/getstudent', {
                fanid: mydata.value.fanid, 
                fl: mydata.value.fl, 
                dvindex: mydata.value.dvid, 
                isdone: mydata.value.isdone
            })
            students.value = res.data || []
        } catch (err) {
            error.value = 'Talabalarni yuklashda xatolik'
        } finally {
            isLoading.value = false
        }
    }
    else{
        router.push('/jadval')
    }
})
</script>

<template>
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-6">
        <div class="max-w-3xl mx-auto px-4">
            <!-- Header -->
            <div class="mb-6">
                <button 
                    @click="router.push('/jadval')"
                    class="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-4"
                >
                    <UIcon name="i-heroicons-arrow-left" class="w-5 h-5" />
                    <span>Orqaga</span>
                </button>
                <h1 class="text-2xl font-bold text-gray-900 dark:text-gray-100">Davomat</h1>
            </div>

            <!-- Loading State -->
            <div v-if="isLoading" class="flex justify-center items-center py-20">
                <UIcon name="i-heroicons-arrow-path" class="w-8 h-8 animate-spin text-blue-500" />
            </div>

            <!-- Error State -->
            <div v-else-if="error" class="text-center py-20">
                <p class="text-red-600 mb-4">{{ error }}</p>
                <UButton @click="router.push('/jadval')" color="primary">
                    Orqaga qaytish
                </UButton>
            </div>

            <!-- Empty State -->
            <div v-else-if="students.length === 0" class="text-center py-20">
                <p class="text-gray-500 dark:text-gray-400 text-lg">Talabalar topilmadi</p>
            </div>

            <!-- Students List -->
            <div v-else class="space-y-4">
                <div 
                    v-for="(student, index) in students" 
                    :key="student.stid"
                    @click="cycleStatus(index)"
                    class="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm cursor-pointer transition-all hover:shadow-md"
                    :class="{
                        'border-2 border-green-200 dark:border-green-700': student.status === 'present',
                        'border-2 border-red-200 dark:border-red-700': student.status === 'absent',
                        'border-2 border-amber-200 dark:border-amber-700': student.status === 'late'
                    }"
                >
                    <div class="flex items-center gap-4">
                        <!-- Serial Number -->
                        <div class="w-8 text-gray-600 dark:text-gray-400 font-medium">
                            {{ index + 1 }}
                        </div>

                        <!-- Student Name -->
                        <div class="flex-1 text-gray-900 dark:text-gray-100">
                            {{ student.ism }}
                        </div>

                        <!-- Status Icon -->
                        <div class="flex-shrink-0">
                            <div 
                                v-if="student.status === 'present'"
                                class="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg"
                            >
                                <UIcon name="i-heroicons-check" class="w-5 h-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div 
                                v-else-if="student.status === 'late'"
                                class="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg"
                            >
                                <UIcon name="i-heroicons-exclamation-triangle" class="w-5 h-5 text-amber-600 dark:text-amber-400" />
                            </div>
                            <div 
                                v-else
                                class="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg"
                            >
                                <UIcon name="i-heroicons-x-mark" class="w-5 h-5 text-red-600 dark:text-red-400" />
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Save Button -->
                <div class="sticky bottom-0 pt-6 pb-4 bg-gray-50 dark:bg-gray-900">
                    <UButton 
                        @click="saveAttendance"
                        :loading="isSaving"
                        :disabled="isSaving"
                        color="primary"
                        size="xl"
                        block
                    >
                        Davomatni saqlash
                    </UButton>
                </div>
            </div>
        </div>
    </div>
</template>
