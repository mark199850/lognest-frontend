<script setup lang="ts">
import { onBeforeMount, onUpdated, ref, type Ref } from "vue";
import { useRouter } from "vue-router";
const currentPage: Ref<string | undefined> = ref("");
const router = useRouter();
function navigate(page: string) {
  router.push(page);
}

onBeforeMount(() => {
  router.push("./dashboard");
  currentPage.value = router.currentRoute.value.name?.toString();
});

onUpdated(() => {
  currentPage.value = router.currentRoute.value.name?.toString();
});
</script>

<template>
  <v-container fluid class="fill-height pa-0">
    <router-view />

    <v-app-bar location="bottom" elevation="12">
      <v-col cols="10">
        <v-app-bar-title
          class="app-bar-title ml-1 text-h4 text-left font-weight-bold"
          >{{ currentPage }}</v-app-bar-title
        >
      </v-col>
      <v-col cols="2">
        <v-speed-dial
          class="speed-dial"
          transition="slide-y-reverse-transition"
          open-on-click
        >
          <template v-slot:activator="{ props: activatorProps }">
            <v-fab
              class="speed-dial-button"
              v-bind="activatorProps"
              size="large"
              icon="mdi-dots-vertical"
              variant="flat"
            ></v-fab>
          </template>

          <v-btn
            key="1"
            class="text-h5 my-1 pa-2 h-5"
            @click="navigate('./dashboard')"
          >
            Dashboard<v-icon class="mx-2" icon="mdi-view-dashboard"></v-icon>
          </v-btn>
          <v-btn key="2" class="text-h5 my-1 pa-2 h-5">userspace page 2</v-btn>
          <v-btn key="3" class="text-h5 my-1 pa-2 h-5">userspace page 3</v-btn>
          <v-btn key="4" class="text-h5 my-1 pa-2 h-5">userspace page 4</v-btn>
        </v-speed-dial>
      </v-col>
    </v-app-bar>
  </v-container>
</template>

<style lang="scss" scoped>
.app-bar-title {
  line-height: 3rem;
}
.speed-dial {
  right: 10vw;
}

.speed-dial-button {
  right: 1vw;
}

.v-btn {
  height: auto;
  border-radius: 50px;
}
</style>
