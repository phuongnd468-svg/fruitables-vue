import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { footerPages } from '@/data/footerPages';
import CartPage from '@/pages/CartPage.vue';
import CheckoutPage from '@/pages/CheckoutPage.vue';
import ContactPage from '@/pages/ContactPage.vue';
import ContentPage from '@/pages/ContentPage.vue';
import HomePage from '@/pages/HomePage.vue';
import ShopPage from '@/pages/ShopPage.vue';

const contentRoutes: RouteRecordRaw[] = footerPages.map((page) => ({
  path: page.path,
  name: page.title,
  component: ContentPage,
  props: { page },
}));

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' };
  },
  routes: [
    { path: '/', name: 'Home', component: HomePage },
    { path: '/shop', name: 'Shop', component: ShopPage },
    { path: '/cart', name: 'Cart', component: CartPage },
    { path: '/checkout', name: 'Checkout', component: CheckoutPage },
    { path: '/contact', name: 'Contact', component: ContactPage },
    ...contentRoutes,
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
});
