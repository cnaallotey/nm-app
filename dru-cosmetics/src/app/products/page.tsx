import React from 'react';
import { Metadata } from 'next';
import ProductsClientView from '@/components/storefront/ProductsClientView';
import { getAllProducts } from '@/lib/products/service';

export const metadata: Metadata = {
  title: 'Skincare Collection & Beauty Tools | DS Beauty Care Ghana',
  description:
    'Shop authentic 5-in-1 facial massagers, ultrasonic cleansers, retinol night serums, and detox clay masks. Fast delivery in Accra & nationwide across Ghana.',
  openGraph: {
    title: 'Skincare Collection | DS Beauty Care Ghana',
    description: 'Explore authentic dermal beauty tools, serums, and masks for glowing skin.',
    url: 'https://dsbeautycare.com/products',
  },
};

export const revalidate = 60;

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <div className="min-h-screen pt-28 pb-20 bg-editorial-bg">
      <ProductsClientView initialProducts={products} />
    </div>
  );
}
