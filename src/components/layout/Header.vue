<template>
  <header :class="[$style.siteHeader, isScrolled && $style['siteHeader--scrolled']]">
    <div class="container">
      <div :class="[$style.siteHeader__topbar, 'bg-primary d-none d-lg-block']">
        <div class="d-flex justify-content-between">
          <div :class="$style.siteHeader__topContent">
            <small class="me-3">
              <i class="fas fa-map-marker-alt me-2 text-secondary" />
              <a href="#contact" class="text-white">Binh Dong ward, Ho Chi Minh</a>
            </small>
            <small class="me-3">
              <i class="fas fa-envelope me-2 text-secondary" />
              <a href="mailto:Email@Example.com" class="text-white">Email@Example.com</a>
            </small>
          </div>
          <div :class="$style.siteHeader__topLinks">
            <a href="#privacy" class="text-white"><small class="text-white mx-2">Privacy Policy</small>/</a>
            <a href="#terms" class="text-white"><small class="text-white mx-2">Terms of Use</small>/</a>
            <a href="#refunds" class="text-white"><small class="text-white ms-2">Sales and Refunds</small></a>
          </div>
        </div>
      </div>

      <nav :class="[$style.siteHeader__navbar, 'navbar navbar-light bg-white navbar-expand-xl px-0']">
        <RouterLink to="/" class="navbar-brand" @click="isMenuOpen = false">
          <h1 :class="$style.siteHeader__brand">Fruitables</h1>
        </RouterLink>
        <button
          class="navbar-toggler py-2 px-3"
          type="button"
          :aria-expanded="isMenuOpen"
          aria-label="Toggle navigation"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span class="fa fa-bars text-primary" />
        </button>
        <div :class="['collapse navbar-collapse bg-white', isMenuOpen && 'show']">
          <div :class="[$style.siteHeader__navList, 'navbar-nav mx-auto']">
            <RouterLink
              v-for="item in navigationItems"
              :key="item.path"
              :to="item.path"
              :class="({ isActive }: { isActive: boolean }) => [
                $style.siteHeader__navLink,
                isActive && $style['siteHeader__navLink--active'],
                'nav-item nav-link',
              ]"
              @click="isMenuOpen = false"
            >
              {{ item.label }}
            </RouterLink>
          </div>
          <div :class="$style.siteHeader__actions">
            <button
              :class="[$style.siteHeader__actionButton, 'btn border border-secondary btn-md-square rounded-circle bg-white me-4']"
              type="button"
              aria-label="Open search"
              @click="openSearch"
            >
              <i class="fas fa-search text-primary" />
            </button>
            <RouterLink :class="[$style.siteHeader__actionLink, 'position-relative me-4 my-auto']" to="/cart" aria-label="Open cart">
              <i class="fa fa-shopping-bag fa-2x" />
              <span :class="$style.siteHeader__cartCount">{{ cart.totals.itemCount }}</span>
            </RouterLink>
            <a :class="[$style.siteHeader__actionLink, 'my-auto']" href="#account" aria-label="Open account">
              <i class="fas fa-user fa-2x" />
            </a>
          </div>
        </div>
      </nav>
    </div>
  </header>

  <Transition name="fade">
    <div v-if="isSearchOpen" :class="$style.searchModal" role="dialog" aria-modal="true" aria-labelledby="search-title">
      <div :class="$style.searchModal__panel">
        <div :class="$style.searchModal__header">
          <h5 id="search-title" class="modal-title">Search by keyword</h5>
          <button type="button" class="btn-close" aria-label="Close" @click="closeSearch" />
        </div>
        <div :class="$style.searchModal__body">
          <div :class="$style.searchModal__content">
            <form class="input-group d-flex" novalidate @submit.prevent="submitSearch">
              <input
                v-model="searchTerm"
                class="form-control p-3"
                type="search"
                placeholder="Search fruits, vegetables, categories..."
                autofocus
              />
              <button
                :class="['input-group-text p-3 btn btn-primary text-white', $style.searchButton, isSearchButtonClicked && $style['searchButton--clicked']]"
                type="submit"
              >
                <i class="fa fa-search me-2" />
                Search
              </button>
            </form>
            <div v-if="normalizedSearchTerm" :class="$style.searchModal__results">
              <RouterLink
                v-for="product in searchResults"
                :key="product.id"
                :to="{ path: '/shop', query: { search: product.name.toLowerCase() } }"
                :class="$style.searchModal__result"
                @click="closeSearch"
              >
                <img :class="$style.searchModal__resultImage" :src="product.image" :alt="product.name" />
                <div>
                  <h6 class="mb-1">{{ product.name }}</h6>
                  <small class="text-muted">{{ product.category }}</small>
                  <p class="mb-0">{{ product.description }}</p>
                </div>
                <strong :class="$style.searchModal__resultPrice">${{ product.price.toFixed(2) }}</strong>
              </RouterLink>
              <div v-if="searchResults.length === 0" :class="$style.searchModal__empty">
                <h5>No products found</h5>
                <p class="mb-0">Try apple, banana, tomato, broccoli, or fruits.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { navigationItems } from '@/data/navigation';
