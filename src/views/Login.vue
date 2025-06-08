<script setup lang="ts">
import { ref } from "vue";
import useUserState from "../store/user";
import { useRouter } from "vue-router";
import Card from "../components/card.vue";
import LogoComponent from "../components/LogoComponent.vue";

const router = useRouter();
const userStore = useUserState();
const email = ref("");
const password = ref("");

function login() {
  userStore.login(email.value, password.value);
  if (userStore.isAuthenticated) {
    router.push("./dashboard");
  }
}

function routeToRegister() {
  router.push("/register");
}
</script>

<template>
  <LogoComponent></LogoComponent>
  <Card title="Login" type="dialog" :elevation="0" class="rounded-xl">
    <v-form @submit.prevent="login">
      <v-row>
        <v-col cols="12">
          <v-text-field
            name="email"
            label="E-mail"
            v-model="email"
            required
          ></v-text-field>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12">
          <v-text-field
            type="password"
            label="Password"
            v-model="password"
            required
          ></v-text-field>
        </v-col>
      </v-row>
      <v-row align="center" justify="center">
        <v-col cols="auto">
          <v-btn
            class="rounded-lg"
            elevation="0"
            size="large"
            color="primary"
            type="submit"
            >Login</v-btn
          >
        </v-col>
        <v-col cols="auto">
          <a color="primary" @click="routeToRegister"
            >I don't have an account
          </a>
        </v-col>
      </v-row>
    </v-form>
  </Card>
</template>

<style lang="scss">
.col {
  width: calc(100vw - 50px);
  max-width: 600px;
}
</style>
