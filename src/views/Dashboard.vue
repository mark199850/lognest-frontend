<script setup lang="ts">
import { onBeforeMount, onMounted, ref } from "vue";
import useUserState from "../store/user";

const userName = ref("");
const user = useUserState();

onMounted(() => {
  userName.value = user.user.email;
});
</script>

<template>
  <v-row>
    <v-col>
      <h1>Hello {{ userName }}!</h1>
    </v-col>
  </v-row>
</template>
