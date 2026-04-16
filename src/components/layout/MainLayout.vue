<template>
  <Header />
  <main>
    <RouterView />
  </main>
  <Footer />
  <BackToTop />
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import BackToTop from '@/components/shared/BackToTop.vue';
import Footer from './Footer.vue';
import Header from './Header.vue';
</script>
