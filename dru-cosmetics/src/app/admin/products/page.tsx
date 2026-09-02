'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Search, 
  Check, 
  X, 
  Sparkles, 
  Package, 
  Image as ImageIcon,
  Link2,
  HelpCircle
} from 'lucide-react';
import { Product, ProductCategory } from '@/types';
import { INITIAL_PRODUCTS } from '@/lib/products/data';
import { getAllProducts, saveProduct, deleteProduct } from '@/lib/products/service';
import { convertGoogleDriveUrl } from '@/lib/utils/drive';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Form State for Add / Edit
  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    price: '',
    compareAtPrice: '',
    category: 'tools' as ProductCategory,
    shortDescription: '',
    description: '',
    imageUrl: '',
    stockQuantity: '25',
    inStock: true,
    featured: true,
    badge: 'Trending',
  });

  // Fetch live products from Firestore / catalog on mount
  useEffect(() => {
    async function loadProducts() {
      try {
        setIsLoading(true);
        const data = await getAllProducts();
        if (data && data.length > 0) {
          setProducts(data);
        }
      } catch (err) {
        console.warn('Failed to load products from Firestore:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadProducts();
  }, []);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      tagline: '',
      price: '',
      compareAtPrice: '',
      category: 'tools',
      shortDescription: '',
      description: '',
      imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80',
      stockQuantity: '25',
      inStock: true,
      featured: true,
      badge: 'New Arrival',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      tagline: product.tagline || '',
      price: product.price.toString(),
      compareAtPrice: product.compareAtPrice?.toString() || '',
      category: product.category,
      shortDescription: product.shortDescription,
      description: product.description,
      imageUrl: product.images[0] || '',
      stockQuantity: product.stockQuantity?.toString() || '20',
      inStock: product.inStock,
      featured: product.featured,
      badge: product.badge || '',
    });
    setIsModalOpen(true);
  };

  const handleToggleStock = async (id: string) => {
    const target = products.find((p) => p.id === id);
    if (!target) return;

    const updated = { ...target, inStock: !target.inStock };
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? updated : p))
    );

    try {
      await saveProduct(updated);
    } catch (err) {
      console.warn('Failed to toggle stock in Firestore:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      try {
        await deleteProduct(id);
      } catch (err) {
        console.warn('Failed to delete product from Firestore:', err);
      }
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(formData.price) || 0;
    const compareNum = formData.compareAtPrice ? parseFloat(formData.compareAtPrice) : undefined;
    const stockNum = parseInt(formData.stockQuantity) || 10;
    
    // Convert Google Drive link automatically if provided
    const finalImageUrl = convertGoogleDriveUrl(formData.imageUrl) || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80';

    let productToSave: Product;

    if (editingProduct) {
      // Update existing
      productToSave = {
        ...editingProduct,
        name: formData.name,
        tagline: formData.tagline,
        price: priceNum,
        compareAtPrice: compareNum,
        category: formData.category as Exclude<ProductCategory, 'all'>,
        shortDescription: formData.shortDescription,
        description: formData.description || formData.shortDescription,
        images: [finalImageUrl],
        stockQuantity: stockNum,
        inStock: formData.inStock,
        featured: formData.featured,
        badge: formData.badge,
        updatedAt: new Date().toISOString(),
      };
      setProducts((prev) =>
        prev.map((p) => (p.id === editingProduct.id ? productToSave : p))
      );
    } else {
      // Add new
      productToSave = {
        id: `ds-${Date.now()}`,
        name: formData.name,
        slug: formData.name.toLowerCase().replace(/\s+/g, '-'),
        tagline: formData.tagline,
        price: priceNum,
        compareAtPrice: compareNum,
        category: formData.category as Exclude<ProductCategory, 'all'>,
        shortDescription: formData.shortDescription,
        description: formData.description || formData.shortDescription,
        benefits: ['Deeply revitalizes skin', 'Improves skin tone and elasticity', 'Dermatologically safe'],
        howToUse: ['Apply evenly on clean skin', 'Follow with daily moisturization'],
        images: [finalImageUrl],
        stockQuantity: stockNum,
        inStock: formData.inStock,
        featured: formData.featured,
        badge: formData.badge,
        tags: ['beauty', 'skincare', 'ghana'],
        seo: {
          metaTitle: `${formData.name} | DS Beauty Care`,
          metaDescription: formData.shortDescription,
          keywords: [formData.name, 'DS Beauty Care'],
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setProducts((prev) => [productToSave, ...prev]);
    }

    try {
      await saveProduct(productToSave);
    } catch (err) {
      console.warn('Firestore save warning:', err);
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Product Catalog Management</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Create, modify, toggle stock availability, and manage prices synced with Cloud Firestore.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-brand-500/25 transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Filter products by title or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-gray-200 focus:border-brand-500 outline-none"
          />
        </div>
        <span className="text-xs font-bold text-gray-500 whitespace-nowrap">
          {filteredProducts.length} items
        </span>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 font-bold uppercase tracking-wider border-b border-gray-100">
              <tr>
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Stock Status</th>
                <th className="py-3.5 px-4">Badge</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50/70 transition">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0 border border-gray-100">
                        <Image
                          src={product.images[0] || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80'}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="max-w-xs">
                        <p className="font-bold text-gray-900 text-sm truncate">{product.name}</p>
                        <p className="text-gray-400 text-[11px] truncate">{product.tagline || product.shortDescription}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 font-bold uppercase text-[10px]">
                      {product.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-black text-gray-900 text-sm">
                      GH₵ {product.price.toFixed(2)}
                    </div>
                    {product.compareAtPrice && (
                      <div className="text-gray-400 line-through text-[10px]">
                        GH₵ {product.compareAtPrice.toFixed(2)}
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => handleToggleStock(product.id)}
                      className={`px-3 py-1 rounded-full font-bold text-[11px] transition ${
                        product.inStock
                          ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                          : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                      }`}
                    >
                      {product.inStock ? '● In Stock' : '○ Out of Stock'}
                    </button>
                  </td>
                  <td className="py-3.5 px-4">
                    {product.badge ? (
                      <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 font-extrabold text-[10px]">
                        {product.badge}
                      </span>
                    ) : (
                      <span className="text-gray-400 text-[10px]">—</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(product)}
                        className="p-2 rounded-lg bg-gray-100 hover:bg-brand-50 hover:text-brand-600 text-gray-600 transition"
                        aria-label="Edit product"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-2 rounded-lg bg-gray-100 hover:bg-rose-50 hover:text-rose-600 text-gray-600 transition"
                        aria-label="Delete product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-5 animate-fadeIn max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 className="text-lg font-extrabold text-gray-900">
                {editingProduct ? 'Edit Product' : 'Add New Cosmetic / Beauty Tool'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. 5-in-1 Facial Massager & Cleanser"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-brand-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Price in GHS *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="150"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-brand-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Original / Compare Price (Optional)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.compareAtPrice}
                    onChange={(e) => setFormData({ ...formData, compareAtPrice: e.target.value })}
                    placeholder="195"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-brand-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e: any) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-brand-500 outline-none bg-white font-medium"
                  >
                    <option value="tools">Facial Tools & Massagers</option>
                    <option value="serums">Serums & Glowing Oils</option>
                    <option value="cleansers">Cleansers & Washes</option>
                    <option value="masks">Clay & Detox Masks</option>
                    <option value="accessories">Beauty Accessories & Fans</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Badge Tag (e.g. Best Seller)</label>
                  <input
                    type="text"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    placeholder="Best Seller, Trending, Viral"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-brand-500 outline-none"
                  />
                </div>
              </div>

              {/* IMAGE URL FIELD WITH GOOGLE DRIVE AUTO-CONVERTER & HINT */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block font-bold text-gray-700">
                    Product Image URL / Google Drive Link *
                  </label>
                  <span className="text-[10px] text-brand-600 font-semibold flex items-center gap-1">
                    <Link2 className="w-3 h-3" /> Auto-Converts Google Drive Links
                  </span>
                </div>
                
                <input
                  type="url"
                  required
                  value={formData.imageUrl}
                  onChange={(e) => {
                    const val = e.target.value;
                    const converted = convertGoogleDriveUrl(val);
                    setFormData({ ...formData, imageUrl: converted });
                  }}
                  placeholder="Paste web image URL or Google Drive share link (https://drive.google.com/...)"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-brand-500 outline-none font-mono text-xs"
                />

                {/* Helpful Hint Callout Box for Admin */}
                <div className="mt-2.5 p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-900 space-y-1.5">
                  <div className="font-bold text-xs flex items-center gap-1.5 text-amber-800">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span>How to use Google Drive for Product Images (Zero Storage Cost):</span>
                  </div>
                  <ol className="list-decimal list-inside text-[11px] text-amber-800/90 leading-relaxed font-medium space-y-0.5 pl-1">
                    <li>Upload your product image to your <strong>Google Drive</strong> folder.</li>
                    <li>Right-click the image file → select <strong>Share</strong> → change Access to <strong>&ldquo;Anyone with the link&rdquo;</strong>.</li>
                    <li>Copy the link and paste it directly into the input above.</li>
                  </ol>
                  <p className="text-[10px] text-amber-700 font-semibold pt-0.5">
                    ✓ The system automatically converts your link into a high-speed direct product image.
                  </p>
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Tagline (Highlight)</label>
                <input
                  type="text"
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  placeholder="e.g. Professional Spa Experience at Home"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-brand-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Short Description *</label>
                <textarea
                  required
                  rows={2}
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  placeholder="Brief summary for product card & social sharing..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-brand-500 outline-none"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700">
                  <input
                    type="checkbox"
                    checked={formData.inStock}
                    onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                    className="rounded text-brand-600 focus:ring-brand-500"
                  />
                  <span>In Stock</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="rounded text-brand-600 focus:ring-brand-500"
                  />
                  <span>Featured on Home Page</span>
                </label>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-bold hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-md transition"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
