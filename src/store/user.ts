import { defineStore } from "pinia";

interface User {
  email: string;
  token: string;
}

interface UserState {
  userProps: User;
  isAuthenticated: boolean;
}

const useUserState = defineStore("userState", {
  state: (): UserState => ({
    userProps: { email: "", token: "" },
    isAuthenticated: false,
  }),
  getters: {
    user(state) {
      return state.userProps;
    },
  },
  actions: {
    login(email: string, password: string) {
      this.userProps.email = email;
      this.userProps.token = "fake-token";
      this.isAuthenticated = true;
      localStorage.setItem("userEmail", this.userProps.email);
      localStorage.setItem("token", this.userProps.token);
    },
    logout() {
      this.userProps.email = "";
      this.userProps.token = "";
      this.isAuthenticated = false;

      localStorage.removeItem("userEmail");
      localStorage.removeItem("token");
    },
    checkAuth() {
      const user = localStorage.getItem("userEmail");
      const token = localStorage.getItem("token");
      if (user && token) {
        this.userProps.email = user;
        this.userProps.token = token;
        this.isAuthenticated = true;
      }
    },
  },
});

export default useUserState;
