<template>
  <PageHeader title="Checkout" current="Checkout" />
  <section class="container-fluid py-5">
    <div class="container py-5">
      <h1 class="mb-4">Billing details</h1>
      <div v-if="orderMessage" class="alert alert-success" role="status">{{ orderMessage }}</div>
      <div v-if="isCartEmpty" class="text-center bg-light rounded p-5">
        <h2>{{ orderMessage ? 'Thank you for your order' : 'Your cart is empty' }}</h2>
        <p class="mb-4">{{ orderMessage ? 'Your cart is ready for a new order.' : 'Add products to your cart before checkout.' }}</p>
        <RouterLink to="/shop" class="btn border-secondary rounded-pill px-4 py-3 text-primary">Continue Shopping</RouterLink>
      </div>
      <form v-else novalidate @submit.prevent="handlePlaceOrder">
        <div class="row g-5">
          <div class="col-md-12 col-lg-6 col-xl-7">
            <div class="row">
              <div v-for="field in billingFields.slice(0, 2)" :key="field.id" class="col-md-12 col-lg-6">
                <label class="form-label" :for="field.id">{{ field.label }}</label>
                <input
                  :id="field.id"
                  v-model="formValues[field.id]"
                  :name="field.id"
                  :class="['form-control', formErrors[field.id] && 'is-invalid']"
                  :type="field.type"
                  :required="field.required"
                  :aria-invalid="Boolean(formErrors[field.id])"
                  :aria-describedby="`${field.id}-error`"
                  @input="clearFieldError(field.id)"
                />
                <div v-if="formErrors[field.id]" :id="`${field.id}-error`" class="invalid-feedback d-block">{{ formErrors[field.id] }}</div>
              </div>
            </div>
            <div v-for="field in billingFields.slice(2)" :key="field.id" class="form-item mt-3">
              <label class="form-label" :for="field.id">{{ field.label }}</label>
              <input
                :id="field.id"
                v-model="formValues[field.id]"
                :name="field.id"
                :class="['form-control', formErrors[field.id] && 'is-invalid']"
                :type="field.type"
                :required="field.required"
                :aria-invalid="Boolean(formErrors[field.id])"
                :aria-describedby="`${field.id}-error`"
                @input="clearFieldError(field.id)"
              />
              <div v-if="formErrors[field.id]" :id="`${field.id}-error`" class="invalid-feedback d-block">{{ formErrors[field.id] }}</div>
            </div>
            <div class="form-check my-3">
              <input id="account" class="form-check-input" type="checkbox" />
              <label class="form-check-label" for="account">Create an account?</label>
            </div>
            <div class="form-check my-3">
              <input id="ship-different" class="form-check-input" type="checkbox" />
              <label class="form-check-label" for="ship-different">Ship to a different address?</label>
            </div>
            <textarea
              v-model="formValues.notes"
              :class="['form-control', formErrors.notes && 'is-invalid']"
              rows="5"
              name="notes"
              placeholder="Order Notes (Optional)"
              :aria-invalid="Boolean(formErrors.notes)"
              aria-describedby="notes-error"
              @input="clearFieldError('notes')"
            />
            <div v-if="formErrors.notes" id="notes-error" class="invalid-feedback d-block">{{ formErrors.notes }}</div>
          </div>
          <div class="col-md-12 col-lg-6 col-xl-5">
            <div class="table-responsive">
              <table class="table">
                <thead>
                  <tr>
                    <th scope="col">Products</th>
                    <th scope="col">Name</th>
                    <th scope="col">Price</th>
                    <th scope="col">Quantity</th>
                    <th scope="col">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="line in cart.lines" :key="line.product.id">
                    <th scope="row">
                      <img :src="line.product.image" class="img-fluid rounded-circle" style="width: 80px; height: 80px; object-fit: cover" :alt="line.product.name" />
                    </th>
                    <td>{{ line.product.name }}</td>
                    <td>${{ line.product.price.toFixed(2) }}</td>
                    <td>{{ line.quantity }}</td>
                    <td>${{ line.lineTotal.toFixed(2) }}</td>
                  </tr>
                  <tr>
                    <th scope="row" />
                    <td class="py-4"><p class="mb-0 text-dark py-3">Subtotal</p></td>
                    <td class="py-4" />
                    <td class="py-4" />
                    <td class="py-4"><p class="mb-0 text-dark py-3">${{ cart.totals.subtotal.toFixed(2) }}</p></td>
                  </tr>
                  <tr v-if="cart.totals.discount > 0">
                    <th scope="row" />
                    <td class="py-4"><p class="mb-0 text-dark py-3">Discount</p></td>
                    <td class="py-4" />
                    <td class="py-4" />
                    <td class="py-4"><p class="mb-0 text-dark py-3">-${{ cart.totals.discount.toFixed(2) }}</p></td>
                  </tr>
                  <tr>
                    <th scope="row" />
                    <td class="py-4"><p class="mb-0 text-dark py-3">Shipping</p></td>
                    <td colspan="3" class="py-4"><p class="mb-0 text-dark py-3">Flat rate: ${{ cart.totals.shipping.toFixed(2) }}</p></td>
                  </tr>
                  <tr>
                    <th scope="row" />
                    <td class="py-4"><p class="mb-0 text-dark text-uppercase py-3">Total</p></td>
                    <td class="py-4" />
                    <td class="py-4" />
                    <td class="py-4"><div class="py-3 border-bottom border-top"><p class="mb-0 text-dark">${{ cart.totals.total.toFixed(2) }}</p></div></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div v-for="method in paymentMethods" :key="method" class="form-check text-start my-3">
              <input :id="method" v-model="paymentMethod" name="payment" class="form-check-input bg-primary border-0" type="radio" :value="method" />
              <label class="form-check-label" :for="method">{{ method }}</label>
            </div>
            <button class="btn border-secondary py-3 px-4 text-uppercase w-100 text-primary" type="submit">Place Order</button>
          </div>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import PageHeader from '@/components/shared/PageHeader.vue';
