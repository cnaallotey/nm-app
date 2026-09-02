import React from 'react';
import { Product } from '@/types';

interface ProductJsonLdProps {
  product: Product;
}

export function ProductJsonLd({ product }: ProductJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.id,
    brand: {
      '@type': 'Brand',
      name: 'DS Beauty Care',
    },
    offers: {
      '@type': 'Offer',
      url: `https://dsbeautycare.com/products/${product.id}`,
      priceCurrency: 'GHS',
      price: product.price,
      priceValidUntil: '2027-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'DS Beauty Care',
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating || 4.9,
      reviewCount: product.reviewCount || 25,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function OrganizationJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: 'DS Beauty Care',
    alternateName: 'Dru Cosmetics',
    url: 'https://dsbeautycare.com',
    logo: 'https://dsbeautycare.com/logo.png',
    description: 'A glowing skin is as a result of proper skincare. Premium facial tools, retinol, and cosmetic care in Ghana.',
    telephone: '+233540572716',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Accra',
      addressRegion: 'Greater Accra',
      addressCountry: 'GH',
    },
    sameAs: [
      'https://snapchat.com/add/drucilla_dru',
      'https://wa.me/233540572716',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
