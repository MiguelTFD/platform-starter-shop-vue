import { createRouter, createWebHistory } from "vue-router";
import registerGlobalGuards from "./guards";
import HomeView from "@/features/home/views/HomeView.vue";
import ProductsView from "@/features/products/views/ProductsView.vue";
import AboutView from "@/features/about/views/AboutView.vue";
import ContactView from "@/features/contact/views/ContactView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/products",
      name: "products",
      component: ProductsView,
    },
    {
      path: "/about",
      name: "about",
      component: AboutView,
    },
    {
      path: "/contact",
      name: "contact",
      component: ContactView,
    },
  ],
});

registerGlobalGuards(router);

export default router;
