<script setup lang="ts">
const router = useRouter();

interface Attendance {
    id: number;
    gnom: string;
    fl: number;
    isdone: boolean;
    present: number;
    abson: number;
}

const attendances = ref<Attendance[]>([]);
const loading = ref(true);
const selectedDate = ref('');

const fetchAttendances = async (date: string) => {
    loading.value = true;
    
    await api.post('/davomat', { date: date })
    .then((res) => {
        attendances.value = res.data;
        loading.value = false;
    })
    .catch((err) => {
        console.log(err);
        loading.value = false;
    });
};

onMounted(() => {
    const date = new Date();
    selectedDate.value = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
    fetchAttendances(selectedDate.value);
});


const selectAttendance = (attendance: Attendance) => {
    if (!attendance.isdone) return;
    
    localStorage.setItem('selectedDv', JSON.stringify({ 
        dvid: attendance.id, 
        fl: attendance.fl 
    }));
    router.push('/davomat/history');
};

const getTotal = (attendance: Attendance) => {
    return attendance.present + attendance.abson;
};

const getPercentage = (attendance: Attendance) => {
    const total = getTotal(attendance);
    return total > 0 ? Math.round((attendance.present / total) * 100) : 0;
};
</script>

<template>
    <div class="p-4 md:p-6">
        <div class="mb-6">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                <div>
                    <h1 class="text-2xl md:text-3xl font-bold">Davomat</h1>
                    <p class="text-gray-600 dark:text-gray-400 mt-1">Guruhlar davomati</p>
                </div>
                <div class="flex items-center gap-3">
                    <input 
                        type="date" 
                        v-model="selectedDate"
                        @change="fetchAttendances(selectedDate)"
                        class="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    />
                </div>
            </div>
        </div>

        <div v-if="loading" class="flex justify-center items-center py-12">
            <UIcon name="i-heroicons-arrow-path" class="w-8 h-8 animate-spin" />
        </div>

        <div v-else-if="attendances.length === 0" class="text-center py-12">
            <UIcon name="i-heroicons-clipboard-document-list" class="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p class="text-gray-600 dark:text-gray-400">Davomat topilmadi</p>
        </div>

        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <div 
                v-for="attendance in attendances" 
                :key="attendance.id"
                :class="[
                    'relative overflow-hidden rounded-xl border transition-all duration-300',
                    attendance.isdone 
                        ? 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800 cursor-pointer hover:scale-[1.02] hover:shadow-xl' 
                        : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800 cursor-not-allowed opacity-75'
                ]"
                @click="selectAttendance(attendance)"
            >
                <!-- Status icon in top right corner -->
                <div class="absolute top-4 right-4">
                    <div :class="[
                        'p-2 rounded-lg',
                        attendance.isdone ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'
                    ]">
                        <UIcon 
                            :name="attendance.isdone ? 'i-heroicons-check-circle' : 'i-heroicons-clock'" 
                            :class="[
                                'w-6 h-6',
                                attendance.isdone ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                            ]" 
                        />
                    </div>
                </div>
                
                <div class="relative p-5 space-y-4">
                    <!-- Header -->
                    <div class="flex items-start justify-between gap-3 pr-8">
                        <div class="flex items-center gap-3 flex-1 min-w-0">
                            <div class="flex items-center justify-center w-10 h-10 rounded-lg bg-white dark:bg-gray-800 shadow-sm">
                                <UIcon name="i-heroicons-user-group" class="w-6 h-6 text-gray-700 dark:text-gray-300" />
                            </div>
                            <h3 class="font-bold text-lg truncate text-gray-900 dark:text-gray-100">
                                {{ attendance.gnom }}
                            </h3>
                        </div>
                    </div>


                    <!-- Attendance Stats -->
                    <div class="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-gray-800">
                        <div class="flex items-center gap-4">
                            <div class="text-center">
                                <div class="text-2xl font-bold text-green-600 dark:text-green-400">
                                    {{ attendance.present }}
                                </div>
                                <div class="text-xs text-gray-600 dark:text-gray-400">Keldi</div>
                            </div>
                            <div class="w-px h-10 bg-gray-300 dark:bg-gray-700" />
                            <div class="text-center">
                                <div class="text-2xl font-bold text-red-600 dark:text-red-400">
                                    {{ attendance.abson }}
                                </div>
                                <div class="text-xs text-gray-600 dark:text-gray-400">Kelmadi</div>
                            </div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                {{ getPercentage(attendance) }}%
                            </div>
                            <div class="text-xs text-gray-600 dark:text-gray-400">Foiz</div>
                        </div>
                    </div>

                    <!-- Total Count -->
                    <div class="flex items-center justify-center gap-2 p-3 rounded-lg text-sm font-medium bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                        <UIcon name="i-heroicons-users-solid" class="w-4 h-4 flex-shrink-0" />
                        <span>Jami: {{ getTotal(attendance) }} ta o'quvchi</span>
                    </div>

                    <!-- Click hint for completed -->
                    <div 
                        v-if="attendance.isdone" 
                        class="flex items-center justify-center gap-2 p-2 rounded-lg text-sm font-medium bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300"
                    >
                        <UIcon name="i-heroicons-arrow-right-circle"  />
                        <span>Tarixni ko'rish uchun bosing</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>