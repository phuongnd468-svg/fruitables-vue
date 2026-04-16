<template>
  <button :class="[buttonClass, $style.addToCartButton, isClicked && $style['addToCartButton--clicked']]" type="button" @click="addToCart">
    <i class="fa fa-shopping-bag me-2 text-primary" />
    Add to cart
  </button>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';
import type { Product } from '@/data/products';
import { useCartStore } from '@/stores/cart';

const props = defineProps<{
  product: Product;
  className?: string;
}>();

const cart = useCartStore();
const isClicked = ref(false);
let clickTimer: number | undefined;
const buttonClass = computed(() => props.className ?? 'btn border border-secondary rounded-pill px-3 text-primary');

function addToCart() {
  cart.addItem(props.product);
  isClicked.value = false;
  window.clearTimeout(clickTimer);
  requestAnimationFrame(() => {
    isClicked.value = true;
    clickTimer = window.setTimeout(() => {
      isClicked.value = false;
    }, 360);
  });
}

onBeforeUnmount(() => {
  window.clearTimeout(clickTimer);
});
</script>

<style module lang="scss">
@use '@/styles/tokens' as *;

.addToCartButton {
  position: relative;
  overflow: visible;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  white-space: nowrap;

  &:hover,
  &:focus-visible,
  &:active {
    transform: none !important;
  }

  &::after {
    position: absolute;
    inset: -4px;
    border: 1px solid rgba(255, 122, 89, 0.55);
    border-radius: inherit;
    content: '';
    opacity: 0;
    pointer-events: none;
    transform: scale(0.96);
  }

  &--clicked::after {
    animation: click-border-pulse 0.36s ease-out;
  }

  @media (max-width: 575.98px) {
    width: fit-content;
    min-width: 138px;
  }
}

@keyframes click-border-pulse {
  0% {
    opacity: 0.85;
    transform: scale(0.96);
    box-shadow: 0 0 0 0 rgba($secondary, 0.24);
  }

  100% {
    opacity: 0;
    transform: scale(1.08);
    box-shadow: 0 0 0 8px rgba($secondary, 0);
  }
}
</style>
