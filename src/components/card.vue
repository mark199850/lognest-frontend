<script setup lang="ts">
// Define interface for card props
interface CardProps {
  title?: string;
  subtitle?: string;
  type?: "default" | "dialog";
  location?: string;
}

// Define props with defaults
const props = withDefaults(defineProps<CardProps>(), {
  title: "",
  subtitle: "",
  variant: "default",
  elevation: 2,
});
</script>

<template>
  <v-card
    :class="[
      'card',
      { 'card-dialog': type === 'dialog' },
      'bg-surface-light',
      'custom-elevation',
    ]"
  >
    <v-card-title v-if="title" class="card-title">{{ title }}</v-card-title>
    <v-card-text class="card-text">
      <slot></slot>
    </v-card-text>
    <v-card-actions v-if="$slots.actions" class="card-actions">
      <slot name="actions"></slot>
    </v-card-actions>
  </v-card>
</template>

<style scoped lang="scss">
.card {
  padding: 12px !important;
  align-self: center;
  width: calc(100vw - 48px);
  margin: 24px;
  max-width: 600px;
  overflow-y: auto;
}

.card-title {
  align-self: center !important;
}

// Dialog variant styles
.card-dialog {
  align-self: center;
  width: calc(100vw - 48px);
  margin: 24px;
  max-width: 600px;
  overflow-y: auto;
}
</style>
