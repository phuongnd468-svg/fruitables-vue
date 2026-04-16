<template>
  <PageHeader title="Shop" current="Shop" />
  <section :class="[$style.shop, 'container-fluid fruite py-5']">
    <div class="container py-5">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <h1 class="mb-0">Fresh fruits shop</h1>
        <button v-if="hasActiveFilters" class="btn border-secondary rounded-pill px-4 text-primary" type="button" @click="clearAllFilters">Reset Filters</button>
      </div>
      <div class="row g-4">
        <aside class="col-lg-3">
          <div class="row g-4">
            <div class="col-lg-12">
              <form class="input-group w-100 mx-auto d-flex" novalidate @submit.prevent="submitSearch">
                <input
                  v-model="searchInput"
                  type="search"
                  class="form-control p-3"
                  placeholder="Search products"
                />
                <button
                  :class="['input-group-text p-3 btn btn-primary text-white', $style.shop__searchButton, isSearchButtonClicked && $style['shop__searchButton--clicked']]"
                  type="submit"
                  aria-label="Search products"
                >
                  <i class="fa fa-search" />
                </button>
              </form>
            </div>
            <div class="col-lg-12">
              <div :class="$style.shop__filterPanel">
                <h4>Categories</h4>
                <button
                  v-for="category in categoryFilters"
                  :key="category"
                  :class="[$style.shop__categoryLine, activeCategory === category && $style['shop__categoryLine--active']]"
                  type="button"
                  :aria-pressed="activeCategory === category"
                  @click="selectCategory(category)"
                >
                  <span><i class="fas fa-apple-alt me-2" />{{ category }}</span>
                  <span>({{ categoryCounts[category] ?? 0 }})</span>
                </button>
              </div>
            </div>
            <div class="col-lg-12">
              <div :class="$style.shop__filterPanel">
                <h4 class="mb-2">Price</h4>
                <input
                  :class="[$style.shop__range, !isPriceFilterActive && $style['shop__range--inactive']]"
                  type="range"
                  min="0"
                  :max="maxProductPrice"
                  step="1"
                  :value="activeMaxPrice"
                  aria-label="Maximum product price"
                  @input="changeMaxPrice(Number(($event.target as HTMLInputElement).value))"
                />
                <output :class="[$style.shop__priceValue, !isPriceFilterActive && $style['shop__priceValue--inactive'], 'mt-2']">
                  <span>$0</span>
                  <span>{{ isPriceFilterActive ? `Up to $${activeMaxPrice.toFixed(2)}` : 'All prices' }}</span>
                </output>
              </div>
            </div>
            <div class="col-lg-12">
              <h4>Featured products</h4>
              <div v-for="product in products.slice(0, 3)" :key="product.id" class="d-flex align-items-center justify-content-start mb-3">
                <div class="rounded me-4" style="width: 100px; height: 100px">
                  <img :src="product.image" class="img-fluid rounded" :alt="product.name" />
                </div>
                <div>
                  <h6 class="mb-2">{{ product.name }}</h6>
                  <Rating :value="product.rating" />
                  <div class="d-flex mb-2">
                    <h5 class="fw-bold me-2">${{ product.price.toFixed(2) }}</h5>
                    <h5 class="text-danger text-decoration-line-through">$11.99</h5>
                  </div>
                </div>
              </div>
              <a href="#view-more" class="btn border border-secondary rounded-pill px-4 py-3 text-primary w-100">View More</a>
            </div>
            <div class="col-lg-12">
              <div class="position-relative">
                <img src="/assets/banner-fruits.jpg" class="img-fluid w-100 rounded" alt="Fresh fruits banner" />
                <div class="position-absolute" style="top: 50%; right: 10px; transform: translateY(-50%)">
                  <h3 class="text-secondary fw-bold">Fresh<br />Fruits<br />Banner</h3>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div class="col-lg-9">
          <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
            <div>
              <h4 class="mb-1">{{ hasSearch ? `Search results for &quot;${searchQuery}&quot;` : 'All products' }}</h4>
              <p class="mb-0 text-muted">
                {{ filteredProducts.length }} product{{ filteredProducts.length === 1 ? '' : 's' }} found<span v-if="filteredProducts.length > 0">, showing {{ pageStart }}-{{ pageEnd }}</span>
              </p>
            </div>
            <div :class="$style.shop__filterSummary">
              <span v-if="hasSearch" :class="$style.shop__filterBadge">Search: {{ searchQuery }}</span>
              <span v-if="hasCategoryFilter" :class="$style.shop__filterBadge">Category: {{ activeCategory }}</span>
              <span v-if="hasPriceFilter" :class="$style.shop__filterBadge">Price: up to ${{ activeMaxPrice.toFixed(2) }}</span>
            </div>
            <button v-if="hasSearch" class="btn border-secondary rounded-pill px-4 text-primary" type="button" @click="clearSearch">Clear Search</button>
          </div>
          <div class="row g-4 justify-content-center">
            <div v-for="product in pageProducts" :key="product.id" class="col-md-6 col-lg-6 col-xl-4">
              <ProductCard :product="product" />
            </div>
            <div v-if="pageProducts.length === 0" class="col-12">
              <div class="text-center bg-light rounded p-5">
                <h3>No products matched your search</h3>
                <p class="mb-4">Try apple, banana, tomato, broccoli, grapes, fruits, or vegetables.</p>
                <button class="btn border-secondary rounded-pill px-4 py-3 text-primary" type="button" @click="clearAllFilters">View All Products</button>
              </div>
            </div>
            <div v-if="filteredProducts.length > productsPerPage" class="col-12">
              <nav :class="[$style.shop__pagination, 'pagination d-flex justify-content-center mt-5']" aria-label="Product pagination">
                <button type="button" aria-label="Previous page" :disabled="currentPage === 1" @click="goToPage(currentPage - 1)">&laquo;</button>
                <button v-for="page in totalPages" :key="page" type="button" :aria-current="page === currentPage ? 'page' : undefined" @click="goToPage(page)">
                  {{ page }}
                </button>
                <button type="button" aria-label="Next page" :disabled="currentPage === totalPages" @click="goToPage(currentPage + 1)">&raquo;</button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import ProductCard from '@/components/product/ProductCard.vue';
