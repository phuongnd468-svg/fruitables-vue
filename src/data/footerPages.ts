export type FooterPage = {
  title: string;
  path: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
    points?: string[];
  }[];
};

export const shopInfoPages: FooterPage[] = [
  {
    title: 'About Us',
    path: '/about',
    summary: 'Fruitables brings fresh fruits and vegetables from trusted growers to everyday kitchens.',
    sections: [
      { heading: 'Our promise', body: 'We focus on fresh produce, clear product information, and dependable support for every order.', points: ['Seasonal fruits and vegetables', 'Careful packing before delivery', 'Friendly customer service'] },
      { heading: 'What we value', body: 'Good food should be easy to choose, easy to order, and delivered with consistent quality.' },
    ],
  },
  {
    title: 'Privacy Policy',
    path: '/privacy-policy',
    summary: 'We collect only the information needed to process orders, support customers, and improve the store.',
    sections: [
      { heading: 'Information we use', body: 'Order details, contact information, and delivery preferences are used to complete your purchase.' },
      { heading: 'Customer control', body: 'Customers can request updates or removal of account information by contacting support.', points: ['We do not sell customer information', 'Payment details are handled through secure payment providers'] },
    ],
  },
  {
    title: 'Terms & Condition',
    path: '/terms-condition',
    summary: 'These terms explain how orders, payments, product availability, and store usage are handled.',
    sections: [
      { heading: 'Orders', body: 'Orders are confirmed after checkout and may be adjusted if seasonal products become unavailable.' },
      { heading: 'Payments', body: 'Customers are responsible for accurate billing and delivery information before placing an order.' },
    ],
  },
  {
    title: 'Return Policy',
    path: '/return-policy',
    summary: 'Fresh products can be reported quickly if they arrive damaged, incomplete, or below expected quality.',
    sections: [
      { heading: 'Return window', body: 'Please contact support within 24 hours after delivery for fresh produce issues.' },
      { heading: 'How we resolve issues', body: 'Depending on the case, we may replace products, issue store credit, or refund the affected item.', points: ['Keep photos of damaged items', 'Share your order number', 'Contact support before discarding products'] },
    ],
  },
  {
    title: 'FAQs & Help',
    path: '/faqs-help',
    summary: 'Find quick answers about orders, delivery, payment, coupons, and account support.',
    sections: [
      { heading: 'Delivery', body: 'Delivery availability depends on the selected address and product stock.' },
      { heading: 'Coupons', body: 'Coupons can be entered on the cart page before proceeding to checkout.', points: ['Try FRESH5 for 5% off', 'Try SAVE10 for 10% off'] },
    ],
  },
];

export const accountPages: FooterPage[] = [
  { title: 'My Account', path: '/account', summary: 'Manage profile details, saved delivery information, and account preferences.', sections: [{ heading: 'Profile', body: 'Keep your contact details current so orders and delivery updates reach you correctly.' }, { heading: 'Preferences', body: 'Save common delivery details and review recent account activity.' }] },
  { title: 'Shop Details', path: '/shop-details', summary: 'Review store service details, product quality standards, and shopping support.', sections: [{ heading: 'Product quality', body: 'Products are listed with clear categories, prices, weights, and fresh descriptions.' }, { heading: 'Shopping flow', body: 'Browse products, add items to cart, apply coupons, and complete checkout in a few steps.' }] },
  { title: 'Wishlist', path: '/wishlist', summary: 'Save favorite products for later shopping and faster repeat orders.', sections: [{ heading: 'Saved items', body: 'Wishlist support is ready for customer favorites and future account personalization.' }, { heading: 'Recommended picks', body: 'Start with seasonal fruits, fresh vegetables, and bestseller products.' }] },
  { title: 'Order History', path: '/order-history', summary: 'Review previous orders, totals, payment methods, and delivery status.', sections: [{ heading: 'Recent orders', body: 'Order history pages help customers track repeat purchases and support requests.' }, { heading: 'Support', body: 'Use order details when contacting support about delivery, refunds, or replacement requests.' }] },
  { title: 'International Orders', path: '/international-orders', summary: 'Learn how Fruitables handles orders outside the primary delivery area.', sections: [{ heading: 'Availability', body: 'International order support depends on product type, destination, and logistics options.' }, { heading: 'Planning', body: 'Contact support before placing large or cross-border orders so availability can be confirmed.' }] },
];

export const footerPages = [...shopInfoPages, ...accountPages];
