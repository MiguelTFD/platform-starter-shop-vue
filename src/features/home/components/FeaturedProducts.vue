<script setup lang="ts">
import Card from "primevue/card";
</script>

<template>
  <section class="featured">
    <h2>Featured Products</h2>
    <div class="product-grid">
      <Card v-for="i in 4" :key="i">
        <template #title> Product {{ i }} </template>
        <template #content>
          <p>Product description placeholder.</p>
        </template>
      </Card>
    </div>
  </section>
</template>

<style scoped>
.featured h2 {
  margin-bottom: 1.5rem;
  color: var(--p-text-color);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}
</style>