import { products } from '@/data/products';
import { useCartStore } from '@/stores/cart';
import { normalizeSearchTerm, searchProducts } from '@/utils/productSearch';

const cart = useCartStore();
const router = useRouter();
const isMenuOpen = ref(false);
const isSearchOpen = ref(false);
const searchTerm = ref('');
const isScrolled = ref(false);
const isSearchButtonClicked = ref(false);
let searchButtonTimer: number | undefined;

const normalizedSearchTerm = computed(() => normalizeSearchTerm(searchTerm.value));
const searchResults = computed(() => searchProducts(products, searchTerm.value).slice(0, 6));

function onScroll() {
  isScrolled.value = window.scrollY > 55;
}

function openSearch() {
  isSearchOpen.value = true;
}

function closeSearch() {
  isSearchOpen.value = false;
}

function submitSearch() {
  triggerSearchButtonPulse();

  if (!normalizedSearchTerm.value) {
    return;
  }

  router.push({ path: '/shop', query: { search: normalizedSearchTerm.value } });
  closeSearch();
}

function triggerSearchButtonPulse() {
  isSearchButtonClicked.value = false;
  window.clearTimeout(searchButtonTimer);
  requestAnimationFrame(() => {
    isSearchButtonClicked.value = true;
    searchButtonTimer = window.setTimeout(() => {
      isSearchButtonClicked.value = false;
    }, 360);
  });
}

watch(isSearchOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : '';
});

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll);
});

onBeforeUnmount(() => {
  document.body.style.overflow = '';
  window.removeEventListener('scroll', onScroll);
  window.clearTimeout(searchButtonTimer);
});
</script>

<style module lang="scss">
@use '@/styles/tokens' as *;

.siteHeader {
  position: fixed;
  inset: 0 0 auto;
  z-index: 1030;
  background: rgba(255, 255, 255, 0.94);
  border-bottom: 1px solid rgba(47, 143, 91, 0.1);
  backdrop-filter: blur(14px);
  transition: box-shadow 0.35s ease, transform 0.35s ease;

  &--scrolled {
    box-shadow: 0 12px 30px rgba(38, 56, 51, 0.12);
  }

  &__topbar {
    padding: 14px 20px;
    border-radius: 8px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);
  }

  &__topContent,
  &__topLinks {
    display: flex;
    align-items: center;
    font-size: 15px;
    line-height: 0;
    letter-spacing: 1px;
  }

  &__navbar {
    position: relative;
    min-height: 92px;
  }

  &__brand {
    margin: 0;
    color: $primary;
    font-size: clamp(1.8rem, 8vw, 2.5rem);
    letter-spacing: 0;
  }

  &__navList {
    gap: 4px;
  }

  &__navLink {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 10px 15px;
    color: $dark;
    font-size: 16px;
    font-weight: 600;
    border-radius: 8px;
    transition: color 0.3s ease, background-color 0.3s ease;

    &::after {
      position: absolute;
      right: 15px;
      bottom: 5px;
      left: 15px;
      height: 2px;
      background: $secondary;
      border-radius: 999px;
      content: '';
      opacity: 0;
      transform: scaleX(0.4);
      transform-origin: center;
      transition: opacity 0.3s ease, transform 0.3s ease;
    }

    &:hover,
    &--active {
      color: $primary;
      background: rgba(47, 143, 91, 0.09);
    }

    &:hover::after,
    &--active::after {
      opacity: 1;
      transform: scaleX(1);
    }
  }

  &__actions {
    display: flex;
    align-items: center;
    margin: 1rem 0 1rem 1rem;
  }

  &__cartCount {
    position: absolute;
    top: -5px;
    left: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 20px;
    height: 20px;
    padding-inline: 0.25rem;
    color: $dark;
    background: $secondary;
    border-radius: 999px;
  }

  &__actionLink,
  &__actionButton {
    color: $dark;
    transition: color 0.3s ease, transform 0.3s ease, border-color 0.3s ease, background-color 0.3s ease;

    &:hover,
    &:focus-visible {
      color: $primary;
      border-color: $secondary !important;
      background: rgba(47, 143, 91, 0.06) !important;
      transform: none;
    }
  }

  @media (min-width: 992px) {
    &--scrolled {
      transform: translateY(-55px);
    }
  }

  @media (max-width: 1199.98px) {
    &__navbar {
      min-height: 74px;
    }

    :global(.navbar-collapse) {
      position: absolute;
      top: 100%;
      right: 0;
      left: 0;
      z-index: 1040;
      display: block !important;
      max-height: 0;
      padding: 0 12px;
      overflow: hidden;
      visibility: hidden;
      background: $white;
      border-top: 1px solid rgba(47, 143, 91, 0.1);
      border-bottom: 1px solid rgba(47, 143, 91, 0.1);
      box-shadow: 0 18px 36px rgba(38, 56, 51, 0.12);
      opacity: 0;
      pointer-events: none;
      transform: translateY(-6px);
      transform-origin: top center;
      transition: max-height 0.26s ease, opacity 0.2s ease, padding 0.26s ease, transform 0.26s ease,
        visibility 0s linear 0.26s;
      will-change: max-height, opacity, transform;
    }

    :global(.navbar-collapse.show) {
      max-height: min(72vh, 430px);
      padding: 10px 12px 16px;
      visibility: visible;
      opacity: 1;
      pointer-events: auto;
      transform: translateY(0);
      transition: max-height 0.26s ease, opacity 0.2s ease, padding 0.26s ease, transform 0.26s ease,
        visibility 0s;
    }

    :global(.navbar-toggler) {
      width: 44px;
      height: 38px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
      transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;

      &:hover,
      &:focus,
      &:active {
        transform: none !important;
      }
    }

    &__navLink {
      justify-content: flex-start;
      margin: 2px 0;
      padding: 12px 16px;
    }

    &__actions {
      gap: 14px;
      margin: 12px 0 0;
    }
  }

  @media (max-width: 575.98px) {
    &__navbar {
      min-height: 64px;
    }

    &__brand {
      font-size: 1.35rem;
    }

    :global(.navbar-toggler) {
      padding: 0.35rem 0.55rem !important;
    }

    &__actionButton {
      margin-right: 0 !important;
    }

    &__actionLink {
      margin-right: 0 !important;
    }
  }
}

