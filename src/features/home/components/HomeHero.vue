<script setup lang="ts">
import Button from "primevue/button";
</script>

<template>
  <section class="hero">
    <h1>Shaping the Future with Innovative Ideas</h1>
    <p>
      Through innovative ideas, we shape the future with creativity and
      foresight, driving progress forward..
    </p>
    <Button label="Ver mas" icon="pi pi-arrow-right" severity="primary" />
  </section>
</template>

<style scoped>
.hero {
  text-align: center;
  margin-bottom: 3rem;
}

.hero h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: var(--p-text-color);
}

.hero p {
  font-size: 1.125rem;
  color: var(--p-text-muted-color);
  margin-bottom: 1.5rem;
}
</style>
