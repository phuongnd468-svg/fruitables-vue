<template>
  <article :class="[$style.productCard, 'rounded position-relative border border-secondary']">
    <div :class="$style.productCard__image">
      <img :src="product.image" class="img-fluid w-100 rounded-top" :alt="product.name" />
    </div>
    <div :class="[$style.productCard__badge, 'text-white bg-secondary px-3 py-1 rounded position-absolute']">
      {{ product.category }}
    </div>
    <div class="p-4">
      <h4>{{ product.name }}</h4>
      <p>{{ product.description }}</p>
      <div class="d-flex justify-content-between flex-lg-wrap gap-2">
        <p class="text-dark fs-5 fw-bold mb-0">${{ product.price.toFixed(2) }} / kg</p>
        <AddToCartButton :product="product" />
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Product } from '@/data/products';
import AddToCartButton from './AddToCartButton.vue';

defineProps<{
  product: Product;
}>();
</script>

<style module lang="scss">
@use '@/styles/tokens' as *;

.productCard {
  overflow: hidden;
  height: 100%;
  background: $white;
  border-color: rgba(47, 143, 91, 0.2) !important;
  box-shadow: 0 10px 28px rgba(38, 56, 51, 0.06);
  @include professional-hover;

  &:hover {
    border-color: $primary !important;
  }

  &__image {
    @include image-zoom;
    aspect-ratio: 4 / 3;
    border-radius: 8px 8px 0 0;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__badge {
    top: 10px;
    left: 10px;
    background: $primary !important;
    transition: transform 0.28s ease, background-color 0.28s ease;
  }

  &:hover &__badge {
    background: $secondary !important;
    transform: translateY(-2px);
  }

  @media (max-width: 575.98px) {
    &__badge {
      font-size: 0.78rem;
    }

    :global(.p-4) {
      padding: 1rem !important;
    }

    h4 {
      margin-bottom: 0.45rem;
      font-size: 1rem;
    }

    p {
      font-size: 0.9rem;
      line-height: 1.45;
    }
  }
}
</style>