.searchModal {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: grid;
  background: rgba(0, 0, 0, 0.58);
  backdrop-filter: blur(8px);

  &__panel {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
    background: $white;
    border-bottom: 1px solid rgba(47, 143, 91, 0.12);
  }

  &__body {
    display: flex;
    flex: 1;
    align-items: center;
    padding: 2rem 1rem;
  }

  &__content {
    width: min(900px, 100%);
    margin: 0 auto;
    padding: 24px;
    background: rgba(255, 255, 255, 0.96);
    border: 1px solid rgba(255, 255, 255, 0.32);
    border-radius: 8px;
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.28);
  }

  &__results {
    display: grid;
    gap: 12px;
    max-height: 46vh;
    margin-top: 24px;
    overflow-y: auto;
  }

  &__result {
    display: grid;
    grid-template-columns: 72px 1fr auto;
    gap: 16px;
    align-items: center;
    padding: 12px;
    color: $dark;
    background: $white;
    border: 1px solid rgba(47, 143, 91, 0.18);
    border-radius: 8px;
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

    &:hover {
      color: $dark;
      border-color: $secondary;
      box-shadow: 0 14px 32px rgba(38, 56, 51, 0.12);
      transform: translateY(-3px);
    }
  }

  &__resultImage {
    width: 72px;
    height: 72px;
    object-fit: cover;
    border-radius: 8px;
  }

  &__empty {
    padding: 24px;
    text-align: center;
    background: $white;
    border-radius: 8px;
  }

  @media (max-width: 575.98px) {
    &__header {
      padding: 0.75rem 1rem;
    }

    &__body {
      align-items: flex-start;
      padding-top: 6rem;
    }

    &__content {
      width: 100%;
      padding: 16px;
    }

    :global(.input-group) {
      display: grid !important;
      gap: 10px;
    }

    :global(.input-group > .form-control) {
      width: 100% !important;
      border-radius: 8px !important;
    }

    .searchButton {
      width: fit-content !important;
      min-width: 132px;
      border-radius: 8px !important;
      justify-self: start;
    }

    &__result {
      grid-template-columns: 56px 1fr;
      gap: 12px;
    }

    &__resultPrice {
      grid-column: 2;
    }

    &__resultImage {
      width: 56px;
      height: 56px;
    }
  }
}

.searchButton {
  position: relative;
  overflow: visible;

  &:hover,
  &:focus-visible,
  &:active {
    box-shadow: none !important;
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
    animation: search-click-border-pulse 0.36s ease-out;
  }
}

@keyframes search-click-border-pulse {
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
