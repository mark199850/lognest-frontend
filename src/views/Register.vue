<script setup lang="ts">
import { ref } from "vue";
import useUserState from "../store/user";
import { useRouter } from "vue-router";

const router = useRouter();
const userStore = useUserState();
const email = ref("");
const password = ref("");

function register() {
  userStore.login(email.value, password.value);
  if (userStore.isAuthenticated) {
    router.push("./dashboard");
  }
}

function routeToLogin() {
  userStore.login(email.value, password.value);
  if (userStore.isAuthenticated) {
    router.push("./login");
  }
}
</script>

<template>
  <v-row>
    <v-col class="col" cols="auto">
      <v-card class="elevation-12 rounded-lg pa-4 mt-10">
        <v-card-item>
          <v-card-title primary-title> Register </v-card-title>
        </v-card-item>

        <v-card-item>
          <v-form @submit.prevent="register">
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
              <v-col cols="12">
                <v-text-field
                  type="password"
                  label="Password again"
                  v-model="password"
                  required
                ></v-text-field>
              </v-col>
            </v-row>
            <v-row align="center" justify="center">
              <v-col cols="auto">
                <v-btn
                  class="rounded-lg"
                  size="large"
                  color="primary"
                  type="submit"
                  >Register</v-btn
                >
              </v-col>
              <v-col cols="auto">
                <a color="primary" @click="routeToLogin"
                  >I already have an account
                </a>
              </v-col>
            </v-row>
          </v-form>
        </v-card-item>
      </v-card>
    </v-col>
  </v-row>
</template>

<style lang="scss">
.col {
  width: calc(100vw - 50px);
  max-width: 600px;
}
</style>
