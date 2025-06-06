<script setup lang="ts">
import { onBeforeMount, ref, type Ref, computed } from "vue";
import clientStore, { type Client } from "../store/clients";

const useClientStore = clientStore();
const clients = computed(() => useClientStore.getClients);

const isClientEditDialogActive: Ref<boolean> = ref(false);
const isClientAddDialogActive: Ref<boolean> = ref(false);
const clientAddDialogActivator: Ref<EventTarget | null> = ref(null);
const clientEditDialogActivator: Ref<EventTarget | null> = ref(null);
const selectedClient: Ref<Client> = ref({
  email: "",
  id: "",
  mobile: "",
  name: "",
  projects: "",
  others: "",
});

function setClientEditDialogActivator(event: Event) {
  clientEditDialogActivator.value = event.currentTarget;
  console.log(event);
}

function setClientAddDialogActivator(event: Event) {
  clientAddDialogActivator.value = event.currentTarget;
  console.log(event);
}

function selectClientToEdit(client: Client) {
  selectedClient.value = {
    email: client.email,
    id: client.id,
    mobile: client.mobile,
    name: client.name,
    projects: client.projects,
    others: client.others,
  };
}

function saveEditedClient() {
  isClientEditDialogActive.value = false;
}
</script>

<template>
  <v-list class="client-list">
    <v-list-item
      v-for="client in clients"
      :key="client.id"
      :value="client.id"
      :title="client.name"
      :subtitle="client.email"
      rounded="xl"
      class="primary text-left my-3 mx-3"
      @click="selectClientToEdit(client)"
      @mouseenter="setClientEditDialogActivator($event)"
    >
    </v-list-item>
  </v-list>

  <div v-if="clients.length === 0" class="text-center pa-4">
    No clients found
  </div>

  <!-- Client edit overlay -->
  <v-dialog
    :activator="clientEditDialogActivator"
    v-model="isClientEditDialogActive"
    persistent
  >
    <v-confirm-edit
      ok-text="save"
      cancel-text="reset"
      ref="confirm"
      v-model="selectedClient"
      @save="saveEditedClient()"
    >
      <template v-slot:default="{ model: proxyModel, actions }">
        <v-card class="client-edit-dialog" rounded="xl">
          <v-card-title>
            Edit details of {{ proxyModel.value.name }}
          </v-card-title>
          <v-card-text class="pa-4">
            <v-form>
              <v-text-field
                v-model="proxyModel.value.name"
                label="Client Name"
                required
              ></v-text-field>
              <v-text-field
                v-model="proxyModel.value.email"
                label="Email"
                required
              ></v-text-field>
              <v-text-field
                v-model="proxyModel.value.mobile"
                label="Mobile"
              ></v-text-field>
              <v-text-field
                v-model="proxyModel.value.projects"
                label="Projects"
              ></v-text-field>
              <v-text-field
                v-model="proxyModel.value.others"
                label="Other Information"
              ></v-text-field>
            </v-form>
          </v-card-text>

          <template v-slot:actions>
            <v-spacer></v-spacer>
            <v-btn type="submit" @click="isClientEditDialogActive = false"
              >close</v-btn
            >
            <component :is="actions"></component>
          </template>
        </v-card>
      </template>
    </v-confirm-edit>
  </v-dialog>

  <!-- Add client form -->
  <v-dialog
    :activator="clientAddDialogActivator"
    v-model="isClientAddDialogActive"
    persistent
  >
    <template v-slot:activator="{ props: activatorProps }">
      <!-- TODO: oprning animation need to be fixed. @mouseenter="setClientAddDialogActivator($event)" -->
      <v-fab
        v-bind="activatorProps"
        class="add-buttonn mb-16"
        location="bottom end"
        size="large"
        icon="mdi-plus"
        variant="elevated"
        fixed
        app
        @click="isClientAddDialogActive = true"
      ></v-fab>
    </template>
    <template v-slot:default="{ isActive }">
      <transition name="open-client-add">
        <v-card
          class="client-add-form elevation-12"
          v-if="isClientAddDialogActive"
        >
          <v-card-title>Add New Client</v-card-title>
          <v-form>
            <v-text-field
              name="client-name"
              label="Client Name"
              id="cn"
            ></v-text-field>
            <v-text-field
              name="client-email"
              label="Client E-mail"
              id="ce"
            ></v-text-field>
            <v-text-field name="client-mobile" label="Mobile"></v-text-field>
            <v-text-field
              name="client-projects"
              label="Projects"
            ></v-text-field>
            <v-text-field
              name="client-others"
              label="Other Information"
            ></v-text-field>
          </v-form>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn v-bind="props" color="error" @click="isActive.value = false"
              >Cancel</v-btn
            >
            <v-btn color="success" @click="isActive.value = false">Save</v-btn>
          </v-card-actions>
        </v-card>
      </transition>
    </template>
  </v-dialog>
</template>

<style lang="scss">
.client-list {
  width: 100vw;
  max-width: 600px;
}

.speed-dial-button {
  align-self: flex-end;
  vertical-align: bottom;
}

.client-add-form {
  top: 0;
  left: 0;
  right: 0;
  bottom: 64px;
  z-index: 10;
  padding: 16px;
  overflow-y: auto;
  margin: 24px;
  border-radius: 12;
}

.open-client-add-enter-active,
.open-client-add-leave-active {
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
  transform-origin: bottom right;
}

.open-client-add-enter-from {
  transform: scale(0.01);
  border-radius: 50%;
}

.open-client-add-enter-to {
  transform: scale(1);
  border-radius: 0;
}

.open-client-add-leave-from {
  transform: scale(1);
  border-radius: 0;
}

.open-client-add-leave-to {
  transform: scale(0.01);
  border-radius: 50%;
}

.client-edit-dialog {
  align-self: center;
  width: calc(100vw - 48px);
  margin: 24px;
  max-width: 600px;
}
</style>
