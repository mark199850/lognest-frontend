<script setup lang="ts">
import { onBeforeMount, onUpdated, ref, type Ref } from "vue";
import { useRouter } from "vue-router";
import { useTheme } from "vuetify";

const currentPage: Ref<string | undefined> = ref();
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

const theme = useTheme();

function toggleTheme() {
  theme.global.name.value = theme.global.current.value.dark
    ? "lightCustom"
    : "darkCustom";
}
</script>

<template>
  <v-main>
    <router-view />
  </v-main>
  <v-app-bar class="bg-primary" location="bottom" elevation="12">
    <v-col cols="10">
      <!--<v-btn @click="toggleTheme">toggle theme</v-btn>-->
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
            color="primary"
            v-bind="activatorProps"
            size="large"
            icon="$menu"
            variant="flat"
          ></v-fab>
        </template>

        <v-btn
          key="1"
          class="text-h5 mb-6 mt-1 pa-2 h-5 bg-primary"
          @click="navigate('./dashboard')"
        >
          Dashboard<v-icon class="fa-menu-icon mx-2" icon="$dashboard"></v-icon>
        </v-btn>
        <v-btn
          key="2"
          class="text-h5 my-1 pa-2 h-5 bg-primary"
          @click="navigate('./clients')"
          >Clients<v-icon class="fa-menu-icon mx-2" icon="$clients"></v-icon
        ></v-btn>
        <v-btn key="3" class="text-h5 my-1 pa-2 h-5 bg-primary"
          >Timetable (WIP)</v-btn
        >
        <v-btn key="4" class="text-h5 my-1 pa-2 h-5 bg-primary">page 4</v-btn>
      </v-speed-dial>
    </v-col>
  </v-app-bar>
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

.v-btn__content {
  width: 100% !important;
}
</style>
