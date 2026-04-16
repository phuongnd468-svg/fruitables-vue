# Fruitables Vue3

![Fruitables ecommerce template cover](public/Cover.jpg)

Fruitables Vue3 is a polished ecommerce template for an organic fruit and vegetable store. It is built with Vue 3, TypeScript, Vite, Vue Router, Pinia, Bootstrap utilities, and SCSS Modules.

The template includes a responsive storefront, product catalog, search experiences, cart flow, checkout form, contact form, smooth UI interactions, and a modern green/coral visual theme suitable for food, grocery, farm, organic, or fresh-produce websites.

## Tech Stack

- Vue 3
- TypeScript
- Vite
- Vue Router
- Pinia
- Bootstrap 5
- Bootstrap Icons
- SCSS Modules
- vue-tsc

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run type checking:

```bash
npm run typecheck
```

## Project Structure

```text
src/
  app/                 App shell
  components/
    layout/            Header, footer, main layout
    product/           Product cards, product list, add-to-cart button
    shared/            Shared UI such as page header, rating, back-to-top
  data/                Static navigation, products, footer pages
  pages/               Route-level pages
  router/              Vue Router configuration
  stores/              Pinia cart store
  styles/              Global styles and SCSS tokens
  utils/               Shared search and validation helpers
```

## Routes

Main pages:

- `/` - Home
- `/shop` - Product listing
- `/cart` - Shopping cart
- `/checkout` - Checkout
- `/contact` - Contact

Footer pages:

- `/about`
- `/privacy-policy`
- `/terms-condition`
- `/return-policy`
- `/faqs-help`
- `/account`
- `/shop-details`
- `/wishlist`
- `/order-history`
- `/international-orders`

## Features

- Responsive layout optimized for desktop, tablet, and mobile.
- Professional Fruitables theme with fresh green/coral colors, soft shadows, stable button interactions, and smooth transitions.
- Product search from the header modal, home hero, and shop sidebar.
- Header search modal with transparent dark backdrop and highlighted search panel.
- Shop filters for category and price.
- URL-based shop state for `search`, `category`, `maxPrice`, and `page`.
- Product pagination with previous and next controls.
- Add to cart from product cards.
- Cart quantity updates, item removal, coupon handling, and persisted state via `localStorage`.
- Checkout form validation and order success state.
- Contact form validation for name, email, and message.
- Footer links mapped to real Vue Router routes.
- Professional hover/focus/click effects with reduced-motion support.

## Coupons

The cart currently supports demo coupon codes:

- `FRESH5` - 5% discount
- `SAVE10` - 10% discount

## Assets

Static images from the original template are stored in:

```text
public/assets/
```

The cover image used in this README is stored in:

```text
public/Cover.jpg
```

Use paths like:

```vue
<img src="/assets/fruite-item-1.jpg" alt="Oranges" />
```

## Styling

Global Bootstrap and design tokens live in:

```text
src/styles/global.scss
src/styles/_tokens.scss
```

Component-level styles use SCSS Modules with BEM-style local class names, for example:

```text
Header.vue
ProductCard.vue
ShopPage.vue
```

## Notes

Production builds may show Sass deprecation warnings from Bootstrap internals. These warnings do not come from the application code and do not block the build.
