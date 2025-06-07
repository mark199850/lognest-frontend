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
        name: "Sarah Johnson",
        email: "sarah.johnson@techcorp.com",
        mobile: "+1-555-0101",
        projects: "E-commerce Platform, Mobile App",
        others: "Prefers email communication, EST timezone",
      },
      {
        id: "2",
        name: "Michael Chen",
        email: "m.chen@startupventures.io",
        mobile: "+1-555-0102",
        projects: "AI Dashboard, Analytics Tools",
        others: "Tech startup founder, fast-paced environment",
      },
      {
        id: "3",
        name: "Emma Rodriguez",
        email: "emma.r@designstudio.co",
        mobile: "+1-555-0103",
        projects: "Brand Redesign, Website Overhaul",
        others: "Creative agency, values design aesthetics",
      },
      {
        id: "4",
        name: "David Thompson",
        email: "david@localrestaurant.biz",
        mobile: "+1-555-0104",
        projects: "Online Ordering System",
        others: "Small business owner, budget conscious",
      },
      {
        id: "5",
        name: "Lisa Park",
        email: "lisa.park@healthcareinc.org",
        mobile: "+1-555-0105",
        projects: "Patient Portal, Medical Records System",
        others: "Healthcare compliance required, HIPAA",
      },
      {
        id: "6",
        name: "James Wilson",
        email: "jwilson@realestatepro.net",
        mobile: "+1-555-0106",
        projects: "Property Management App",
        others: "Real estate broker, mobile-first approach",
      },
      {
        id: "7",
        name: "Maria Garcia",
        email: "maria@educationplus.edu",
        mobile: "+1-555-0107",
        projects: "Learning Management System",
        others: "Educational institution, accessibility important",
      },
      {
        id: "8",
        name: "Robert Kim",
        email: "robert.kim@financegroup.com",
        mobile: "+1-555-0108",
        projects: "Investment Tracking, Financial Dashboard",
        others: "Financial services, high security requirements",
      },
      {
        id: "9",
        name: "Jennifer Walsh",
        email: "j.walsh@nonprofithelp.org",
        mobile: "+1-555-0109",
        projects: "Donation Platform, Volunteer Management",
        others: "Non-profit organization, limited budget",
      },
      {
        id: "10",
        name: "Alexander Brown",
        email: "alex@sportstechcorp.com",
        mobile: "+1-555-0110",
        projects: "Fitness Tracking App, Sports Analytics",
        others: "Sports technology company, IoT integration",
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
