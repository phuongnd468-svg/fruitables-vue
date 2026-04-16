import { computed, ref, watch } from 'vue';
import { defineStore } from 'pinia';
import { products, type Product } from '@/data/products';

type CartItem = {
  productId: number;
  quantity: number;
};

export type CartLine = {
  product: Product;
  quantity: number;
  lineTotal: number;
};

type CartState = {
  items: CartItem[];
  couponCode: string | null;
};

const CART_STORAGE_KEY = 'fruitables-vue-cart';
const VALID_COUPONS = new Map([
  ['FRESH5', 5],
  ['SAVE10', 10],
]);

const initialState: CartState = {
  items: [
    { productId: 1, quantity: 2 },
    { productId: 2, quantity: 1 },
    { productId: 5, quantity: 1 },
  ],
  couponCode: null,
};

function sanitizeQuantity(quantity: number) {
  return Math.max(1, Math.min(99, Math.trunc(quantity) || 1));
}

function readCart(): CartState {
  const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);

  if (!storedCart) {
    return initialState;
  }

  try {
    const parsedCart = JSON.parse(storedCart) as CartState;
    const validProductIds = new Set(products.map((product) => product.id));

    return {
      items: parsedCart.items
        .filter((item) => validProductIds.has(item.productId))
        .map((item) => ({ ...item, quantity: sanitizeQuantity(item.quantity) })),
      couponCode: parsedCart.couponCode && VALID_COUPONS.has(parsedCart.couponCode) ? parsedCart.couponCode : null,
    };
  } catch {
    return initialState;
  }
}

export const useCartStore = defineStore('cart', () => {
  const persistedState = readCart();
  const items = ref<CartItem[]>(persistedState.items);
  const couponCode = ref<string | null>(persistedState.couponCode);

  const lines = computed<CartLine[]>(() =>
    items.value
      .map((item) => {
        const product = products.find((candidate) => candidate.id === item.productId);

        if (!product) {
          return null;
        }

        return {
          product,
          quantity: item.quantity,
          lineTotal: product.price * item.quantity,
        };
      })
      .filter((line): line is CartLine => line !== null),
  );

  const totals = computed(() => {
    const subtotal = lines.value.reduce((total, line) => total + line.lineTotal, 0);
    const discountRate = couponCode.value ? VALID_COUPONS.get(couponCode.value) ?? 0 : 0;
    const discount = subtotal * (discountRate / 100);
    const shipping = subtotal > 0 ? 3 : 0;

    return {
      subtotal,
      discount,
      shipping,
      total: Math.max(0, subtotal - discount + shipping),
      itemCount: lines.value.reduce((total, line) => total + line.quantity, 0),
    };
  });

  function addItem(product: Product, quantity = 1) {
    const existingItem = items.value.find((item) => item.productId === product.id);

    if (!existingItem) {
      items.value.push({ productId: product.id, quantity: sanitizeQuantity(quantity) });
      return;
    }

    existingItem.quantity = sanitizeQuantity(existingItem.quantity + quantity);
  }

  function decrementItem(productId: number) {
    items.value = items.value
      .map((item) => (item.productId === productId ? { ...item, quantity: item.quantity - 1 } : item))
      .filter((item) => item.quantity > 0);
  }

  function removeItem(productId: number) {
    items.value = items.value.filter((item) => item.productId !== productId);
  }

  function updateQuantity(productId: number, quantity: number) {
    const existingItem = items.value.find((item) => item.productId === productId);

    if (existingItem) {
      existingItem.quantity = sanitizeQuantity(quantity);
    }
  }

  function clearCart() {
    items.value = [];
    couponCode.value = null;
  }

  function applyCoupon(code: string) {
    const normalizedCode = code.trim().toUpperCase();

    if (!normalizedCode) {
      couponCode.value = null;
      return { ok: true, message: 'Coupon removed.' };
    }

    if (!VALID_COUPONS.has(normalizedCode)) {
      return { ok: false, message: 'Coupon is not valid. Try FRESH5 or SAVE10.' };
    }

    couponCode.value = normalizedCode;
    return { ok: true, message: `${normalizedCode} applied.` };
  }

  watch(
    [items, couponCode],
    () => {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ items: items.value, couponCode: couponCode.value }));
    },
    { deep: true },
  );

  return {
    items,
    couponCode,
    lines,
    totals,
    addItem,
    decrementItem,
    removeItem,
    updateQuantity,
    clearCart,
    applyCoupon,
  };
});
