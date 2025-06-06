import { defineStore } from "pinia";

export interface Client {
  id: string;
  name: string;
  email: string;
  mobile: string;
  projects: string;
  others: string;
}

interface ClientState {
  clients: Client[];
}

const clientStore = defineStore("client", {
  state: (): ClientState => ({
    clients: [
      {
        id: "1",
        name: "John Doe",
        email: "a@a.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "2",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "3",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "4",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "5",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "6",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "7",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "8",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "9",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "10",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "11",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "12",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "13",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "14",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "15",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "16",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "17",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "18",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "19",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "20",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "21",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "22",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "23",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "24",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "25",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "26",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "27",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "28",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "29",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "30",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "31",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "32",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "33",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "34",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
      {
        id: "35",
        name: "John Doe 2",
        email: "a@aaaaaaaaaa.com",
        mobile: "1234567",
        projects: "gamma",
        others: "friend",
      },
    ],
  }),
  getters: {
    getClients: (state) => {
      return state.clients;
    },
    getClientById: (state) => {
      return (id: string) => state.clients.find((client) => client.id === id);
    },
  },
  actions: {
    fetch() {},
    addClient(client: Client) {
      this.clients.push(client);
    },
    removeClient(id: string) {
      const index = this.clients.findIndex((client) => client.id === id);
      if (index !== -1) {
        this.clients.splice(index, 1);
      }
    },
    updateClient(updatedClient: Client) {
      const index = this.clients.findIndex(
        (client) => client.id === updatedClient.id
      );
      if (index !== -1) {
        this.clients[index] = updatedClient;
      }
    },
  },
});

export default clientStore;
