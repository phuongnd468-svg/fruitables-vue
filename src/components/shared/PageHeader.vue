<template>
  <section :class="[$style.pageHeader, 'container-fluid py-5']">
    <h1 class="text-center text-white display-6">{{ title }}</h1>
    <ol class="breadcrumb justify-content-center mb-0">
      <li class="breadcrumb-item">
        <RouterLink to="/">Home</RouterLink>
      </li>
      <li class="breadcrumb-item">
        <a href="#pages">Pages</a>
      </li>
      <li class="breadcrumb-item active text-white">{{ current }}</li>
    </ol>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  current: string;
}>();
</script>

<style module lang="scss">
@use '@/styles/tokens' as *;

.pageHeader {
  position: relative;
  margin-top: 152px;
  background:
    linear-gradient(135deg, rgba(38, 56, 51, 0.78), rgba(47, 143, 91, 0.58)),
    url('/assets/cart-page-header-img.jpg');
  background-position: center center;
  background-repeat: no-repeat;
  background-size: cover;
  box-shadow: inset 0 -1px 0 rgba(255, 255, 255, 0.16);

  @media (max-width: 992px) {
    margin-top: 74px;
  }

  @media (max-width: 575.98px) {
    margin-top: 64px;

    h1 {
      font-size: 1.8rem;
    }

    :global(.breadcrumb) {
      gap: 0.25rem;
      font-size: 0.85rem;
    }
  }

  a {
    color: rgba(255, 255, 255, 0.8);

    &:hover {
      color: $secondary;
    }
  }
}
</style>