import PageHeader from '@/components/shared/PageHeader.vue';
import Rating from '@/components/shared/Rating.vue';
import { products, type ProductCategory } from '@/data/products';
import { searchProducts } from '@/utils/productSearch';

type CategoryFilter = 'All' | ProductCategory;

const route = useRoute();
const router = useRouter();
const productsPerPage = 6;
const categoryFilters: CategoryFilter[] = ['All', 'Fruits', 'Vegetables', 'Bread', 'Meat'];
const maxProductPrice = Math.ceil(Math.max(...products.map((product) => product.price)));
const searchInput = ref('');
const isSearchButtonClicked = ref(false);
let searchButtonTimer: number | undefined;

const searchQuery = computed(() => String(route.query.search ?? ''));
const activeCategory = computed<CategoryFilter>(() => (categoryFilters.includes(route.query.category as CategoryFilter) ? (route.query.category as CategoryFilter) : 'All'));
const activeMaxPrice = computed(() => {
  const parsedValue = Number(route.query.maxPrice);
  return Number.isFinite(parsedValue) ? Math.min(Math.max(parsedValue, 0), maxProductPrice) : 0;
});
const requestedPage = computed(() => Number(route.query.page ?? '1'));
const isPriceFilterActive = computed(() => route.query.maxPrice !== undefined && activeMaxPrice.value > 0);
const searchedProducts = computed(() => searchProducts(products, searchQuery.value));
const filteredProducts = computed(() =>
  searchedProducts.value.filter((product) => {
    const matchesCategory = activeCategory.value === 'All' || product.category === activeCategory.value;
    const matchesPrice = !isPriceFilterActive.value || product.price <= activeMaxPrice.value;
    return matchesCategory && matchesPrice;
  }),
);
const categoryCounts = computed(() =>
  categoryFilters.reduce<Record<string, number>>((counts, category) => {
    const productsInPriceRange = searchedProducts.value.filter((product) => !isPriceFilterActive.value || product.price <= activeMaxPrice.value);
    counts[category] = category === 'All' ? productsInPriceRange.length : productsInPriceRange.filter((product) => product.category === category).length;
    return counts;
  }, {}),
);
const totalPages = computed(() => Math.max(1, Math.ceil(filteredProducts.value.length / productsPerPage)));
const currentPage = computed(() => (Number.isInteger(requestedPage.value) ? Math.min(Math.max(requestedPage.value, 1), totalPages.value) : 1));
const pageProducts = computed(() => filteredProducts.value.slice((currentPage.value - 1) * productsPerPage, currentPage.value * productsPerPage));
const pageStart = computed(() => (filteredProducts.value.length === 0 ? 0 : (currentPage.value - 1) * productsPerPage + 1));
const pageEnd = computed(() => Math.min(currentPage.value * productsPerPage, filteredProducts.value.length));
const hasSearch = computed(() => searchQuery.value.trim().length > 0);
const hasCategoryFilter = computed(() => activeCategory.value !== 'All');
const hasPriceFilter = computed(() => isPriceFilterActive.value);
const hasActiveFilters = computed(() => hasSearch.value || hasCategoryFilter.value || hasPriceFilter.value);

