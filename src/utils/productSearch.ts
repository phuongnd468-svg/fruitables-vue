import type { Product } from '@/data/products';

export function normalizeSearchTerm(term: string) {
  return term.trim().toLowerCase();
}

export function searchProducts(productList: Product[], term: string) {
  const normalizedTerm = normalizeSearchTerm(term);

  if (!normalizedTerm) {
    return productList;
  }

  return productList.filter((product) => {
    const searchableText = [
      product.name,
      product.category,
      product.description,
      product.weight ?? '',
      product.price.toFixed(2),
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedTerm);
  });
}
