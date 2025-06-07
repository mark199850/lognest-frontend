<script setup lang="ts">
import { onBeforeMount, onMounted, ref } from "vue";
import useUserState from "../store/user";
import Card from "../components/card.vue";

const userName = ref("");
const user = useUserState();

onMounted(() => {
  userName.value = user.user.email;
});
</script>

<template>
  <Card type="dialog" elevation="5" class="rounded-xl">
    <h1>Hello {{ userName }}!</h1>
  </Card>
</template>