function updateShopParams(nextValues: { category?: CategoryFilter; maxPrice?: number; page?: number; search?: string }) {
  const nextQuery: Record<string, string> = {};
  Object.entries(route.query).forEach(([key, value]) => {
    if (typeof value === 'string') {
      nextQuery[key] = value;
    }
  });

  if (nextValues.search !== undefined) {
    nextValues.search ? (nextQuery.search = nextValues.search) : delete nextQuery.search;
  }

  if (nextValues.page !== undefined && nextValues.page > 1) {
    nextQuery.page = String(nextValues.page);
  } else {
    delete nextQuery.page;
  }

  if (nextValues.category !== undefined) {
    nextValues.category === 'All' ? delete nextQuery.category : (nextQuery.category = nextValues.category);
  }

  if (nextValues.maxPrice !== undefined) {
    nextValues.maxPrice <= 0 ? delete nextQuery.maxPrice : (nextQuery.maxPrice = String(Math.min(nextValues.maxPrice, maxProductPrice)));
  }

  router.push({ path: '/shop', query: nextQuery });
}

function submitSearch() {
  triggerSearchButtonPulse();
  const nextSearch = searchInput.value.trim();

  updateShopParams({ search: nextSearch, page: 1 });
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

function clearSearch() {
  searchInput.value = '';
  updateShopParams({ search: '', page: 1 });
}

function clearAllFilters() {
  searchInput.value = '';
  router.push({ path: '/shop' });
}

function selectCategory(category: CategoryFilter) {
  updateShopParams({ category, page: 1 });
}

function changeMaxPrice(maxPrice: number) {
  updateShopParams({ maxPrice, page: 1 });
}

function goToPage(page: number) {
  updateShopParams({ page });
}

watch(searchQuery, (value) => {
  searchInput.value = value;
}, { immediate: true });

watch(currentPage, (value) => {
  if (requestedPage.value !== value) {
    updateShopParams({ page: value });
  }
});

onBeforeUnmount(() => {
  window.clearTimeout(searchButtonTimer);
});
</script>

<style module lang="scss">
@use '@/styles/tokens' as *;

.shop {
  &__searchButton {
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

  &__filterPanel {
    padding: 24px;
    background: $white;
    border: 1px solid rgba(47, 143, 91, 0.12);
    border-radius: 8px;
    box-shadow: 0 12px 30px rgba(38, 56, 51, 0.06);
  }

  &__categoryLine {
    display: flex;
    justify-content: space-between;
    width: 100%;
    padding: 10px 0;
    color: $dark;
    background: transparent;
    border: 0;
    transition: color 0.2s ease, transform 0.2s ease;

    &:hover,
    &--active {
      color: $primary;
      transform: none;
    }
  }

  &__range {
    width: 100%;
    accent-color: $primary;

    &--inactive {
      accent-color: $secondary;
    }
  }

  &__priceValue {
    display: flex;
    justify-content: space-between;
    color: $primary;

    &--inactive {
      color: $dark;
    }
  }

  &__filterSummary {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  &__filterBadge {
    padding: 6px 12px;
    color: $dark;
    background: rgba(255, 122, 89, 0.14);
    border-radius: 999px;
  }

  &__pagination {
    gap: 8px;

    button {
      min-width: 42px;
      height: 42px;
      color: $dark;
      background: $white;
      border: 1px solid $secondary;
      border-radius: 8px;
      transition: color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;

      &:hover,
      &[aria-current='page'] {
        color: $white;
        background: $primary;
        border-color: $primary;
        transform: none;
      }

      &:disabled {
        opacity: 0.5;
        transform: none;
      }
    }
  }

  @media (max-width: 575.98px) {
    :global(.input-group) {
      display: grid !important;
      gap: 10px;
    }

    :global(.input-group > .form-control) {
      width: 100% !important;
      border-radius: 8px !important;
    }

    &__searchButton {
      width: fit-content !important;
      min-width: 54px;
      border-radius: 8px !important;
      justify-self: start;
    }

    &__filterPanel {
      padding: 1rem;
    }

    &__categoryLine {
      padding: 0.65rem 0;
      font-size: 0.92rem;
    }

    &__filterSummary {
      width: 100%;
    }

    &__filterBadge {
      max-width: 100%;
      overflow-wrap: anywhere;
      font-size: 0.82rem;
    }

    &__pagination {
      flex-wrap: wrap;

      button {
        min-width: 38px;
        height: 38px;

        &:hover,
        &[aria-current='page'] {
          transform: none;
        }
      }
    }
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
