<template>
  <button
    :class="[$style.backToTop, isVisible && $style['backToTop--visible'], 'btn btn-primary border-3 border-primary rounded-circle']"
    type="button"
    aria-label="Back to top"
    @click="scrollToTop"
  >
    <i class="fa fa-arrow-up" />
  </button>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

const isVisible = ref(false);

function onScroll() {
  isVisible.value = window.scrollY > 300;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
});
</script>

<style module lang="scss">
.backToTop {
  position: fixed;
  right: 30px;
  bottom: 30px;
  z-index: 99;
  width: 48px;
  height: 48px;
  opacity: 0;
  pointer-events: none;
  transform: translateY(16px);
  transition: opacity 0.28s ease, transform 0.28s ease;

  &--visible {
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0);
  }
}
</style>
