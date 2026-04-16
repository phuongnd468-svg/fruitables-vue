<template>
  <PageHeader title="Contact" current="Contact" />
  <section id="contact" :class="[$style.contact, 'container-fluid contact py-5']">
    <div class="container py-5">
      <div class="p-5 bg-light rounded">
        <div class="row g-4">
          <div class="col-12">
            <div class="text-center mx-auto" style="max-width: 700px">
              <h1 class="text-primary">Get in touch</h1>
              <p class="mb-4">Send a question about your order, delivery, or fresh produce availability.</p>
            </div>
          </div>
          <div class="col-lg-12">
            <iframe
              :class="$style.contact__map"
              src="https://www.google.com/maps?q=Ho%20Chi%20Minh%2C%20Viet%20Nam&output=embed"
              title="Fruitables location map"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            />
          </div>
          <div class="col-lg-7">
            <form novalidate @submit.prevent="handleSubmit">
              <div v-if="submitMessage" class="alert alert-success" role="status">{{ submitMessage }}</div>
              <div class="mb-4">
                <label class="form-label visually-hidden" for="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  v-model="formValues.name"
                  :class="['w-100 form-control border-0 py-3', formErrors.name && 'is-invalid']"
                  type="text"
                  placeholder="Your Name"
                  :aria-invalid="Boolean(formErrors.name)"
                  @input="clearFieldError('name')"
                />
                <div v-if="formErrors.name" class="invalid-feedback d-block">{{ formErrors.name }}</div>
              </div>
              <div class="mb-4">
                <label class="form-label visually-hidden" for="contact-email">Enter Your Email</label>
                <input
                  id="contact-email"
                  v-model="formValues.email"
                  :class="['w-100 form-control border-0 py-3', formErrors.email && 'is-invalid']"
                  type="email"
                  placeholder="Enter Your Email"
                  :aria-invalid="Boolean(formErrors.email)"
                  @input="clearFieldError('email')"
                />
                <div v-if="formErrors.email" class="invalid-feedback d-block">{{ formErrors.email }}</div>
              </div>
              <div class="mb-4">
                <label class="form-label visually-hidden" for="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  v-model="formValues.message"
                  :class="['w-100 form-control border-0', formErrors.message && 'is-invalid']"
                  rows="5"
                  placeholder="Your Message"
                  :aria-invalid="Boolean(formErrors.message)"
                  @input="clearFieldError('message')"
                />
                <div v-if="formErrors.message" class="invalid-feedback d-block">{{ formErrors.message }}</div>
              </div>
              <button class="w-100 btn form-control border-secondary py-3 bg-white text-primary" type="submit">Submit</button>
            </form>
          </div>
          <div class="col-lg-5">
            <div class="d-flex flex-column gap-4">
              <article v-for="item in contactItems" :key="item.title" :class="[$style.contact__infoCard, 'd-flex p-4 rounded bg-white']">
                <i :class="`fas ${item.icon} fa-2x text-primary me-4`" />
                <div>
                  <h4>{{ item.title }}</h4>
                  <p v-for="line in item.lines" :key="line" class="mb-2">{{ line }}</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import PageHeader from '@/components/shared/PageHeader.vue';
import { isBlank, isValidEmail } from '@/utils/validation';

type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const contactItems = [
  { icon: 'fa-map-marker-alt', title: 'Address', lines: ['Binh Dong ward, Ho Chi Minh, Viet Nam'] },
  { icon: 'fa-envelope', title: 'Mail Us', lines: ['info@example.com', 'support@example.com'] },
  { icon: 'fa-phone-alt', title: 'Telephone', lines: ['(+012) 3456 7890', 'Hotline: +0123 4567 8910'] },
];

const formValues = reactive<ContactFormValues>({ name: '', email: '', message: '' });
const formErrors = reactive<ContactFormErrors>({});
const submitMessage = ref('');

function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const email = values.email.trim();

  if (isBlank(values.name)) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length > 80) {
    errors.name = 'Name must be 80 characters or less.';
  }

  if (!email) {
    errors.email = 'Please enter your email.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (isBlank(values.message)) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (values.message.trim().length > 600) {
    errors.message = 'Message must be 600 characters or less.';
  }

  return errors;
}

function clearFieldError(field: keyof ContactFormValues) {
  submitMessage.value = '';
  delete formErrors[field];
}

function handleSubmit() {
  const errors = validateContactForm(formValues);
  Object.keys(formErrors).forEach((field) => delete formErrors[field as keyof ContactFormValues]);
  Object.assign(formErrors, errors);

  if (Object.keys(errors).length > 0) {
    submitMessage.value = '';
    return;
  }

  submitMessage.value = 'Your message has been sent successfully.';
  formValues.name = '';
  formValues.email = '';
  formValues.message = '';
}
</script>

<style module lang="scss">
@use '@/styles/tokens' as *;

.contact {
  &__map {
    width: 100%;
    min-height: 380px;
    border: 0;
    border-radius: 8px;
    box-shadow: 0 12px 30px rgba(38, 56, 51, 0.08);
  }

  &__infoCard {
    border: 1px solid rgba(47, 143, 91, 0.12);
    @include professional-hover(-4px);
  }
}
</style>
