<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()

const items = computed<NavigationMenuItem[]>(() => [{
  label: 'Dars jadvali',
  to: '/jadval',
  active: route.path.startsWith('/jadval')
}, {
  label: 'Guruhlar',
  to: '/groups',
  active: route.path.startsWith('/groups')
}, {
  label: 'Davomat tarixi',
  to: '/davomat',
  active: route.path.startsWith('/davomat')
}, 
{
  label: 'Profil',
  to: '/profile',
  active: route.path.startsWith('/profile')
}
])

</script>

<template>
  <UApp :toaster="{position: 'top-center', duration: 1200}">
    <UHeader to="/jadval">
      <template #title>
        <img src="/image.png" alt="Logo" class="w-10 h-10 ml-5">
        <!-- <h1 class="text-2xl font-bold">Qurbonov School</h1> -->
      </template>

      <UNavigationMenu :items="items" />

      <template #right>
        <UColorModeButton />
      </template>

      <template #body>
        <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
      </template>
    </UHeader>

    <UMain>
        <UContainer>
            <NuxtPage />
        </UContainer>
    </UMain>

    <!-- <UFooter /> -->
  </UApp>
</template>
