import { Product, ProductCategory } from '@/types';
import { INITIAL_PRODUCTS } from './data';
import { db } from '../firebase/config';
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where 
} from 'firebase/firestore';

import { convertGoogleDriveUrl } from '../utils/drive';

// In-memory cache to guarantee fast loading and instant functionality
let localProductStore: Product[] = [...INITIAL_PRODUCTS];

export async function getAllProducts(): Promise<Product[]> {
  try {
    if (db && process.env.NEXT_PUBLIC_FIREBASE_API_KEY && !process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('Mock')) {
      const productsRef = collection(db, 'products');
      const snapshot = await getDocs(productsRef);
      if (!snapshot.empty) {
        return snapshot.docs.map(doc => {
          const data = doc.data() as Product;
          const images = (data.images || []).map(img => convertGoogleDriveUrl(img));
          return { id: doc.id, ...data, images };
        });
      }
    }
  } catch (error) {
    console.warn('[Products Service] Falling back to local catalog store:', error);
  }
  return localProductStore;
}

export async function getProductById(id: string): Promise<Product | null> {
  try {
    if (db && process.env.NEXT_PUBLIC_FIREBASE_API_KEY && !process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('Mock')) {
      const docRef = doc(db, 'products', id);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) {
        const data = snapshot.data() as Product;
        const images = (data.images || []).map(img => convertGoogleDriveUrl(img));
        return { id: snapshot.id, ...data, images };
      }
    }
  } catch (error) {
    console.warn('[Products Service] Fallback getProductById:', error);
  }
  return localProductStore.find(p => p.id === id || p.slug === id) || null;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const all = await getAllProducts();
  return all.filter(p => p.featured);
}

export async function getProductsByCategory(category: ProductCategory): Promise<Product[]> {
  const all = await getAllProducts();
  if (category === 'all') return all;
  return all.filter(p => p.category === category);
}

export async function saveProduct(product: Product): Promise<Product> {
  const now = new Date().toISOString();
  const convertedImages = (product.images || []).map((img) => convertGoogleDriveUrl(img));

  const productToSave: Product = {
    ...product,
    images: convertedImages,
    updatedAt: now,
    createdAt: product.createdAt || now,
  };

  try {
    if (db && process.env.NEXT_PUBLIC_FIREBASE_API_KEY && !process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('Mock')) {
      const docRef = doc(db, 'products', productToSave.id);
      await setDoc(docRef, productToSave, { merge: true });
    }
  } catch (error) {
    console.warn('[Products Service] Firestore save error, saved locally:', error);
  }

  const index = localProductStore.findIndex(p => p.id === productToSave.id);
  if (index >= 0) {
    localProductStore[index] = productToSave;
  } else {
    localProductStore.unshift(productToSave);
  }

  return productToSave;
}

export async function deleteProduct(id: string): Promise<boolean> {
  try {
    if (db && process.env.NEXT_PUBLIC_FIREBASE_API_KEY && !process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('Mock')) {
      const docRef = doc(db, 'products', id);
      await deleteDoc(docRef);
    }
  } catch (error) {
    console.warn('[Products Service] Firestore delete error, deleted locally:', error);
  }

  localProductStore = localProductStore.filter(p => p.id !== id);
  return true;
}
