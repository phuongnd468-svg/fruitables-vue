<template>
  <PageHeader :title="page.title" :current="page.title" />
  <section :class="[$style.contentPage, 'container-fluid py-5']">
    <div class="container py-5">
      <div :class="[$style.contentPage__hero, 'mx-auto text-center mb-5']">
        <h1 class="text-primary mb-3">{{ page.title }}</h1>
        <p class="fs-5 mb-0">{{ page.summary }}</p>
      </div>
      <div class="row g-4">
        <div v-for="section in page.sections" :key="section.heading" class="col-md-6">
          <article :class="[$style.contentPage__card, 'bg-light rounded p-4 h-100']">
            <h3 class="mb-3">{{ section.heading }}</h3>
            <p>{{ section.body }}</p>
            <div v-for="point in section.points" :key="point" :class="$style.contentPage__point">
              <i class="fa fa-check text-primary" />
              <span>{{ point }}</span>
            </div>
          </article>
        </div>
      </div>
      <div class="text-center mt-5">
        <RouterLink to="/shop" class="btn border-secondary rounded-pill px-4 py-3 text-primary me-3">Continue Shopping</RouterLink>
        <RouterLink to="/contact" class="btn btn-primary rounded-pill px-4 py-3 text-white">Contact Support</RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { FooterPage } from '@/data/footerPages';
import PageHeader from '@/components/shared/PageHeader.vue';

defineProps<{
  page: FooterPage;
}>();
</script>

<style module lang="scss">
@use '@/styles/tokens' as *;

.contentPage {
  &__hero {
    max-width: 760px;
  }

  &__card {
    border: 1px solid rgba(47, 143, 91, 0.12);
    box-shadow: 0 12px 30px rgba(38, 56, 51, 0.06);
    @include professional-hover(-5px);
  }

  &__point {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    margin-top: 10px;
  }
}
</style>
