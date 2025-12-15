<script setup lang="ts">
interface ScheduleItem {
  kun: number // 0-6 = Mon-Sun, 7 = toq kunlar (odd days), 8 = juft kunlar (even days)
  vaqt: string // time range like '08:30-11:30'
  gnom: string // group name
  son: number // number of students
  xona: string // room name
}

const schedule = ref<ScheduleItem[]>([])
const loading = ref(true)
const selectedDay = ref<number | null>(null)

// Day labels
const dayLabels: Record<number, string> = {
  0: 'Dushanba',
  1: 'Seshanba',
  2: 'Chorshanba',
  3: 'Payshanba',
  4: 'Juma',
  5: 'Shanba',
  6: 'Yakshanba',
  7: 'Toq kunlar',
  8: 'Juft kunlar'
}

// Get unique days from schedule
const availableDays = computed(() => {
  const days = [...new Set(schedule.value.map(item => item.kun))].sort((a, b) => a - b)
  return days
})

// Filter schedule by selected day
const filteredSchedule = computed(() => {
  if (selectedDay.value === null) return []
  return schedule.value
    .filter(item => item.kun === selectedDay.value)
    .sort((a, b) => a.vaqt.localeCompare(b.vaqt))
})

onMounted(async () => {
  try {
    const response = await api.get('/jadval/schedule')
    schedule.value = response.data || []
    
    // Auto-select first available day
    if (availableDays.value.length > 0) {
      selectedDay.value = availableDays.value[0] ?? null
    }
    
    loading.value = false
  } catch (error) {
    console.error('Failed to load schedule:', error)
    loading.value = false
  }
})
</script>

<template>
  <div class="max-w-lg mx-auto space-y-4">
    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center py-8">
      <UIcon name="i-heroicons-arrow-path" class="w-6 h-6 animate-spin" />
    </div>

    <template v-else>
      <!-- Day Selector -->
      <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <UButton
          v-for="day in availableDays"
          :key="day"
          :variant="selectedDay === day ? 'solid' : 'soft'"
          :color="selectedDay === day ? 'primary' : 'neutral'"
          size="sm"
          @click="selectedDay = day"
        >
          {{ dayLabels[day] }}
        </UButton>
      </div>

      <!-- Schedule List -->
      <div v-if="filteredSchedule.length > 0" class="space-y-3">
        <UCard
          v-for="(item, index) in filteredSchedule"
          :key="index"
        >
          <div class="flex items-start gap-3">
            <!-- Time Icon -->
            <div class="flex-shrink-0 mt-1">
              <UIcon name="i-heroicons-clock" class="w-5 h-5 text-primary" />
            </div>

            <!-- Content -->
            <div class="flex-1 min-w-0">
              <!-- Time -->
              <div class="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {{ item.vaqt }}
              </div>

              <!-- Group Name -->
              <div class="flex items-center gap-2 mt-1">
                <UIcon name="i-heroicons-user-group" class="w-4 h-4 text-gray-500 dark:text-gray-400" />
                <span class="text-base font-medium text-gray-800 dark:text-gray-200">
                  {{ item.gnom }}
                </span>
              </div>

              <!-- Students & Room -->
              <div class="flex items-center gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                <div class="flex items-center gap-1.5">
                  <UIcon name="i-heroicons-users" class="w-4 h-4" />
                  <span>{{ item.son }} o'quvchi</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <UIcon name="i-heroicons-building-office-2" class="w-4 h-4" />
                  <span>{{ item.xona }}</span>
                </div>
              </div>
            </div>
          </div>
        </UCard>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <UIcon name="i-heroicons-calendar-days" class="w-12 h-12 mx-auto text-gray-400 dark:text-gray-600 mb-3" />
        <p class="text-gray-600 dark:text-gray-400">
          Bu kun uchun darslar yo'q
        </p>
      </div>
    </template>
  </div>
</template>

<style scoped>
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