import { useCartStore } from '@/stores/cart';
import { isBlank, isValidEmail, isValidPhone, isValidPostcode } from '@/utils/validation';

const billingFields = [
  { label: 'First Name', id: 'firstName', type: 'text', required: true },
  { label: 'Last Name', id: 'lastName', type: 'text', required: true },
  { label: 'Company Name', id: 'company', type: 'text', required: false },
  { label: 'Address', id: 'address', type: 'text', required: true },
  { label: 'Town/City', id: 'city', type: 'text', required: true },
  { label: 'Country', id: 'country', type: 'text', required: true },
  { label: 'Postcode/Zip', id: 'postcode', type: 'text', required: true },
  { label: 'Mobile', id: 'mobile', type: 'tel', required: true },
  { label: 'Email Address', id: 'email', type: 'email', required: true },
] as const;

type BillingFieldId = (typeof billingFields)[number]['id'] | 'notes';
type BillingFormValues = Record<BillingFieldId, string>;
type BillingFormErrors = Partial<Record<BillingFieldId, string>>;

const paymentMethods = ['Direct Bank Transfer', 'Check Payments', 'Cash On Delivery', 'Paypal'];
const cart = useCartStore();
const paymentMethod = ref(paymentMethods[0]);
const orderMessage = ref('');
const isCartEmpty = computed(() => cart.lines.length === 0);
const formValues = reactive<BillingFormValues>({
  firstName: '',
  lastName: '',
  company: '',
  address: '',
  city: '',
  country: '',
  postcode: '',
  mobile: '',
  email: '',
  notes: '',
});
const formErrors = reactive<BillingFormErrors>({});

function validateBillingForm() {
  const errors: BillingFormErrors = {};

  billingFields.forEach((field) => {
    const value = formValues[field.id].trim();

    if (field.required && isBlank(value)) {
      errors[field.id] = `Please enter ${field.label.toLowerCase()}.`;
      return;
    }

    if (!value) {
      return;
    }

    if (value.length > 80) {
      errors[field.id] = `${field.label} must be 80 characters or less.`;
      return;
    }

    if (field.id === 'email' && !isValidEmail(value)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (field.id === 'mobile' && !isValidPhone(value)) {
      errors.mobile = 'Please enter a valid phone number.';
    }

    if (field.id === 'postcode' && !isValidPostcode(value)) {
      errors.postcode = 'Please enter a valid postcode or ZIP.';
    }
  });

  if (formValues.notes.trim().length > 300) {
    errors.notes = 'Order notes must be 300 characters or less.';
  }

  return errors;
}

function clearFieldError(field: BillingFieldId) {
  delete formErrors[field];
  orderMessage.value = '';
}

function resetBillingForm() {
  Object.keys(formValues).forEach((field) => {
    formValues[field as BillingFieldId] = '';
  });
}

function handlePlaceOrder(event: Event) {
  if (isCartEmpty.value) {
    orderMessage.value = 'Your cart is empty. Add products before placing an order.';
    return;
  }

  const form = event.currentTarget as HTMLFormElement;
  const errors = validateBillingForm();
  Object.keys(formErrors).forEach((field) => delete formErrors[field as BillingFieldId]);
  Object.assign(formErrors, errors);

  if (Object.keys(errors).length > 0) {
    return;
  }

  const orderId = `FRU-${Date.now().toString().slice(-6)}`;
  orderMessage.value = `Order ${orderId} placed successfully with ${paymentMethod.value}.`;
  cart.clearCart();
  resetBillingForm();
  form.reset();
}
</script>
