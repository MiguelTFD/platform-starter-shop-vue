import { createApp } from "vue";
import { createPinia } from "pinia";
import { VueQueryPlugin } from "@tanstack/vue-query";
import PrimeVue from "primevue/config";

import App from "./App.vue";
import router from "./router";
import queryClient from "./core/query/queryClient";

import "primeicons/primeicons.css";
import "./assets/styles/base.css";
import appPreset from "./core/theme/preset";

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
app.use(VueQueryPlugin, { queryClient });
app.use(PrimeVue, {
  theme: {
    preset: appPreset,
    options: {
      darkModeSelector: ".dark",
    },
  },
});

app.mount("#app");
