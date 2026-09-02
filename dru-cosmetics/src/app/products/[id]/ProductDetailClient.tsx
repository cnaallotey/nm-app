'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Star, 
  ShoppingBag, 
  Plus, 
  Minus, 
  CheckCircle, 
  ShieldCheck, 
  Truck, 
  RefreshCw, 
  Phone,
  Sparkles,
  Heart
} from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/lib/store/cart-context';
import ProductCard from '@/components/storefront/ProductCard';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'benefits' | 'howToUse' | 'description'>('benefits');
  const [added, setAdded] = useState(false);

  const { addItem, openCart } = useCart();

  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    openCart();
  };

  const whatsappMessage = encodeURIComponent(
    `Hello DS Beauty Care! I would like to order "${product.name}" (Qty: ${quantity}, Total: GH₵ ${(
      product.price * quantity
    ).toFixed(2)}). How do I proceed?`
  );

  return (
    <div className="space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-editorial-sand/30 border border-editorial-border shadow-xl">
            <Image
              src={product.images[selectedImage] || product.images[0]}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-editorial-dark text-white font-extrabold text-xs uppercase tracking-wider shadow-md">
                {product.badge}
              </span>
            )}
            {discountPercent > 0 && (
              <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-brand-600 text-white font-bold text-xs shadow-md">
                Save {discountPercent}%
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition ${
                    selectedImage === idx
                      ? 'border-brand-600 ring-2 ring-brand-100 scale-105'
                      : 'border-editorial-border opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image src={img} alt={`Thumbnail ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Info & Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-700 font-bold text-xs uppercase tracking-wider">
                {product.category}
              </span>
              <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{product.rating || 4.9}</span>
                <span className="text-gray-400 font-normal">({product.reviewCount || 35} reviews)</span>
              </div>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-normal text-gray-900 leading-tight">
              {product.name}
            </h1>

            {product.tagline && (
              <p className="text-sm font-serif italic text-brand-600 mt-1.5">
                {product.tagline}
              </p>
            )}
          </div>

          {/* Price Block */}
          <div className="p-5 rounded-2xl bg-white border border-editorial-border flex items-center justify-between shadow-sm">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl font-black text-gray-900">
                  GH₵ {product.price.toFixed(2)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-base text-gray-400 line-through">
                    GH₵ {product.compareAtPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <span className="text-xs font-semibold text-emerald-600 mt-0.5 block">
                {product.inStock ? `✓ In Stock (${product.stockQuantity || 20} available)` : 'Out of stock'}
              </span>
            </div>
            {product.volumeOrSize && (
              <span className="text-xs font-bold text-gray-500 bg-editorial-sand px-3 py-1.5 rounded-full border border-editorial-border">
                {product.volumeOrSize}
              </span>
            )}
          </div>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
            {product.shortDescription}
          </p>

          {/* Quantity Selector & Action Buttons */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Quantity:</span>
              <div className="flex items-center border border-editorial-border rounded-full overflow-hidden bg-white shadow-sm">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2.5 px-3 hover:bg-gray-100 transition text-gray-700"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-sm font-extrabold text-gray-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2.5 px-3 hover:bg-gray-100 transition text-gray-700"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="text-xs font-bold text-gray-900">
                Total: GH₵ {(product.price * quantity).toFixed(2)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`py-4 px-6 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-editorial-dark border border-editorial-border hover:border-brand-500 hover:text-brand-600 active:scale-95'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{added ? 'Added to Bag!' : 'Add to Bag'}</span>
              </button>

              <button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="py-4 px-6 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm shadow-xl shadow-brand-500/25 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-yellow-200" />
                <span>Buy with Moolre MoMo</span>
              </button>
            </div>

            {/* Direct WhatsApp Order Link */}
            <a
              href={`https://wa.me/233540572716?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-semibold text-xs transition flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-emerald-600" />
              <span>Direct WhatsApp Order: 0540572716</span>
            </a>
          </div>

          {/* Value Assurance Badges */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-editorial-border/60 text-center">
            <div className="p-3 rounded-2xl bg-white border border-editorial-border flex flex-col items-center gap-1">
              <ShieldCheck className="w-5 h-5 text-brand-600" />
              <span className="text-[10px] font-bold text-gray-800">100% Genuine</span>
            </div>
            <div className="p-3 rounded-2xl bg-white border border-editorial-border flex flex-col items-center gap-1">
              <Truck className="w-5 h-5 text-brand-600" />
              <span className="text-[10px] font-bold text-gray-800">Ghana Dispatch</span>
            </div>
            <div className="p-3 rounded-2xl bg-white border border-editorial-border flex flex-col items-center gap-1">
              <RefreshCw className="w-5 h-5 text-brand-600" />
              <span className="text-[10px] font-bold text-gray-800">Moolre Protected</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Benefits / How to Use / Description */}
      <div className="bg-white rounded-3xl border border-editorial-border p-6 sm:p-10 shadow-sm">
        <div className="flex border-b border-editorial-border gap-4 sm:gap-8 pb-3">
          <button
            onClick={() => setActiveTab('benefits')}
            className={`pb-2 text-sm sm:text-base font-bold transition border-b-2 -mb-3.5 ${
              activeTab === 'benefits'
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            ✨ Key Skin Benefits
          </button>
          <button
            onClick={() => setActiveTab('howToUse')}
            className={`pb-2 text-sm sm:text-base font-bold transition border-b-2 -mb-3.5 ${
              activeTab === 'howToUse'
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            💆‍♀️ How to Use & Routine
          </button>
          <button
            onClick={() => setActiveTab('description')}
            className={`pb-2 text-sm sm:text-base font-bold transition border-b-2 -mb-3.5 ${
              activeTab === 'description'
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            📝 Product Details
          </button>
        </div>

        <div className="pt-6">
          {activeTab === 'benefits' && (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.benefits?.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3 p-3.5 rounded-2xl bg-editorial-sand/40 border border-editorial-border">
                  <CheckCircle className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-gray-800 font-medium">{benefit}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'howToUse' && (
            <div className="space-y-3">
              {product.howToUse?.map((step, i) => (
                <div key={i} className="flex items-start gap-4 p-3.5 rounded-2xl bg-editorial-sand/40 border border-editorial-border">
                  <div className="w-7 h-7 rounded-full bg-brand-600 text-white font-bold text-xs flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-800 font-medium pt-1">{step}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'description' && (
            <div className="prose max-w-none text-xs sm:text-sm text-gray-700 leading-relaxed space-y-3">
              <p>{product.description}</p>
              {product.skinType && (
                <div className="p-3 bg-brand-50/60 rounded-2xl border border-brand-100 text-xs font-semibold text-brand-800">
                  <strong>Recommended Skin Type:</strong> {product.skinType}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-gray-900">
              You May Also <span className="italic text-brand-600">Love</span>
            </h2>
            <Link href="/#catalog" className="text-xs font-bold text-brand-600 hover:underline">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
