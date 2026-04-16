<template>
  <PageHeader title="Cart" current="Cart" />
  <section :class="[$style.cart, 'container-fluid py-5']">
    <div class="container py-5">
      <div v-if="isCartEmpty" class="text-center bg-light rounded p-5">
        <h2>Your cart is empty</h2>
        <p class="mb-4">Choose fresh fruits and vegetables before checkout.</p>
        <RouterLink to="/shop" class="btn border-secondary rounded-pill px-4 py-3 text-primary">Start Shopping</RouterLink>
      </div>
      <template v-else>
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th scope="col">Products</th>
                <th scope="col">Name</th>
                <th scope="col">Price</th>
                <th scope="col">Quantity</th>
                <th scope="col">Total</th>
                <th scope="col">Handle</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="line in cart.lines" :key="line.product.id" :class="$style.cart__row">
                <th scope="row">
                  <img :src="line.product.image" :class="[$style.cart__image, 'img-fluid rounded-circle']" :alt="line.product.name" />
                </th>
                <td><p class="mb-0 mt-4">{{ line.product.name }}</p></td>
                <td><p class="mb-0 mt-4">${{ line.product.price.toFixed(2) }}</p></td>
                <td>
                  <div :class="[$style.cart__quantity, 'input-group quantity mt-4']">
                    <button class="btn btn-sm btn-minus rounded-circle bg-light border" type="button" :aria-label="`Decrease ${line.product.name}`" @click="cart.decrementItem(line.product.id)">
                      <i class="fa fa-minus" />
                    </button>
                    <input
                      class="form-control form-control-sm text-center border-0"
                      type="number"
                      min="1"
                      max="99"
                      :value="line.quantity"
                      :aria-label="`${line.product.name} quantity`"
                      @change="updateQuantity(line.product.id, $event)"
                    />
                    <button class="btn btn-sm btn-plus rounded-circle bg-light border" type="button" :aria-label="`Increase ${line.product.name}`" @click="cart.updateQuantity(line.product.id, line.quantity + 1)">
                      <i class="fa fa-plus" />
                    </button>
                  </div>
                </td>
                <td><p class="mb-0 mt-4">${{ line.lineTotal.toFixed(2) }}</p></td>
                <td>
                  <button class="btn btn-md rounded-circle bg-light border mt-4" type="button" :aria-label="`Remove ${line.product.name}`" @click="cart.removeItem(line.product.id)">
                    <i class="fa fa-times text-danger" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="mt-5">
          <input
            v-model="couponInput"
            :class="['border-0 border-bottom rounded me-5 py-3 mb-4', couponError && 'is-invalid']"
            type="text"
            placeholder="Coupon Code"
            :aria-invalid="Boolean(couponError)"
            aria-describedby="coupon-feedback"
            @input="clearCouponFeedback"
          />
          <button class="btn border-secondary rounded-pill px-4 py-3 text-primary" type="button" @click="handleCouponApply">Apply Coupon</button>
          <p v-if="couponError || couponMessage" id="coupon-feedback" :class="['mt-2 mb-0', couponError ? 'text-danger' : 'text-primary']">
            {{ couponError || couponMessage }}
          </p>
        </div>
      </template>

      <div class="row g-4 justify-content-end">
        <div class="col-8" />
        <div class="col-sm-8 col-md-7 col-lg-6 col-xl-4">
          <div class="bg-light rounded">
            <div class="p-4">
              <h1 class="display-6 mb-4">Cart <span class="fw-normal">Total</span></h1>
              <div class="d-flex justify-content-between mb-4">
                <h5 class="mb-0 me-4">Subtotal:</h5>
                <p class="mb-0">${{ cart.totals.subtotal.toFixed(2) }}</p>
              </div>
              <div v-if="cart.totals.discount > 0" class="d-flex justify-content-between mb-4">
                <h5 class="mb-0 me-4">Discount:</h5>
                <p class="mb-0">-${{ cart.totals.discount.toFixed(2) }}</p>
              </div>
              <div class="d-flex justify-content-between">
                <h5 class="mb-0 me-4">Shipping</h5>
                <p class="mb-0">Flat rate: ${{ cart.totals.shipping.toFixed(2) }}</p>
              </div>
              <p v-if="!isCartEmpty" class="mb-0 text-end">Shipping to Ukraine.</p>
            </div>
            <div class="py-4 mb-4 border-top border-bottom d-flex justify-content-between">
              <h5 class="mb-0 ps-4 me-4">Total</h5>
              <p class="mb-0 pe-4">${{ cart.totals.total.toFixed(2) }}</p>
            </div>
            <RouterLink to="/checkout" :class="['btn border-secondary rounded-pill px-4 py-3 text-primary text-uppercase mb-4 ms-4', isCartEmpty && 'disabled']" :aria-disabled="isCartEmpty">
              Proceed Checkout
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import PageHeader from '@/components/shared/PageHeader.vue';
import { useCartStore } from '@/stores/cart';

const cart = useCartStore();
const couponInput = ref(cart.couponCode ?? '');
const couponMessage = ref('');
const couponError = ref('');
const isCartEmpty = computed(() => cart.lines.length === 0);

function handleCouponApply() {
  const normalizedCoupon = couponInput.value.trim().toUpperCase();
  couponError.value = '';
  couponMessage.value = '';

  if (normalizedCoupon.length > 20) {
    couponError.value = 'Coupon code must be 20 characters or less.';
    return;
  }

  if (normalizedCoupon && !/^[A-Z0-9-]+$/.test(normalizedCoupon)) {
    couponError.value = 'Coupon code can only contain letters, numbers, and hyphens.';
    return;
  }

  const result = cart.applyCoupon(couponInput.value);
  if (result.ok) {
    couponMessage.value = result.message;
  } else {
    couponError.value = result.message;
  }
}

function clearCouponFeedback() {
  couponError.value = '';
  couponMessage.value = '';
}

function updateQuantity(productId: number, event: Event) {
  cart.updateQuantity(productId, Number((event.target as HTMLInputElement).value));
}

watch(() => cart.couponCode, (code) => {
  couponInput.value = code ?? '';
});
</script>

<style module lang="scss">
@use '@/styles/tokens' as *;

.cart {
  &__row {
    vertical-align: middle;
  }

  &__image {
    width: 80px;
    height: 80px;
    object-fit: cover;
  }

  &__quantity {
    width: 120px;

    input {
      min-width: 44px;
    }
  }

  @media (max-width: 575.98px) {
    :global(.table) {
      min-width: 720px;
      font-size: 0.9rem;
    }

    &__image {
      width: 64px;
      height: 64px;
    }

    :global(.mt-5) {
      display: grid;
      gap: 12px;
    }

    :global(.mt-5 > input) {
      width: 100%;
      margin-right: 0 !important;
      margin-bottom: 0 !important;
    }

    :global(.mt-5 > .btn) {
      width: fit-content;
      min-width: 150px;
    }

    :global(.justify-content-end > [class*='col-']) {
      width: 100%;
    }

    :global(.ms-4) {
      margin-left: 1rem !important;
      margin-right: 1rem;
      width: fit-content;
      max-width: calc(100% - 2rem);
      text-align: center;
    }
  }
}
</style>
