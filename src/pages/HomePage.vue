<template>
  <section :class="[$style.hero, 'container-fluid py-5 mb-5']">
    <div class="container py-5">
      <div class="row g-5 align-items-center">
        <div class="col-md-12 col-lg-7">
          <h4 class="mb-3 text-secondary">100% Organic Foods</h4>
          <h1 class="mb-5 display-3 text-primary">Organic Veggies & Fruits Foods</h1>
          <form novalidate @submit.prevent="submitHeroSearch">
            <div :class="$style.hero__searchControl">
              <input
                v-model="heroSearch"
                class="form-control border-2 border-secondary w-75 py-3 px-4 rounded-pill"
                type="search"
                placeholder="Search"
              />
              <button :class="[$style.hero__searchButton, 'btn btn-primary border-2 border-secondary py-3 px-4 position-absolute rounded-pill text-white']" type="submit">
                Submit Now
              </button>
            </div>
          </form>
        </div>
        <div class="col-md-12 col-lg-5">
          <div :class="$style.hero__slide">
            <img src="/assets/hero-img-1.png" class="img-fluid w-100 h-100 bg-secondary rounded" alt="Fresh fruits" />
            <a href="#fruits" :class="[$style.hero__slideLabel, 'btn px-4 py-2 rounded']">Fruits</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="container-fluid py-5">
    <div class="container py-5">
      <div class="row g-4">
        <div v-for="feature in features" :key="feature.title" class="col-md-6 col-lg-3">
          <article :class="[$style.feature__card, 'text-center rounded bg-light p-4 h-100']">
            <div :class="[$style.feature__icon, 'btn-square rounded-circle bg-secondary mb-5 mx-auto']">
              <i :class="`fas ${feature.icon} fa-3x text-white`" />
            </div>
            <h5>{{ feature.title }}</h5>
            <p class="mb-0">{{ feature.text }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>

  <section id="fruits" class="container-fluid py-5">
    <div class="container py-5">
      <div class="row g-4 align-items-center mb-5">
        <div class="col-lg-4 text-start">
          <h1>Our Organic Products</h1>
          <p class="mb-0 text-muted">{{ filteredOrganicProducts.length }} product{{ filteredOrganicProducts.length === 1 ? '' : 's' }} available</p>
        </div>
        <div class="col-lg-8 text-lg-end">
          <button
            v-for="filter in organicProductFilters"
            :key="filter"
            :class="[$style.productFilter, activeProductFilter === filter && $style['productFilter--active'], 'd-inline-flex m-2 py-2 px-4 rounded-pill']"
            type="button"
            :aria-pressed="activeProductFilter === filter"
            @click="activeProductFilter = filter"
          >
            {{ filter }} ({{ productCount(filter) }})
          </button>
        </div>
      </div>
      <ProductList v-if="filteredOrganicProducts.length > 0" :products="filteredOrganicProducts" />
      <div v-else :class="[$style.emptyProducts, 'text-center bg-light rounded p-5']">
        <h3>No products in {{ activeProductFilter }}</h3>
        <p class="mb-4">Choose another category or view every organic product.</p>
        <button class="btn border-secondary rounded-pill px-4 py-3 text-primary" type="button" @click="activeProductFilter = 'All Products'">View All Products</button>
      </div>
    </div>
  </section>

  <section class="container-fluid service py-5">
    <div class="container py-5">
      <div class="row g-4 justify-content-center">
        <div v-for="service in services" :key="service.title" class="col-md-6 col-lg-4">
          <article :class="[$style.service__card, 'rounded', service.border]">
            <a href="#service">
              <img :src="service.image" class="img-fluid rounded-top w-100" :alt="service.title" />
            </a>
            <div :class="[service.bg, 'rounded-bottom p-4']">
              <div :class="[$style.service__content, service.text, 'bg-light rounded p-4 text-center']">
                <h5>{{ service.title }}</h5>
                <h3 class="mb-0">{{ service.subtitle }}</h3>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>

  <section class="container-fluid py-5">
    <div class="container py-5">
      <h1 class="mb-0">Fresh Organic Vegetables</h1>
      <div class="row g-4 mt-4">
        <div v-for="product in vegetableProducts.slice(0, 4)" :key="product.id" class="col-md-6 col-lg-4 col-xl-3">
          <article :class="[$style.sellerCard, 'rounded position-relative border border-primary h-100']">
            <img :src="product.image" class="img-fluid w-100 rounded-top" :alt="product.name" />
            <div class="text-white bg-primary px-3 py-1 rounded position-absolute" style="top: 10px; right: 10px">{{ product.category }}</div>
            <div class="p-4 rounded-bottom">
              <h4>{{ product.name }}</h4>
              <p>{{ product.description }}</p>
              <div class="d-flex justify-content-between flex-lg-wrap gap-2">
                <p class="text-dark fs-5 fw-bold mb-0">${{ product.price.toFixed(2) }} / kg</p>
                <AddToCartButton :product="product" />
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>

  <section :class="[$style.banner, 'container-fluid banner bg-secondary my-5']">
    <div class="container py-5">
      <div class="row g-4 align-items-center">
        <div class="col-lg-6">
          <div class="py-4">
            <h1 class="display-3 text-white">Fresh Exotic Fruits</h1>
            <p class="fw-normal display-3 text-dark mb-4">in Our Store</p>
            <p class="mb-4 text-dark">Premium fruits selected for customers who want better quality and consistent freshness.</p>
            <RouterLink to="/shop" :class="[$style.banner__button, 'btn border-2 border-white rounded-pill text-dark py-3 px-5']">Buy</RouterLink>
          </div>
        </div>
        <div class="col-lg-6">
          <img src="/assets/baner-1.png" class="img-fluid w-100 rounded" alt="Fresh exotic fruits" />
        </div>
      </div>
    </div>
  </section>

  <section class="container-fluid py-5">
    <div class="container py-5">
      <div class="text-center mx-auto mb-5" style="max-width: 700px">
        <h1 class="display-4">Bestseller Products</h1>
        <p>Fresh picks customers return for every week.</p>
      </div>
      <div class="row g-4">
        <div v-for="product in bestSellerProducts" :key="product.id" class="col-lg-6 col-xl-4">
          <article :class="[$style.sellerCard, 'p-4 rounded bg-light h-100']">
            <div class="row align-items-center">
              <div class="col-6">
                <img :src="product.image" class="img-fluid rounded-circle w-100" :alt="product.name" />
              </div>
              <div class="col-6">
                <h5>{{ product.name }}</h5>
                <Rating :value="product.rating" />
                <h4 class="mb-3">${{ product.price.toFixed(2) }}</h4>
                <AddToCartButton :product="product" />
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>

  <section class="container-fluid py-5">
    <div class="container">
      <div class="bg-light p-5 rounded">
        <div class="row g-4 justify-content-center">
          <div v-for="counter in counters" :key="counter.label" class="col-md-6 col-lg-6 col-xl-3">
            <article :class="[$style.counter, 'bg-white rounded p-5']">
              <i :class="`fa ${counter.icon} text-secondary`" />
              <h4>{{ counter.label }}</h4>
              <h1>{{ counter.value }}</h1>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import AddToCartButton from '@/components/product/AddToCartButton.vue';
import ProductList from '@/components/product/ProductList.vue';
import Rating from '@/components/shared/Rating.vue';
import { bestSellerProducts, products, vegetableProducts, type ProductCategory } from '@/data/products';

type OrganicProductFilter = 'All Products' | ProductCategory;

const router = useRouter();
const heroSearch = ref('');
const activeProductFilter = ref<OrganicProductFilter>('All Products');
const organicProductFilters: OrganicProductFilter[] = ['All Products', 'Vegetables', 'Fruits', 'Bread', 'Meat'];

const features = [
  { icon: 'fa-car-side', title: 'Free Shipping', text: 'Free on order over $300' },
  { icon: 'fa-user-shield', title: 'Security Payment', text: '100% security payment' },
  { icon: 'fa-exchange-alt', title: '30 Day Return', text: '30 day money guarantee' },
  { icon: 'fa-phone-alt', title: '24/7 Support', text: 'Support every time fast' },
];

const services = [
  { image: '/assets/featur-1.jpg', title: 'Fresh Apples', subtitle: '20% OFF', border: 'border-secondary', bg: 'bg-secondary', text: 'text-white' },
  { image: '/assets/featur-2.jpg', title: 'Tasty Fruits', subtitle: 'Free delivery', border: 'border-dark', bg: 'bg-dark', text: 'text-primary' },
  { image: '/assets/featur-3.jpg', title: 'Exotic Vegetable', subtitle: 'Discount 30$', border: 'border-primary', bg: 'bg-primary', text: 'text-white' },
];

const counters = [
  { icon: 'fa-users', label: 'Satisfied Customers', value: '1963' },
  { icon: 'fa-users', label: 'Quality of Service', value: '99%' },
  { icon: 'fa-certificate', label: 'Quality Certificates', value: '33' },
  { icon: 'fa-box', label: 'Available Products', value: '789' },
];

const filteredOrganicProducts = computed(() =>
  activeProductFilter.value === 'All Products'
    ? products
    : products.filter((product) => product.category === activeProductFilter.value),
);

function productCount(filter: OrganicProductFilter) {
  return filter === 'All Products' ? products.length : products.filter((product) => product.category === filter).length;
}

function submitHeroSearch() {
  const searchTerm = heroSearch.value.trim();

  if (!searchTerm) {
    return;
  }

  router.push({ path: '/shop', query: { search: searchTerm } });
}
</script>

<style module lang="scss">
@use '@/styles/tokens' as *;

.hero {
  margin-top: 152px;
  background:
    linear-gradient(90deg, rgba(246, 250, 247, 0.96) 0%, rgba(246, 250, 247, 0.72) 48%, rgba(255, 255, 255, 0.36) 100%),
    url('/assets/hero-img.jpg');
  background-position: center center;
  background-repeat: no-repeat;
  background-size: cover;

  @media (max-width: 992px) {
    margin-top: 74px;
  }

  &__searchButton {
    top: 0;
    right: 25%;
    bottom: 0;
    min-width: 165px;

    &:hover,
    &:focus-visible {
      background: $secondary !important;
      border-color: $secondary !important;
      box-shadow: none !important;
      transform: none !important;
    }
  }

  &__searchControl {
    position: relative;
    max-width: 640px;

    input {
      min-height: 58px;
      box-shadow: 0 16px 36px rgba(38, 56, 51, 0.1);
    }
  }

  &__slide {
    position: relative;
    overflow: hidden;
    border-radius: 8px;
    @include professional-hover(-4px);

    img {
      aspect-ratio: 4 / 3;
      object-fit: contain;
      transition: transform 0.55s ease, filter 0.55s ease;
    }

    &:hover img {
      transform: scale(1.05);
      filter: saturate(1.08) contrast(1.04);
    }
  }

  &__slideLabel {
    position: absolute;
    top: 50%;
    left: 50%;
    color: $white;
    font-size: 25px;
    background: rgba(255, 122, 89, 0.82);
    transform: translate(-50%, -50%);
    transition: background-color 0.28s ease, transform 0.28s ease;
  }

  @media (max-width: 575.98px) {
    margin-top: 64px;
    margin-bottom: 0 !important;

    :global(.container) {
      padding-top: 1.5rem !important;
      padding-bottom: 1.5rem !important;
    }

    h4 {
      font-size: 0.95rem;
    }

    h1 {
      margin-bottom: 1.5rem !important;
    }

    &__searchControl {
      display: block;
    }

    &__searchControl input {
      display: block;
      width: 100% !important;
      min-height: 52px;
      padding-right: 10.5rem !important;
      border-radius: 999px !important;
    }

    &__searchButton {
      position: absolute !important;
      top: 0;
      right: 0;
      bottom: 0;
      width: auto;
      min-width: 150px;
      min-height: 52px;
      border-radius: 999px !important;
    }

    &__slide {
      margin-top: 0.75rem;
    }

    &__slideLabel {
      font-size: 1rem;
    }
  }
}

.feature {
  &__card {
    border: 1px solid rgba(47, 143, 91, 0.12);
    @include professional-hover(-5px);
  }

  &__icon {
    position: relative;
    width: 120px;
    height: 120px;

    &::after {
      position: absolute;
      bottom: -10px;
      width: 35px;
      height: 35px;
      background: $secondary;
      content: '';
      transform: rotate(45deg);
      transition: transform 0.28s ease;
    }
  }

  @media (max-width: 575.98px) {
    &__card {
      padding: 1.2rem !important;
    }

    &__icon {
      width: 70px;
      height: 70px;
      margin-bottom: 1.6rem !important;

      i {
        font-size: 1.6rem !important;
      }

      &::after {
        bottom: -7px;
        width: 22px;
        height: 22px;
      }
    }
  }
}

.service {
  &__card {
    overflow: hidden;
    border-width: 1px !important;
    @include professional-hover(-6px);

    img {
      transition: transform 0.55s ease, filter 0.55s ease;
    }

    &:hover img {
      transform: scale(1.06);
      filter: saturate(1.08) contrast(1.04);
    }
  }

  &__content {
    position: relative;
    top: -50%;
    left: 50%;
    width: 250px;
    height: 130px;
    transform: translate(-50%, -50%);
    transition: transform 0.28s ease;
  }

  @media (max-width: 575.98px) {
    &__card {
      img {
        aspect-ratio: 4 / 3;
        object-fit: cover;
      }
    }

    &__content {
      position: static;
      width: min(220px, 100%);
      height: auto;
      margin: 0 auto;
      transform: none;
    }
  }
}

.banner__button:hover {
  background: $primary;
}

.productFilter {
  display: inline-flex;
  min-width: 130px;
  justify-content: center;
  color: $dark;
  background: $light;
  border: 0;
  transition: color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;

  &:hover {
    color: $white;
    background: $primary;
    box-shadow: 0 10px 24px rgba(38, 56, 51, 0.12);
    transform: none;
  }

  &--active {
    color: $white;
    background: $primary;
  }

  @media (max-width: 575.98px) {
    min-width: 0;
    margin: 0.25rem !important;
    padding: 0.5rem 0.75rem !important;
    font-size: 0.82rem;
    flex: 0 1 auto;
  }
}

.emptyProducts {
  border: 1px dashed rgba(47, 143, 91, 0.35);
}

.sellerCard {
  @include professional-hover(-5px);

  img {
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }

  @media (max-width: 575.98px) {
    :global(.p-4) {
      padding: 1rem !important;
    }

    h4,
    h5 {
      font-size: 1rem;
    }

    :global(.row.align-items-center) {
      --bs-gutter-x: 1rem;
    }

    :global(.rounded-circle) {
      aspect-ratio: 1 / 1;
      object-fit: cover;
    }
  }
}

.counter {
  height: 100%;
  text-align: center;
  border: 1px solid rgba(47, 143, 91, 0.1);
  box-shadow: 0 12px 30px rgba(38, 56, 51, 0.06);
  @include professional-hover(-5px);

  i {
    margin-bottom: 25px;
    font-size: 60px;
    transition: transform 0.28s ease;
  }

  h4 {
    color: $primary;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  @media (max-width: 575.98px) {
    padding: 1.5rem !important;

    i {
      margin-bottom: 0.9rem;
      font-size: 2rem;
    }

    h4 {
      font-size: 0.85rem;
    }

    h1 {
      font-size: 1.8rem;
    }
  }
}

@media (max-width: 575.98px) {
  :global(#fruits .col-lg-8) {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }
}
</style>
