<template>
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-4">
        <div class="max-w-7xl mx-auto px-4">
            <!-- Header -->
            <div class="mb-6">
                <div class="flex items-center justify-between flex-wrap gap-4">
                    <UButton 
                        icon="i-lucide-arrow-left" 
                        color="neutral" 
                        variant="subtle"
                        @click="navigateTo('/davomat')"
                    >
                        Orqaga
                    </UButton>
                    <div v-if="formatDateRange()" class="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                        <UIcon name="i-heroicons-calendar" class="w-5 h-5 text-gray-500 dark:text-gray-400" />
                        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {{ formatDateRange() }}
                        </span>
                    </div>
                </div>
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
            </div>

            <!-- Empty State -->
            <div v-else-if="!historyData.students || historyData.students.length === 0" class="text-center py-20">
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                    <UIcon name="i-heroicons-users" class="w-8 h-8 text-gray-400 dark:text-gray-500" />
                </div>
                <p class="text-gray-500 dark:text-gray-400 text-base sm:text-lg">Ma'lumot topilmadi</p>
            </div>

            <!-- Attendance Table -->
            <div v-else class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                <!-- Table Container with Horizontal Scroll -->
                <div class="overflow-x-auto">
                    <table class="w-full min-w-max">
                        <thead class="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
                            <tr>
                                <!-- Student Name Column (Sticky) -->
                                <th class="sticky left-0 z-10 bg-gray-50 dark:bg-gray-900/50 px-3 sm:px-4 py-3 text-left text-xs sm:text-sm font-semibold text-gray-900 dark:text-gray-100 border-r border-gray-200 dark:border-gray-700">
                                    O'quvchi
                                </th>
                                <!-- Date Columns -->
                                <th 
                                    v-for="day in historyData.days" 
                                    :key="day.id"
                                    class="px-3 sm:px-4 py-3 text-center text-xs sm:text-sm font-semibold text-gray-900 dark:text-gray-100 whitespace-nowrap"
                                    :class="{ 'bg-red-100 dark:bg-red-900/30': !day.isdone }"
                                >
                                    <div class="flex flex-col items-center">
                                        <span class="text-lg font-bold">{{ day.day }}</span>
                                        <div v-if="!day.isdone" class="w-2 h-2 bg-red-500 rounded-full mt-1"></div>
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                            <tr 
                                v-for="(student, index) in historyData.students" 
                                :key="student.stid"
                                class="hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors"
                            >
                                <!-- Student Name (Sticky) -->
                                <td class="sticky left-0 z-10 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/30 px-3 sm:px-4 py-3 border-r border-gray-200 dark:border-gray-700">
                                    <div class="flex items-center gap-2">
                                        <span class="text-xs sm:text-sm text-gray-500 dark:text-gray-400 flex-shrink-0">
                                            {{ index + 1 }}.
                                        </span>
                                        <span class="text-xs sm:text-sm font-medium text-gray-900 dark:text-gray-100 whitespace-nowrap">
                                            {{ student.ism }}
                                        </span>
                                    </div>
                                </td>
                                <!-- Attendance Status Cells -->
                                <td 
                                    v-for="day in historyData.days" 
                                    :key="day.id"
                                    class="px-3 sm:px-4 py-3 text-center"
                                    :class="{ 'bg-red-50 dark:bg-red-900/20': !day.isdone }"
                                >
                                    <div class="flex justify-center items-center">
                                        <template v-if="day.isdone">
                                            <UChip v-if="getAttendanceStatus(student, day.id) === 'absent' && getAttendanceNote(student, day.id)">
                                                <UButton
                                                    @click="openNoteModal(student, day.id)"
                                                    color="error" 
                                                    variant="ghost" 
                                                    size="sm"
                                                    icon="fa:remove" 
                                                />
                                            </UChip>
                                            <div v-else-if="getAttendanceStatus(student, day.id) === 'absent'">
                                                <UIcon name="fa:remove" class="text-red-500 text-xl" />
                                            </div>
                                            <div v-else-if="getAttendanceStatus(student, day.id)" class="p-1">
                                                <UIcon 
                                                    :name="getStatusIcon(getAttendanceStatus(student, day.id))"
                                                    :class="getStatusIconClass(getAttendanceStatus(student, day.id))" 
                                                />
                                            </div>
                                            <span v-else class="text-gray-400 dark:text-gray-600 text-xs">-</span>
                                        </template>
                                        <div v-else class="p-1"></div>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Legend -->
                <div class="border-t border-gray-200 dark:border-gray-700 px-4 py-3 bg-gray-50 dark:bg-gray-900/50">
                    <div class="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                        <div class="flex items-center gap-2">
                            <div class="w-6 h-6 rounded-lg bg-green-100 dark:bg-green-900/40 flex items-center justify-center">
                                <UIcon name="i-heroicons-check" class="w-4 h-4 text-green-600 dark:text-green-400" />
                            </div>
                            <span class="text-gray-700 dark:text-gray-300">Keldi</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <div class="w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center">
                                <UIcon name="i-heroicons-exclamation-triangle" class="w-4 h-4 text-amber-600 dark:text-amber-400" />
                            </div>
                            <span class="text-gray-700 dark:text-gray-300">Kech</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <div class="w-6 h-6 rounded-lg bg-red-100 dark:bg-red-900/40 flex items-center justify-center">
                                <UIcon name="i-heroicons-x-mark" class="w-4 h-4 text-red-600 dark:text-red-400" />
                            </div>
                            <span class="text-gray-700 dark:text-gray-300">Kelmadi</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Note Modal -->
    <UModal v-model:open="noteModal.open" :title="noteModal.title">
        <template #body>
            <div class="space-y-4">
                <div v-if="noteModal.existingNote" class="space-y-2">
                    <div class="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm sm:text-base">
                        {{ noteModal.existingNote }}
                    </div>
                </div>
                <div v-else class="text-center text-gray-500 dark:text-gray-400">
                    Eslatma yo'q
                </div>
            </div>
        </template>
    </UModal>
