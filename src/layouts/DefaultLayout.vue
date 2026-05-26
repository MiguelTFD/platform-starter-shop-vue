<script setup lang="ts">
import Menubar from "primevue/menubar";
import Button from "primevue/button";
import { useRouter } from "vue-router";

const router = useRouter();

const items = [
  {
    label: "Home",
    icon: "pi pi-home",
    command: () => router.push({ name: "home" }),
  },
  {
    label: "Products",
    icon: "pi pi-shopping-bag",
    command: () => router.push({ name: "products" }),
  },
  {
    label: "About",
    icon: "pi pi-info-circle",
    command: () => router.push({ name: "about" }),
  },
  {
    label: "Contact",
    icon: "pi pi-envelope",
    command: () => router.push({ name: "contact" }),
  },
];
</script>

<template>
  <div class="store-layout">
    <Menubar :model="items" class="store-navbar">
      <template #start>
        <span class="store-logo">MyShop</span>
      </template>
      <template #end>
        <Button
          icon="pi pi-shopping-cart"
          label="Cart"
          severity="secondary"
          text
        />
        <Button icon="pi pi-user" label="Login" severity="secondary" text />
      </template>
    </Menubar>

    <main class="store-content">
      <router-view />
    </main>

    <footer class="store-footer">
      <p>&copy; 2026 MyShop. All rights reserved.</p>
    </footer>
  </div>
</template>

<style scoped>
.store-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.store-navbar {
  border-radius: 0;
  border-bottom: 1px solid var(--p-surface-200);
}

.store-logo {
  font-weight: 700;
  font-size: 1.25rem;
  color: var(--p-primary-color);
}

.store-content {
  flex: 1;
  padding: 2rem;
}

.store-footer {
  text-align: center;
  padding: 1.5rem;
  border-top: 1px solid var(--p-surface-200);
  color: var(--p-text-muted-color);
}
</style>
