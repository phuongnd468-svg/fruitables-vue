<template>
  <div class="d-flex my-3" aria-label="Product rating">
    <i v-for="index in max" :key="index" :class="['fas fa-star', index <= value ? 'text-primary' : 'text-secondary']" />
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    value?: number;
    max?: number;
  }>(),
  {
    value: 5,
    max: 5,
  },
);
</script>