</template>

<script setup lang="ts">
import { DateFormatter, getLocalTimeZone } from '@internationalized/date'

interface AttendanceRecord {
    status: 'present' | 'absent' | 'late'
    note?: string
    dvid: number
}

interface DayRecord {
    id: number
    day: number
    date: string
    isdone: boolean
}

interface Student {
    stid: number
    ism: string
    attendance: AttendanceRecord[]
}

interface HistoryData {
    students: Student[]
    days: DayRecord[]
}

const selectedFanId = useState<any>('selectedFanId', () => null)
const selectedDateRange = useState<any>('selectedDateRange', () => null)

const historyData = ref<HistoryData>({ students: [], days: [] })
const isLoading = ref(true)
const error = ref<string | null>(null)

// Note modal state
const noteModal = ref({
    open: false,
    title: '',
    existingNote: ''
})

const df = new DateFormatter('en-US', {
  dateStyle: 'medium'
})

function formatDateRange() {
    if (!selectedDateRange.value) return ''
    const start = selectedDateRange.value.start
    const end = selectedDateRange.value.end
    if (start && end) {
        return `${df.format(start.toDate(getLocalTimeZone()))} - ${df.format(end.toDate(getLocalTimeZone()))}`
    }
    return ''
}

function getAttendanceForDay(student: Student, dayId: number): AttendanceRecord | null {
    return student.attendance?.find(a => a.dvid === dayId) || null
}

function getAttendanceStatus(student: Student, dayId: number): string | null {
    const record = getAttendanceForDay(student, dayId)
    return record?.status || null
}

function getAttendanceNote(student: Student, dayId: number): string | null {
    const record = getAttendanceForDay(student, dayId)
    return record?.note && record.note.trim() ? record.note : null
}

function getStatusIcon(status: string | null) {
    switch (status) {
        case 'present':
            return 'vaadin:check'
        case 'late':
            return 'ep:warning-filled'
        case 'absent':
            return 'fa:remove'
        default:
            return 'ep:question-filled'
    }
}

function getStatusClass(status: string | null) {
    switch (status) {
        case 'present':
            return 'bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400'
        case 'late':
            return 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400'
        case 'absent':
            return 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400'
        default:
            return 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
    }
}

function getStatusIconClass(status: string | null) {
    switch (status) {
        case 'present':
            return 'text-green-500 text-xl'
        case 'late':
            return 'text-yellow-500 text-xl'
        case 'absent':
            return 'text-red-500 text-xl'
        default:
            return 'text-gray-500 text-xl'
    }
}

// Note modal functions
function openNoteModal(student: Student, dayId: number) {
    const attendance = getAttendanceForDay(student, dayId)
    const day = historyData.value.days.find(d => d.id === dayId)
    
    noteModal.value = {
        open: true,
        title: `${student.ism} - ${day?.day}-kun`,
        existingNote: attendance?.note || ''
    }
}

async function getstudent() {
    try {
        isLoading.value = true
        error.value = null
        
        const payload = {
            jid: selectedFanId.value?.jid,
            fl: selectedFanId.value?.fl,
            start: selectedDateRange.value?.start,
            end: selectedDateRange.value?.end
        }
        
        const response = await api.post('/jadval/gethistory-student', payload)
        historyData.value = response.data || { students: [], days: [] }
        
        console.log('History data:', historyData.value)
    } catch (err) {
        error.value = 'Ma\'lumotlarni yuklashda xatolik'
        console.error(err)
    } finally {
        isLoading.value = false
    }
}

onMounted(() => {
    getstudent()
})
</script>
<style 
scoped>
/* Smooth scrolling for table */
.overflow-x-auto {
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: rgba(156, 163, 175, 0.5) transparent;
}

.overflow-x-auto::-webkit-scrollbar {
  height: 8px;
}

.overflow-x-auto::-webkit-scrollbar-track {
  background: transparent;
}

.overflow-x-auto::-webkit-scrollbar-thumb {
  background-color: rgba(156, 163, 175, 0.5);
  border-radius: 4px;
}

.overflow-x-auto::-webkit-scrollbar-thumb:hover {
  background-color: rgba(156, 163, 175, 0.7);
}

/* Ensure sticky column works properly */
table {
  border-collapse: separate;
  border-spacing: 0;
}

/* Add shadow to sticky column for better visibility */
.sticky.left-0::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 1px;
  box-shadow: 2px 0 4px rgba(0, 0, 0, 0.1);
  pointer-events: none;
}

@media (prefers-color-scheme: dark) {
  .sticky.left-0::after {
    box-shadow: 2px 0 4px rgba(0, 0, 0, 0.3);
  }
}
</style>
