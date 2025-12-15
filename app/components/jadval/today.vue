<script setup lang="ts">
const router = useRouter();

interface Schedule {
    id: number;
    fanid: number;
    gnom: string;
    xona: string;
    vaqt: string;
    present: number;
    jami: number;
    isdone: boolean;
    fl: number;
    status: string;
    color: string;
    statusText: string;
}

const schedules = ref<Schedule[]>([]);
const loading = ref(true);

onMounted(async () => {
    await api.get('/jadval')
    .then((res) => {
        schedules.value = res.data.data;
        loading.value = false;
    })
    .catch((err) => {
        console.log(err);
        loading.value = false;
    });
});

const selectSchedule = (id: number, isdone: boolean, fanid: number, fl: number) => {
    localStorage.setItem('selectedDv', JSON.stringify({ dvid: id, isdone: isdone, fanid: fanid, fl: fl }));
    router.push('/jadval/attendance');
};

const getColorClasses = (color: string) => {
    const colorMap: Record<string, { bg: string, border: string, text: string, badge: string }> = {
        'red': { 
            bg: 'bg-red-50 dark:bg-red-950/30', 
            border: 'border-red-200 dark:border-red-800',
            text: 'text-red-700 dark:text-red-400',
            badge: 'red'
        },
        'green': { 
            bg: 'bg-green-50 dark:bg-green-950/30', 
            border: 'border-green-200 dark:border-green-800',
            text: 'text-green-700 dark:text-green-400',
            badge: 'green'
        },
        'yellow': { 
            bg: 'bg-yellow-50 dark:bg-yellow-950/30', 
            border: 'border-yellow-200 dark:border-yellow-800',
            text: 'text-yellow-700 dark:text-yellow-400',
            badge: 'yellow'
        },
        'blue': { 
            bg: 'bg-blue-50 dark:bg-blue-950/30', 
            border: 'border-blue-200 dark:border-blue-800',
            text: 'text-blue-700 dark:text-blue-400',
            badge: 'blue'
        },
        'orange': { 
            bg: 'bg-orange-50 dark:bg-orange-950/30', 
            border: 'border-orange-200 dark:border-orange-800',
            text: 'text-orange-700 dark:text-orange-400',
            badge: 'orange'
        }
    };
    return colorMap[color] || { 
        bg: 'bg-gray-50 dark:bg-gray-950/30', 
        border: 'border-gray-200 dark:border-gray-800',
        text: 'text-gray-700 dark:text-gray-400',
        badge: 'gray'
    };
};
</script>

<template>
    <div v-if="loading" class="flex justify-center items-center py-12">
        <UIcon name="i-heroicons-arrow-path" class="w-8 h-8 animate-spin" />
    </div>

    <div v-else-if="schedules.length === 0" class="text-center py-12">
        <UIcon name="i-heroicons-calendar-days" class="w-16 h-16 mx-auto text-gray-400 mb-4" />
        <p class="text-gray-600 dark:text-gray-400">Jadval topilmadi</p>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <div 
            v-for="schedule in schedules" 
            :key="schedule.id"
            :class="[
                'relative overflow-hidden rounded-xl border transition-all duration-300 cursor-pointer',
                'hover:scale-[1.02] hover:shadow-xl',
                getColorClasses(schedule.color).bg,
                getColorClasses(schedule.color).border
            ]"
            @click="selectSchedule(schedule.id, schedule.isdone, schedule.fanid, schedule.fl)"
        >
            <!-- Clock icon in top right corner -->
            <div class="absolute top-4 right-4 ">
                <div class="p-2 bg-white dark:bg-gray-800 rounded-lg">
                    <UIcon name="i-heroicons-clock" class="w-6 h-6 text-gray-400 dark:text-gray-600" />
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
                            {{ schedule.gnom }}
                        </h3>
                    </div>
                </div>

                <!-- Info Cards -->
                <div class="space-y-2">
                    <div class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                        <UIcon name="i-heroicons-map-pin-solid" class="w-4 h-4 flex-shrink-0" />
                        <span class="truncate">{{ schedule.xona }}</span>
                    </div>
                    <div class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                        <UIcon name="i-heroicons-clock-solid" class="w-4 h-4 flex-shrink-0" />
                        <span class="truncate">{{ schedule.vaqt }}</span>
                    </div>
                </div>

                <!-- Attendance Stats -->
                <div class="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-gray-800">
                    <div class="flex items-center gap-4">
                        <div class="text-center">
                            <div class="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                {{ schedule.present }}
                            </div>
                            <div class="text-xs text-gray-600 dark:text-gray-400">Keldi</div>
                        </div>
                        <div class="w-px h-10 bg-gray-300 dark:bg-gray-700" />
                        <div class="text-center">
                            <div class="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                {{ schedule.jami }}
                            </div>
                            <div class="text-xs text-gray-600 dark:text-gray-400">Jami</div>
                        </div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            {{ Math.round((schedule.present / schedule.jami) * 100) }}%
                        </div>
                        <div class="text-xs text-gray-600 dark:text-gray-400">Foiz</div>
                    </div>
                </div>

                <!-- Status Message -->
                <div 
                    v-if="schedule.statusText" 
                    class="flex items-start gap-2 p-3 rounded-lg text-xs font-medium bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                >
                    <UIcon name="i-heroicons-information-circle-solid" class="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span class="flex-1">{{ schedule.statusText }}</span>
                </div>
            </div>
        </div>
    </div>
</template>