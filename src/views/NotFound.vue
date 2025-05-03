<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();

function register() {
  router.push("./");
}
</script>

<template>
  <v-container justify-center align-center>
    <v-row align="center" justify="center">
      <v-col cols="auto">
        <v-card class="elevation-12 rounded-lg pa-4">
          <v-card-title primary-title> Error 404 not found </v-card-title>

          <v-row align="center" justify="center">
            <v-col cols="auto">
              <v-btn
                class="rounded-lg"
                size="large"
                color="primary"
                @click="register"
                >Go to Homepage</v-btn
              >
            </v-col>
          </v-row>
          <v-form> </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
