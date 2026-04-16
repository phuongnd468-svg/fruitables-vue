<template>
  <footer :class="[$style.footer, 'container-fluid bg-dark text-white-50 footer pt-5 mt-5']">
    <div class="container py-5">
      <div class="pb-4 mb-4 border-bottom border-secondary">
        <div class="row g-4">
          <div class="col-lg-3">
            <RouterLink to="/">
              <h1 class="text-primary mb-0">Fruitables</h1>
              <p class="text-secondary mb-0">Fresh products</p>
            </RouterLink>
          </div>
          <div class="col-lg-6">
            <form class="mx-auto" novalidate @submit.prevent="submitNewsletter">
              <div :class="$style.footer__newsletterControl">
                <input
                  v-model="newsletterEmail"
                  :class="['form-control border-0 w-100 py-3 px-4 rounded-pill', newsletterError && 'is-invalid']"
                  type="email"
                  placeholder="Your Email"
                  :aria-invalid="Boolean(newsletterError)"
                  aria-describedby="newsletter-feedback"
                  @input="clearNewsletterFeedback"
                />
                <button :class="[$style.footer__newsletterButton, 'btn btn-primary border-0 py-3 px-4 position-absolute rounded-pill text-white']" type="submit">
                  Subscribe Now
                </button>
              </div>
              <div
                v-if="newsletterError || newsletterMessage"
                id="newsletter-feedback"
                :class="[newsletterError ? 'invalid-feedback' : 'valid-feedback', 'd-block mt-2']"
              >
                {{ newsletterError || newsletterMessage }}
              </div>
            </form>
          </div>
          <div class="col-lg-3">
            <div class="d-flex justify-content-end pt-3">
              <a v-for="icon in socialIcons" :key="icon" class="btn btn-outline-secondary me-2 btn-md-square rounded-circle" :href="`#${icon}`">
                <i :class="`fab fa-${icon}`" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="row g-5">
        <div class="col-lg-3 col-md-6">
          <h4 class="text-light mb-3">Why People Like us</h4>
          <p class="mb-4">Fresh produce, careful packing, and friendly support for customers who want better food every day.</p>
          <RouterLink to="/about" class="btn border-secondary py-2 px-4 rounded-pill text-primary">Read More</RouterLink>
        </div>
        <div class="col-lg-3 col-md-6">
          <h4 class="text-light mb-3">Shop Info</h4>
          <RouterLink v-for="link in shopLinks" :key="link.path" :class="$style.footer__link" :to="link.path">{{ link.title }}</RouterLink>
        </div>
        <div class="col-lg-3 col-md-6">
          <h4 class="text-light mb-3">Account</h4>
          <RouterLink v-for="link in accountLinks" :key="link.path" :class="$style.footer__link" :to="link.path">{{ link.title }}</RouterLink>
        </div>
        <div class="col-lg-3 col-md-6">
          <h4 class="text-light mb-3">Contact</h4>
          <p>Address: Binh Dong ward, Ho Chi Minh, Viet Nam</p>
          <p>Email: Example@gmail.com</p>
          <p>Phone: +0123 4567 8910</p>
          <p>Payment Accepted</p>
          <img src="/assets/payment.png" class="img-fluid" alt="Accepted payment methods" />
        </div>
      </div>
    </div>
  </footer>
  <div class="container-fluid copyright bg-dark py-4">
    <div class="container">
      <div class="row">
        <div :class="[$style.footer__copy, 'col-md-6 text-center text-md-start mb-3 mb-md-0']">
          <span><i class="fas fa-copyright text-light me-2" />Fruitables, All right reserved.</span>
        </div>
        <div :class="[$style.footer__copy, 'col-md-6 my-auto text-center text-md-end']">Designed by Phuong Nguyen</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { accountPages, shopInfoPages } from '@/data/footerPages';
import { validateEmailField } from '@/utils/validation';

const socialIcons = ['twitter', 'facebook-f', 'youtube', 'linkedin-in'];
const shopLinks = [...shopInfoPages, { title: 'Contact Us', path: '/contact' }];
const accountLinks = [...accountPages.slice(0, 2), { title: 'Shopping Cart', path: '/cart' }, ...accountPages.slice(2)];
const newsletterEmail = ref('');
const newsletterError = ref('');
const newsletterMessage = ref('');

function clearNewsletterFeedback() {
  newsletterError.value = '';
  newsletterMessage.value = '';
}

function submitNewsletter() {
  newsletterError.value = validateEmailField(newsletterEmail.value);
  newsletterMessage.value = '';

  if (newsletterError.value) {
    return;
  }

  newsletterMessage.value = 'Thanks for subscribing to Fruitables updates.';
  newsletterEmail.value = '';
}
</script>

<style module lang="scss">
@use '@/styles/tokens' as *;

.footer {
  background:
    linear-gradient(135deg, rgba(47, 143, 91, 0.16), transparent 42%),
    $dark !important;

  &__newsletterControl {
    position: relative;

    input {
      min-height: 58px;
      box-shadow: 0 16px 36px rgba(12, 24, 20, 0.14);
    }
  }

  &__newsletterButton {
    top: 0;
    right: 0;
    bottom: 0;
    min-width: 180px;

    &:hover,
    &:focus-visible {
      background: $secondary !important;
      border-color: $secondary !important;
      box-shadow: none !important;
      transform: none !important;
    }
  }

  &__link {
    display: block;
    color: rgba(255, 255, 255, 0.62);
    line-height: 35px;
    transition: color 0.3s ease, transform 0.3s ease;

    &:hover {
      color: $secondary !important;
      transform: translateX(3px);
    }
  }

  &__copy {
    color: rgba(255, 255, 255, 0.75);
  }

  @media (max-width: 575.98px) {
    text-align: left;

    &__newsletterControl {
      display: grid;
      gap: 10px;

      input {
        display: block;
        width: 100% !important;
        min-height: 52px;
      }
    }

    &__newsletterButton {
      position: static !important;
      width: fit-content;
      min-width: 170px;
      justify-self: start;
    }

    :global(.d-flex.justify-content-end) {
      justify-content: flex-start !important;
      flex-wrap: wrap;
      gap: 8px;
    }

    :global(.btn-md-square) {
      margin-right: 0 !important;
    }

    h1 {
      font-size: 1.8rem;
    }
  }
}
</style>
