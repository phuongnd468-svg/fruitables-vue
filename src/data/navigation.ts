export type NavigationItem = {
  label: string;
  path: string;
};

export const navigationItems: NavigationItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'Shop Cart', path: '/cart' },
  { label: 'Checkout', path: '/checkout' },
  { label: 'Contact', path: '/contact' },
];
