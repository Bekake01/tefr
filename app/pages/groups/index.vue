<template>
    <div class="w-full min-h-screen px-4 py-6 sm:px-3 sm:py-4">
        <div class="max-w-4xl mx-auto">
            <!-- Header -->
            <div class="text-center mb-6 sm:mb-4">
                <h1 class="text-3xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100 mb-5">Guruhlar</h1>
            </div>

            <!-- Loading State -->
            <div v-if="loading" class="flex flex-col items-center justify-center py-12 gap-4 text-gray-500 dark:text-gray-400">
                <UIcon name="i-heroicons-arrow-path" class="w-12 h-12 animate-spin" />
                <p class="text-sm">Loading groups...</p>
            </div>

            <!-- Error State -->
            <div v-else-if="error" class="flex flex-col items-center justify-center py-12 gap-4 text-red-600 dark:text-red-400">
                <UIcon name="i-heroicons-exclamation-triangle" class="w-12 h-12" />
                <p class="text-sm text-center px-4">{{ error }}</p>
            </div>

            <!-- Empty State -->
            <div v-else-if="groups.length === 0" class="flex flex-col items-center justify-center py-12 gap-4 text-gray-500 dark:text-gray-400">
                <UIcon name="i-heroicons-user-group" class="w-12 h-12" />
                <p class="text-sm">No groups found</p>
            </div>

            <!-- Groups List -->
            <div v-else class="flex flex-col gap-10 sm:gap-4">
                <div 
                    v-for="(group, index) in groups" 
                    :key="group.fanid"
                    class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-md dark:hover:shadow-gray-900/50 transition-all duration-200 overflow-hidden"
                >
                    <!-- Card Header with Index and Button -->
                    <div class="flex items-center justify-between gap-3 px-4 py-3 bg-gradient-to-r from-blue-50 to-blue-100/50 dark:from-blue-900/30 dark:to-blue-800/20 border-b border-blue-100 dark:border-gray-700">
                        <div class="flex items-center gap-3">
                            <div class="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 text-white font-bold text-sm rounded-lg shadow-sm">
                                {{ index + 1 }}
                            </div>
                            <h3 class="text-lg sm:text-base font-semibold text-gray-800 dark:text-gray-100 truncate">{{ group.gnom }}</h3>
                        </div>
                        <button 
                            @click="viewGroup(group.fanid, group.fl)"
                            class="flex-shrink-0 flex items-center gap-1.5 px-4 py-2 sm:px-3 sm:py-1.5 bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                        >
                            <span class="sm:inline">Ko'rish</span>
                            <UIcon name="i-heroicons-arrow-right" class="w-4 h-4" />
                        </button>
                    </div>

                    <!-- Card Body with Stats -->
                    <div class="px-4 py-4 sm:py-3">
                        <div class="grid grid-cols-2 gap-4 sm:gap-3">
                            <!-- Group Name Info -->
                            <div class="flex items-start gap-3">
                                <div class="flex-shrink-0 w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center bg-blue-100 dark:bg-blue-900/40 rounded-lg">
                                    <UIcon name="i-heroicons-user-group" class="w-5 h-5 sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div class="flex flex-col gap-1 min-w-0">
                                    <span class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Group</span>
                                    <span class="text-base sm:text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">{{ group.gnom }}</span>
                                </div>
                            </div>

                            <!-- Student Count -->
                            <div class="flex items-start gap-3">
                                <div class="flex-shrink-0 w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center bg-green-100 dark:bg-green-900/40 rounded-lg">
                                    <UIcon name="i-heroicons-users" class="w-5 h-5 sm:w-4 sm:h-4 text-green-600 dark:text-green-400" />
                                </div>
                                <div class="flex flex-col gap-1">
                                    <span class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Students</span>
                                    <span class="text-base sm:text-sm font-semibold text-gray-800 dark:text-gray-100">{{ group.son }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const router = useRouter()
interface Group {
    fanid: number
    gnom: string
    son: number,
    fl: number
}

const groups = ref<Group[]>([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
    try {
        const res = await api.get('/group')
        groups.value = res.data
    } catch (err) {
        error.value = 'Failed to load groups. Please try again.'
        console.error(err)
    } finally {
        loading.value = false
    }
})

const viewGroup = (groupId: number, fl: number) => {
    localStorage.setItem('selectedGroup', JSON.stringify({ fanid: groupId, fl }))
    router.push('/groups/info')
}
</script>

