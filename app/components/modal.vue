<template>
    <div>
        <UModal v-model:open="isOpen" title="Parolni tasdiqlash">
            <template #body>
                <div class="p-2 space-y-4">
                    <UFormField label="Foydalanuvchi nomi" required class="w-full">
                        <UInput 
                            v-model="username" 
                            :disabled="loading"
                            icon="mingcute:user-2-fill" size="lg" placeholder="Foydalanuvchi" class="w-full"
                            />
                        </UFormField>
                        <!-- autocomplete="new-username" -->
                        <!-- autocomplete="new-password" -->
    
                    <UFormField label="Parol" required>
                        <UInput 
                            v-model="password" 
                            icon="mdi:password" :type="seepass ? 'text' : 'password'" size="lg"
                            placeholder="Parolni kiriting"
                            :disabled="loading"
                        >
                        <template #trailing>
                  <UIcon :name="seepass ? 'iconamoon:eye-off' : 'iconamoon:eye'"
                    class="cursor-pointer text-gray-400 hover:text-blue-500 dark:text-gray-500 dark:hover:text-blue-400 w-5 h-5 transition-colors duration-200"
                    @click="seepass = !seepass" />
                </template>
                        </UInput>
                    </UFormField>
    
                    <UButton 
                        color="primary" 
                        @click="handleSubmit"
                        :loading="loading"
                        block
                        class="mt-2"
                    >
                        Tasdiqlash
                    </UButton>
                </div>
            </template>
        </UModal>

        <UModal v-model:open="updatePassModal" title="Parolni o'zgartirish">
            <template #body>
                <div class="p-2 space-y-4">
                    <UFormField label="Foydalanuvchi nomi" required>
                        <UInput 
                            v-model="newUsername" 
                            icon="mingcute:user-2-fill" 
                            size="lg"
                            placeholder="Foydalanuvchi nomi" 
                        />
                    </UFormField>

                    <div class="space-y-2">
                        <UFormField label="Yangi parol" required>
                            <UInput 
                                v-model="newPassword" 
                                icon="mdi:lock-reset" 
                                :color="passwordColor"
                                :type="showNewPassword ? 'text' : 'password'" 
                                size="lg" 
                                placeholder="Yangi parolingiz"
                            >
                                <template #trailing>
                                    <UIcon 
                                        :name="showNewPassword ? 'iconamoon:eye-off' : 'iconamoon:eye'"
                                        class="cursor-pointer text-gray-400 hover:text-blue-500 dark:text-gray-500 dark:hover:text-blue-400 w-5 h-5 transition-colors duration-200"
                                        @click="showNewPassword = !showNewPassword" 
                                    />
                                </template>
                            </UInput>
                        </UFormField>

                        <UProgress 
                            :color="passwordColor" 
                            :indicator="passwordStrengthText" 
                            :model-value="passwordScore"
                            :max="4" 
                            size="sm" 
                        />

                        <p class="text-sm font-medium">
                            {{ passwordStrengthText }}. Quyidagilarni o'z ichiga olishi shart:
                        </p>

                        <ul class="space-y-1">
                            <li 
                                v-for="(req, index) in passwordRequirements" 
                                :key="index" 
                                class="flex items-center gap-0.5"
                                :class="req.met ? 'text-success' : 'text-muted'"
                            >
                                <UIcon 
                                    :name="req.met ? 'i-lucide-circle-check' : 'i-lucide-circle-x'"
                                    class="size-4 shrink-0" 
                                />
                                <span class="text-xs font-light">{{ req.text }}</span>
                            </li>
                        </ul>
                    </div>

                    <UFormField label="Parolni tasdiqlang" required>
                        <UInput 
                            v-model="confirmPassword" 
                            icon="mdi:lock-check"
                            :type="showConfirmPassword ? 'text' : 'password'" 
                            size="lg" 
                            placeholder="Parolni qayta kiriting"
                            :color="passwordsMatch ? 'success' : (confirmPassword && !passwordsMatch ? 'error' : undefined)"
                        >
                            <template #trailing>
                                <UIcon 
                                    :name="showConfirmPassword ? 'iconamoon:eye-off' : 'iconamoon:eye'"
                                    class="cursor-pointer text-gray-400 hover:text-blue-500 dark:text-gray-500 dark:hover:text-blue-400 w-5 h-5 transition-colors duration-200"
                                    @click="showConfirmPassword = !showConfirmPassword" 
                                />
                            </template>
                        </UInput>
                        <div v-if="confirmPassword && !passwordsMatch" class="text-red-500 text-sm mt-1">
                            Parollar mos kelmaydi
                        </div>
                        <div v-if="confirmPassword && passwordsMatch" class="text-green-500 text-sm mt-1">
                            Parollar mos keldi
                        </div>
                    </UFormField>

                    <UButton 
                        @click="handlePasswordUpdate" 
                        :disabled="!canSubmit" 
                        :loading="loadingUpdate" 
                        size="lg" 
                        color="primary" 
                        block
                    >
                        O'zgartirish
                    </UButton>
                </div>
            </template>
        </UModal>
    </div>
