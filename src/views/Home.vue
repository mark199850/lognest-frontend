<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();

function register() {
  router.push("./register");
}
</script>

<template>
  <v-container justify-center align-center>
    <v-row align="center" justify="center">
      <v-col cols="auto">
        <v-card class="elevation-12 rounded-lg pa-4">
          <v-card-title primary-title> Welcome to LogNest </v-card-title>

          <v-row align="center" justify="center">
            <v-col cols="auto">
              <v-btn
                class="rounded-lg"
                size="large"
                color="primary"
                @click="register"
                >Get started</v-btn
              ></v-col
            >
            <v-col cols="auto">
              <v-btn
                class="rounded-lg"
                size="large"
                color="primary"
                @click="register"
                >Learn more</v-btn
              >
            </v-col>
          </v-row>
          <v-form> </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
