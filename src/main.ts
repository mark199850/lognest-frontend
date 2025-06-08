import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import pinia from "./store";
import "./styles/style.css"; // We'll replace this with SCSS later
import "./styles/main.scss"; // Import your custom main SCSS file
import { createVuetify, type ThemeDefinition } from "vuetify";
import { aliases, mdi } from "vuetify/iconsets/mdi-svg";
import {
  mdiAccountMultiple,
  mdiMenu,
  mdiPlus,
  mdiViewDashboard,
} from "@mdi/js";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
const app = createApp(App);

const lightCustom: ThemeDefinition = {
  dark: false,
  colors: {
    background: "#E8E8EB",
    surface: "#E8E8EB",
    surfacee: "#000000",
    "surface-bright": "#E8E8EB",
    "surface-light": "#FFFFFF",
    "surface-variant": "#424242",
    "on-surface-variant": "#EEEEEE",
    primary: "#3681EB",
    "primary-darken-1": "#1F5592",
    secondary: "#48A9A6",
    "secondary-darken-1": "#018786",
    error: "#B00020",
    info: "#2196F3",
    success: "#4CAF50",
    warning: "#FB8C00",
  },
  variables: {
    "border-color": "#000000",
    "border-opacity": 0.12,
    "border-radius-root": 0,
    "high-emphasis-opacity": 0.87,
    "medium-emphasis-opacity": 0.6,
    "disabled-opacity": 0.38,
    "idle-opacity": 0.04,
    "hover-opacity": 0.04,
    "focus-opacity": 0.12,
    "selected-opacity": 0.08,
    "activated-opacity": 0.12,
    "pressed-opacity": 0.12,
    "dragged-opacity": 0.08,
    "theme-kbd": "#212529",
    "theme-on-kbd": "#FFFFFF",
    "theme-code": "#F5F5F5",
    "theme-on-code": "#000000",
  },
};

const darkCustom: ThemeDefinition = {
  dark: true,
  colors: {
    background: "#222526",
    surface: "#222526",
    "surface-bright": "#222222",
    "surface-light": "#18191B",
    "surface-variant": "#424242",
    "on-surface-variant": "#EEEEEE",
    primary: "#1563BA",
    "primary-darken-1": "#1F5592",
    secondary: "#48A9A6",
    "secondary-darken-1": "#018786",
    error: "#B00020",
    info: "#2196F3",
    success: "#4CAF50",
    warning: "#FB8C00",
  },
  variables: {
    "border-color": "#000000",
    "border-opacity": 0.12,
    "border-radius-root": 0,
    "high-emphasis-opacity": 0.87,
    "medium-emphasis-opacity": 0.6,
    "disabled-opacity": 0.38,
    "idle-opacity": 0.04,
    "hover-opacity": 0.04,
    "focus-opacity": 0.12,
    "selected-opacity": 0.08,
    "activated-opacity": 0.12,
    "pressed-opacity": 0.12,
    "dragged-opacity": 0.08,
    "theme-kbd": "#212529",
    "theme-on-kbd": "#FFFFFF",
    "theme-code": "#F5F5F5",
    "theme-on-code": "#000000",
  },
};

const oledCustom: ThemeDefinition = {
  dark: true,
  colors: {
    background: "#000000",
    surface: "#000000",
    "surface-bright": "#222222",
    "surface-light": "#222526",
    "surface-variant": "#424242",
    "on-surface-variant": "#EEEEEE",
    primary: "#1563BA",
    "primary-darken-1": "#1F5592",
    secondary: "#48A9A6",
    "secondary-darken-1": "#018786",
    error: "#B00020",
    info: "#2196F3",
    success: "#4CAF50",
    warning: "#FB8C00",
  },
  variables: {
    "border-color": "#000000",
    "border-opacity": 0.12,
    "border-radius-root": 0,
    "high-emphasis-opacity": 0.87,
    "medium-emphasis-opacity": 0.6,
    "disabled-opacity": 0.38,
    "idle-opacity": 0.04,
    "hover-opacity": 0.04,
    "focus-opacity": 0.12,
    "selected-opacity": 0.08,
    "activated-opacity": 0.12,
    "pressed-opacity": 0.12,
    "dragged-opacity": 0.08,
    "theme-kbd": "#212529",
    "theme-on-kbd": "#FFFFFF",
    "theme-code": "#F5F5F5",
    "theme-on-code": "#000000",
  },
};

const vuetify = createVuetify({
  theme: {
    defaultTheme: "darkCustom",
    themes: {
      lightCustom,
      darkCustom,
      oledCustom,
    },
  },
  icons: {
    defaultSet: "mdi",
    aliases: {
      ...aliases,
      menu: mdiMenu,
      dashboard: mdiViewDashboard,
      clients: mdiAccountMultiple,
      plus: mdiPlus,
    },
    sets: {
      mdi,
    },
  },
  components,
  directives,
});

app.use(router);
app.use(pinia);
app.use(vuetify);
app.mount("#app");
