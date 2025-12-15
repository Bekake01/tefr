<template>
    <div class="p-4 md:p-6">
        <div class="mb-6">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                <div>
                    <h1 class="text-2xl md:text-3xl font-bold">Davomat</h1>
                    <p class="text-gray-600 dark:text-gray-400 mt-1">Guruhlar davomati</p>
                </div>
                <div class="flex items-center gap-3">
                    <UPopover v-model:open="isCalendarOpen" class="w-full min-w-52">
                      <UButton color="neutral" variant="subtle" icon="i-lucide-calendar" class="bg-white dark:bg-gray-800">
                        <template v-if="modelValue.start">
                          <template v-if="modelValue.end">
                            {{ df.format(modelValue.start.toDate(getLocalTimeZone())) }} - {{ df.format(modelValue.end.toDate(getLocalTimeZone())) }}
                          </template>
                          <template v-else>
                            {{ df.format(modelValue.start.toDate(getLocalTimeZone())) }}
                          </template>
                        </template>
                        <template v-else>
                          Pick a date
                        </template>
                      </UButton>
                      <template #content>
                        <UCalendar v-model="modelValue" class="p-2" range @update:modelValue="fetchAttendances()" :year-controls="false" :max-value="maxdate"/>
                      </template>
                    </UPopover>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <UCard 
                v-for="item in historyData" 
                :key="item.fanid"
                class="cursor-pointer shadow-lg transition-shadow bg-blue-50 dark:bg-blue-800"
                @click="navigateToHist(item.jid, item.fl)"
            >
                <div class="space-y-2">
                    <div class="flex items-center justify-between">
                        <h3 class="text-lg font-semibold">{{ item.gnom }}</h3>
                        <UBadge color="primary" variant="subtle">{{ item.xona }}</UBadge>
                    </div>
                    <div class="text-sm text-gray-600 dark:text-gray-400">
                        <div class="flex items-center gap-2">
                            <UIcon name="i-lucide-book-open" class="w-4 h-4" />
                            <span>{{ item.fan }}</span>
                        </div>
                        <div class="flex items-center gap-2 mt-1">
                            <UIcon name="i-lucide-clock" class="w-4 h-4" />
                            <span>{{ item.vaqt }}</span>
                        </div>
                    </div>
                </div>
            </UCard>
        </div>

        <div v-if="historyData.length === 0" class="text-center py-12">
            <UIcon name="i-lucide-calendar-x" class="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p class="text-gray-600 dark:text-gray-400">Ma'lumot topilmadi</p>
        </div>
    </div>
</template>
<script setup>
import { CalendarDate, DateFormatter, getLocalTimeZone } from '@internationalized/date'

const date = new Date()
const isCalendarOpen = ref(false)
const modelValue = shallowRef({
  start: new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate()),
  end: new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate())
})
const maxdate = ref(new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate()))
const df = new DateFormatter('en-US', {
  dateStyle: 'medium'
})

const historyData = ref([])
const selectedFanId = useState('selectedFanId', () => 0)
const selectedDateRange = useState('selectedDateRange', () => null)

watch(modelValue, (newValue) => {
  if (newValue.start && newValue.end) {
    isCalendarOpen.value = false
  }
}, { deep: true })

async function fetchAttendances() {
    if(modelValue.value.start && modelValue.value.end){
        const response = await api.post('/jadval/gethistory', modelValue.value)
        historyData.value = response.data || []
    }
}

function navigateToHist(jid, fl) {
    selectedFanId.value = { jid, fl }
    selectedDateRange.value = modelValue.value
    navigateTo('/davomat/hist')
}

onMounted(async () => {
    await fetchAttendances()
})
</script>