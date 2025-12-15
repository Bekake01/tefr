<script setup lang="ts">
const viewMode = ref<'today' | 'schedule'>('today');

const toggleView = () => {
    viewMode.value = viewMode.value === 'today' ? 'schedule' : 'today';
};
</script>

<template>
    <div class="p-4 md:p-6">
        <div class="mb-6 flex items-start justify-between gap-4">
            <div>
                <h1 class="text-2xl md:text-3xl font-bold">Jadval</h1>
                <p class="text-gray-600 dark:text-gray-400 mt-1">Dars jadvali va davomat</p>
            </div>
            <button
                @click="toggleView"
                class="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                :title="viewMode === 'today' ? 'Haftalik jadvalga o\'tish' : 'Bugungi darslar'"
            >
                <UIcon 
                    :name="viewMode === 'today' ? 'i-heroicons-calendar-days' : 'i-heroicons-clock'" 
                    class="w-5 h-5 text-gray-700 dark:text-gray-300" 
                />
            </button>
        </div>

        <JadvalToday v-if="viewMode === 'today'" />
        <JadvalSchedule v-else />
    </div>
</template>
