<script setup lang="ts">
import { onBeforeMount, ref, type Ref, computed } from "vue";
import clientStore, { type Client } from "../store/clients";
import Card from "../components/card.vue";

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
  <v-list class="client-list brackground">
    <v-list-item
      v-for="client in clients"
      :key="client.id"
      :value="client.id"
      class="client-list-item text-left my-4 mx-3 rounded-xl pa-4 bg-surface-light custom-elevation"
      @click="selectClientToEdit(client)"
      @mouseenter="setClientEditDialogActivator($event)"
    >
      <h3>{{ client.name }}</h3>
      <p>{{ client.email }}</p>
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
        <Card
          :title="`Edit details of ${proxyModel.value.name}`"
          type="dialog"
          :elevation="12"
          class="rounded-xl"
        >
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

          <template v-slot:actions>
            <!-- TODO: check if it works (component has been moved out)-->
            <v-btn
              type="submit"
              color="primary"
              @click="isClientEditDialogActive = false"
              >close</v-btn
            >
            <component color="primary" :is="actions"></component>
          </template>
        </Card>
      </template>
    </v-confirm-edit>
  </v-dialog>

  <!-- Add client form -->
  <v-dialog v-model="isClientAddDialogActive" persistent>
    <template v-slot:activator="{ props: activatorProps }">
      <!-- TODO: oprning animation need to be fixed. @mouseenter="setClientAddDialogActivator($event)" -->
      <v-fab
        v-bind="activatorProps"
        class="mb-16"
        color="primary"
        size="large"
        icon="mdi-plus"
        variant="elevated"
        location="bottom right"
        fixed
        app
        @click="isClientAddDialogActive = true"
      ></v-fab>
    </template>
    <template v-slot:default="{ isActive }">
      <transition name="open-client-add">
        <Card
          v-if="isClientAddDialogActive"
          title="Add New Client"
          type="dialog"
          :elevation="12"
          class="rounded-xl bg-surface-bright"
        >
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

          <template #actions>
            <v-btn color="primary" @click="isActive.value = false"
              >Cancel</v-btn
            >
            <v-btn color="primary" @click="isActive.value = false">Save</v-btn>
          </template>
        </Card>
      </transition>
    </template>
  </v-dialog>
</template>

<style lang="scss">
.client-list {
  width: 100vw;
  max-width: 600px;
  min-height: calc(100vh - 64px);
}

.open-client-add-enter-active,
.open-client-add-leave-active {
  transition: transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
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

.client-list-item :deep(.v-list-item-title) {
  font-size: 80px;
}
</style>
