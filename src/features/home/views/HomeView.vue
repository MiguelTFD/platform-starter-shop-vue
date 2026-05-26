<script setup lang="ts">
import HomeHero from "../components/HomeHero.vue";
import FeaturedProducts from "../components/FeaturedProducts.vue";
</script>

<template>
  <div class="home-view">
    <HomeHero />
    <FeaturedProducts />
  </div>
</template>

<style scoped>
.home-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}
</style>
