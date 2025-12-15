<template>
    <h1>change for username and password</h1>
</template>
<script setup>
onMounted(async () => {
    await api.get('/jadval')
    .then((res) => {
        console.log(res.data);
    })
    .catch((err) => {
        console.log(err);
    })
})
</script>