<template>
    <div class="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <UButton icon="i-heroicons-arrow-left" variant="link" color="neutral" class="mb-3 text-black" @click="router.push('/groups')">Orqaga</UButton>
        
        <UTable 
            v-if="students.length > 0"
            :data="students"
            :columns="columns"
            :ui="{
                tbody: '[&>tr]:border-b [&>tr]:border-gray-200 dark:[&>tr]:border-gray-700 [&>tr:last-child]:border-b-0',
                tr: 'hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors',
                th: 'text-left px-3 sm:px-4 py-3 font-semibold text-sm',
                td: 'px-3 sm:px-4 py-3 sm:py-4'
            }"
        >
            <template #index-cell="{ row }">
                <span class="text-gray-500 dark:text-gray-400 font-medium text-sm">
                    {{ students.indexOf(row.original) + 1 }}
                </span>
            </template>
            
            <template #ism-cell="{ row }">
                <span class="font-medium text-gray-900 dark:text-gray-100">
                    {{ row.original.ism }}
                </span>
            </template>
            
            <template #status-cell="{ row }">
                <span 
                    class="inline-block px-2.5 py-1 rounded-full text-xs sm:text-sm font-medium capitalize"
                    :class="{
                        'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400': row.original.status === 'active',
                        'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400': row.original.status === 'new',
                        'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400': row.original.status === 'freeze'
                    }"
                >
                    {{ givestatus(row.original.status) }}
                </span>
            </template>
        </UTable>
        
        <div v-else class="text-center py-12 text-gray-500 dark:text-gray-400">
            <p>No students found</p>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'

interface Student {
    ism: string
    id: number
    status: 'active' | 'new' | 'freeze'
}

const router = useRouter()
const mydata = ref<any>({})
const students = ref<Student[]>([])

const columns: TableColumn<Student>[] = [
    { 
        accessorKey: 'index', 
        header: '#',
        id: 'index'
    },
    { 
        accessorKey: 'ism', 
        header: 'Talaba ismi',
        id: 'ism'
    },
    { 
        accessorKey: 'status', 
        header: 'Holati',
        id: 'status'
    }
]

function givestatus(status:string){
    if(status === 'active'){
        return 'Active'
    }
    else if(status === 'new'){
        return 'Yangi'
    }
    else{
        return 'Muzlatilgan'
    }
}

onMounted(() => {
    mydata.value = JSON.parse(localStorage.getItem('selectedGroup') || '{}')
    if(mydata.value.fanid && mydata.value.fl){
        api.post('/group/getstudent', {
            fanid: mydata.value.fanid,
            fl: mydata.value.fl
        })
        .then(res => {
            students.value = res.data
        })
        .catch(err => {
            console.log(err.message);  
        })
    }
    else{
        router.push('/groups')
    }
})
</script>