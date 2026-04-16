<template>
  <div class="row g-4">
    <div v-for="product in products" :key="product.id" :class="columns">
      <ProductCard :product="product" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '@/data/products';
import ProductCard from './ProductCard.vue';

withDefaults(
  defineProps<{
    products: Product[];
    columns?: string;
  }>(),
  {
    columns: 'col-md-6 col-lg-4 col-xl-3',
  },
);
</script>
