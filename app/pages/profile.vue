<template>
    <div class="max-w-2xl mx-auto p-6">
        <div class="flex justify-between items-center mb-8">
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg">
                    <UIcon name="i-heroicons-user-circle" class="text-2xl text-white" />
                </div>
                <h1 class="text-3xl font-bold">Profil</h1>
            </div>
            <div>
                <UDropdownMenu :items="actions">
                    <UButton icon="i-lucide-menu" color="neutral" variant="outline" />
                </UDropdownMenu>
            </div>
        </div>
        
        <div v-if="loading" class="flex justify-center py-12">
            <UIcon name="i-heroicons-arrow-path" class="animate-spin text-4xl text-primary-500" />
        </div>

        <div v-else-if="profile" class="space-y-3">
            <!-- Name -->
            <div class="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-800 rounded-xl p-5 shadow-md border border-blue-100 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center shadow-sm">
                        <UIcon name="i-heroicons-user" class="text-xl text-white" />
                    </div>
                    <div class="flex-1">
                        <label class="text-xs font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wide">Ism</label>
                        <p class="text-lg font-bold text-gray-800 dark:text-white">{{ profile.ism }}</p>
                    </div>
                </div>
            </div>

            <!-- Phone -->
            <div class="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-800 rounded-xl p-5 shadow-md border border-green-100 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center shadow-sm">
                        <UIcon name="i-heroicons-phone" class="text-xl text-white" />
                    </div>
                    <div class="flex-1">
                        <label class="text-xs font-medium text-green-600 dark:text-green-400 uppercase tracking-wide">Telefon</label>
                        <p class="text-lg font-bold text-gray-800 dark:text-white">+998 {{ profile.tel }}</p>
                    </div>
                </div>
            </div>

            <!-- Subjects -->
            <div class="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-800 rounded-xl p-5 shadow-md border border-purple-100 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center shadow-sm flex-shrink-0">
                        <UIcon name="i-heroicons-academic-cap" class="text-xl text-white" />
                    </div>
                    <div class="flex-1">
                        <label class="text-xs font-medium text-purple-600 dark:text-purple-400 uppercase tracking-wide">Fanlar</label>
                        <div class="flex flex-wrap gap-2 mt-2">
                            <span 
                                v-for="(subject, index) in profile.fan" 
                                :key="index"
                                class="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-sm font-semibold shadow-sm"
                            >
                                {{ subject }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Branches -->
            <div class="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-gray-800 dark:to-gray-800 rounded-xl p-5 shadow-md border border-amber-100 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center shadow-sm flex-shrink-0">
                        <UIcon name="i-heroicons-building-office-2" class="text-xl text-white" />
                    </div>
                    <div class="flex-1">
                        <label class="text-xs font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wide">Filiallar</label>
                        <div class="flex flex-wrap gap-2 mt-2">
                            <span 
                                v-for="branch in profile.fl" 
                                :key="branch.id"
                                class="px-3 py-1.5 bg-amber-600 text-white rounded-lg text-sm font-semibold shadow-sm"
                            >
                                {{ branch.nom }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Share/Ulush -->
            <div class="bg-gradient-to-r from-cyan-50 to-sky-50 dark:from-gray-800 dark:to-gray-800 rounded-xl p-5 shadow-md border border-cyan-100 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-lg bg-cyan-500 flex items-center justify-center shadow-sm">
                        <UIcon name="i-heroicons-chart-pie" class="text-xl text-white" />
                    </div>
                    <div class="flex-1">
                        <label class="text-xs font-medium text-cyan-600 dark:text-cyan-400 uppercase tracking-wide">Ulush</label>
                        <p class="text-lg font-bold text-gray-800 dark:text-white">{{ profile.ulush }}%</p>
                    </div>
                </div>
            </div>

            <!-- Birth Date -->
            <div v-if="profile.birth" class="bg-gradient-to-r from-rose-50 to-pink-50 dark:from-gray-800 dark:to-gray-800 rounded-xl p-5 shadow-md border border-rose-100 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-lg bg-rose-500 flex items-center justify-center shadow-sm">
                        <UIcon name="i-heroicons-cake" class="text-xl text-white" />
                    </div>
                    <div class="flex-1">
                        <label class="text-xs font-medium text-rose-600 dark:text-rose-400 uppercase tracking-wide">Tug'ilgan sana</label>
                        <p class="text-lg font-bold text-gray-800 dark:text-white">{{ profile.birth }}</p>
                    </div>
                </div>
            </div>

            <!-- Address -->
            <div v-if="profile.manzil" class="bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-gray-800 dark:to-gray-800 rounded-xl p-5 shadow-md border border-teal-100 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-lg bg-teal-500 flex items-center justify-center shadow-sm">
                        <UIcon name="i-heroicons-map-pin" class="text-xl text-white" />
                    </div>
                    <div class="flex-1">
                        <label class="text-xs font-medium text-teal-600 dark:text-teal-400 uppercase tracking-wide">Manzil</label>
                        <p class="text-lg font-bold text-gray-800 dark:text-white">{{ profile.manzil }}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'
interface Branch {
    id: number;
    nom: string;
}

interface Profile {
    id: number;
    ism: string;
    fan: string[];
    tel: string;
    fl: Branch[];
    doimiy: boolean;
    doimnarx: number | null;
    ulush: number;
    rating: number;
    birth: string;
    manzil: string | null;
}

const { openModal } = useModal();

const actions = ref<DropdownMenuItem[]>([
  {
    label: 'Parolni o`zgartirish',
    icon: 'mdi:password-check',
    color: 'warning',
    onSelect: () => {
      openModal();
    }   
  },
  {
    label: 'Chiqish',
    icon: 'ri:logout-circle-r-line',
    color: 'error',
    onSelect: async () => {
        await api.post('/profile/logout')
        navigateTo('/login')
    }
  }
])

const profile = ref<Profile | null>(null);
const loading = ref(true);

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('uz-UZ', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
};

onMounted(async () => {
    try {
        const response = await api.get('/profile');
        profile.value = response.data;
    } catch (error) {
        console.error('Failed to load profile:', error);
    } finally {
        loading.value = false;
    }
});
</script>