</template>

<script setup>
const { isOpen, closeModal } = useModal();
const toast = useToast();
const router = useRouter();
const username = ref('');
const password = ref('');
const loading = ref(false);
const seepass = ref(false);

// Password update modal state
const updatePassModal = ref(false);
const newUsername = ref('');
const newPassword = ref('');
const confirmPassword = ref('');
const showNewPassword = ref(false);
const showConfirmPassword = ref(false);
const loadingUpdate = ref(false);

// Password strength checking
function checkPasswordStrength(str) {
    const requirements = [
        { regex: /.{8,}/, text: 'Kamida 8 ta belgi' },
        { regex: /\d/, text: 'Kamida 1 ta raqam' },
        { regex: /[a-z]/, text: 'Kamida 1 ta kichik harf' },
        { regex: /[A-Z]/, text: 'Kamida 1 ta katta harf' }
    ];
    return requirements.map(req => ({
        met: req.regex.test(str),
        text: req.text
    }));
}

const passwordRequirements = computed(() => checkPasswordStrength(newPassword.value));
const passwordScore = computed(() => passwordRequirements.value.filter(req => req.met).length);

const passwordColor = computed(() => {
    if (passwordScore.value === 0) return undefined;
    if (passwordScore.value <= 1) return 'error';
    if (passwordScore.value <= 2) return 'warning';
    if (passwordScore.value === 3) return 'warning';
    return 'success';
});

const passwordStrengthText = computed(() => {
    if (passwordScore.value === 0) return 'Parol kiriting';
    if (passwordScore.value <= 2) return 'Zaif parol';
    if (passwordScore.value === 3) return 'O\'rtacha parol';
    return 'Kuchli parol';
});

const passwordsMatch = computed(() => {
    return newPassword.value && confirmPassword.value && newPassword.value === confirmPassword.value;
});

const canSubmit = computed(() => {
    return passwordScore.value === 4 && passwordsMatch.value && newUsername.value && newPassword.value && confirmPassword.value;
});

const handleSubmit = async () => {
    if (!username.value || !password.value) {
        toast.add({
            title: 'Xatolik',
            description: 'Iltimos, barcha maydonlarni to\'ldiring',
            color: 'error'
        });
        return;
    }

    loading.value = true;
    try {
        const response = await api.post('/profile/approve', {
            username: username.value,
            password: password.value
        });
        
        if (response.data.success) {
            // Success - open password update modal directly
            closeModal();
            updatePassModal.value = true;
        } else {
            // Error - show error message
            toast.add({
                title: 'Xatolik',
                description: 'Foydalanuvchi nomi yoki parol noto\'g\'ri',
                color: 'error'
            });
            closeModal();
        }
    } catch (error) {
        toast.add({
            title: 'Xatolik',
            description: 'Serverda xatolik yuz berdi',
            color: 'error'
        });
        closeModal();
    } finally {
        loading.value = false;
        username.value = '';
        password.value = '';
    }
};

const handlePasswordUpdate = async () => {
    if (!canSubmit.value || newPassword.value !== confirmPassword.value) {
        return;
    }

    loadingUpdate.value = true;
    try {
        const response = await api.post('/profile/update-pass', {
            username: newUsername.value,
            password: newPassword.value,
        });

        if (response.data === 'ok') {
            toast.add({
                title: 'Muvaffaqiyatli',
                color: 'success'
            });
            
            // Reset form
            newUsername.value = '';
            newPassword.value = '';
            confirmPassword.value = '';
            updatePassModal.value = false;
            
            // Redirect to login
            router.push('/');
        } else {
            toast.add({
                title: 'Xatolik',
                description: 'Parolni o\'zgartirishda xatolik yuz berdi',
                color: 'error'
            });
        }
    } catch (error) {
        toast.add({
            title: 'Xatolik',
            description: 'Serverda xatolik yuz berdi',
            color: 'error'
        });
    } finally {
        loadingUpdate.value = false;
    }
};
</script>