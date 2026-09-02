import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductById, getAllProducts } from '@/lib/products/service';
import { ProductJsonLd } from '@/components/common/JsonLd';
import ProductDetailClient from './ProductDetailClient';
import { ArrowLeft } from 'lucide-react';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) {
    return { title: 'Product Not Found | DS Beauty Care' };
  }

  return {
    title: product.seo?.metaTitle || `${product.name} | DS Beauty Care`,
    description: product.seo?.metaDescription || product.shortDescription,
    keywords: product.seo?.keywords || [product.name, 'DS Beauty Care', 'Skincare Ghana'],
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [{ url: product.images[0], width: 800, height: 800, alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const allProducts = await getAllProducts();
  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Product JSON-LD for Google rich results */}
      <ProductJsonLd product={product} />

      {/* Breadcrumb Navigation */}
      <nav className="mb-6 flex items-center gap-2 text-xs sm:text-sm text-gray-500 font-medium">
        <Link href="/" className="hover:text-brand-600 transition flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Home
        </Link>
        <span>/</span>
        <span className="uppercase text-brand-600 font-semibold">{product.category}</span>
        <span>/</span>
        <span className="text-gray-800 font-bold truncate max-w-[200px] sm:max-w-none">
          {product.name}
        </span>
      </nav>

      {/* Client Component with interactive gallery, quantity picker & cart actions */}
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </div>
  );
}
