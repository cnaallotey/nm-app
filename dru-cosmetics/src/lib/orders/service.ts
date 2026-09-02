import { Order, OrderStatus, PaymentStatus, Transaction, StoreStats } from '@/types';
import { db } from '../firebase/config';
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  updateDoc, 
  query, 
  orderBy, 
  limit 
} from 'firebase/firestore';

// In-memory initial order store with realistic sample orders
let localOrderStore: Order[] = [
  {
    id: 'ord-1000',
    orderNumber: 'DS-2026-1000',
    customer: {
      fullName: 'Abena Serwaa',
      phone: '0540123987',
      email: 'abena.serwaa@gmail.com',
      deliveryAddress: 'Block C, Cantonment Apartments',
      city: 'Accra',
      region: 'Greater Accra',
      deliveryNotes: 'Call me when near the main gate',
      paymentMethod: 'manual_momo',
      momoNetwork: 'MTN',
      momoTransactionId: '109823471829',
    },
    items: [
      {
        productId: 'ds-vitamin-c-serum',
        name: 'Dr. Rashel Vitamin C Radiant Brightening Face Serum',
        price: 95,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1608248597359-54bc0eef06eb?w=800&auto=format&fit=crop&q=80'
      }
    ],
    subtotal: 190,
    deliveryFee: 25,
    totalAmount: 215,
    currency: 'GHS',
    status: 'pending',
    paymentStatus: 'unpaid',
    paymentMethod: 'manual_momo',
    momoTransactionId: '109823471829',
    createdAt: new Date(Date.now() - 3600000 * 1).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 1).toISOString()
  },
  {
    id: 'ord-1001',
    orderNumber: 'DS-2026-1001',
    customer: {
      fullName: 'Nana Ama Poku',
      phone: '0244123456',
      email: 'nana.poku@gmail.com',
      deliveryAddress: 'House No. 14, East Legon Hills',
      city: 'Accra',
      region: 'Greater Accra',
      deliveryNotes: 'Please call when arriving at the security gate',
      paymentMethod: 'manual_momo',
      momoNetwork: 'MTN',
      momoTransactionId: '98214300188',
    },
    items: [
      {
        productId: 'ds-5in1-massager',
        name: '5-in-1 Multifunctional Facial Massager & Cleanser',
        price: 150,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80'
      },
      {
        productId: 'ds-vitamin-c-serum',
        name: 'Dr. Rashel Vitamin C Radiant Brightening Face Serum',
        price: 95,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1608248597359-54bc0eef06eb?w=800&auto=format&fit=crop&q=80'
      }
    ],
    subtotal: 245,
    deliveryFee: 25,
    totalAmount: 270,
    currency: 'GHS',
    status: 'processing',
    paymentStatus: 'paid',
    paymentMethod: 'manual_momo',
    momoTransactionId: '98214300188',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 3).toISOString()
  },
  {
    id: 'ord-1002',
    orderNumber: 'DS-2026-1002',
    customer: {
      fullName: 'Efua Mensah',
      phone: '0559876543',
      email: 'efua.m@yahoo.com',
      deliveryAddress: 'Plot 22, Ahodwo Roundabout',
      city: 'Kumasi',
      region: 'Ashanti Region',
      paymentMethod: 'moolre_momo',
      momoNetwork: 'MTN'
    },
    items: [
      {
        productId: 'ds-retinol-serum',
        name: 'Advanced Retinol 2.5% Age-Defying Night Serum',
        price: 120,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80'
      }
    ],
    subtotal: 120,
    deliveryFee: 35,
    totalAmount: 155,
    currency: 'GHS',
    status: 'shipped',
    paymentStatus: 'paid',
    paymentMethod: 'moolre_momo',
    moolreReference: 'DS-741289-MN81',
    moolreTxId: 'tx_moolre_741289002',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 12).toISOString()
  }
];

let localTransactionStore: Transaction[] = [
  {
    id: 'tx-1001',
    orderId: 'ord-1001',
    orderNumber: 'DS-2026-1001',
    moolreTxId: 'tx_moolre_982143001',
    moolreReference: 'DS-982143-AKL9',
    amount: 270,
    currency: 'GHS',
    status: 'SUCCESS',
    channel: 'MOBILE_MONEY',
    customerName: 'Nana Ama Poku',
    customerPhone: '0244123456',
    network: 'MTN',
    createdAt: new Date(Date.now() - 3600000 * 3.9).toISOString()
  },
  {
    id: 'tx-1002',
    orderId: 'ord-1002',
    orderNumber: 'DS-2026-1002',
    moolreTxId: 'tx_moolre_741289002',
    moolreReference: 'DS-741289-MN81',
    amount: 155,
    currency: 'GHS',
    status: 'SUCCESS',
    channel: 'MOBILE_MONEY',
    customerName: 'Efua Mensah',
    customerPhone: '0559876543',
    network: 'MTN',
    createdAt: new Date(Date.now() - 3600000 * 23.8).toISOString()
  }
];

export async function createOrder(order: Order): Promise<Order> {
  try {
    if (db && process.env.NEXT_PUBLIC_FIREBASE_API_KEY && !process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('Mock')) {
      const docRef = doc(db, 'orders', order.id);
      await setDoc(docRef, order);
    }
  } catch (error) {
    console.warn('[Order Service] Saved locally:', error);
  }

  localOrderStore.unshift(order);
  return order;
}

export async function getOrderById(id: string): Promise<Order | null> {
  try {
    if (db && process.env.NEXT_PUBLIC_FIREBASE_API_KEY && !process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('Mock')) {
      const docRef = doc(db, 'orders', id);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) {
        return { id: snapshot.id, ...snapshot.data() } as Order;
      }
    }
  } catch (error) {
    console.warn('[Order Service] Fallback getOrderById:', error);
  }
  return localOrderStore.find(o => o.id === id || o.orderNumber === id) || null;
}

export async function getAllOrders(): Promise<Order[]> {
  try {
    if (db && process.env.NEXT_PUBLIC_FIREBASE_API_KEY && !process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('Mock')) {
      const ordersRef = collection(db, 'orders');
      const snapshot = await getDocs(ordersRef);
      if (!snapshot.empty) {
        return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Order));
      }
    }
  } catch (error) {
    console.warn('[Order Service] Fallback getAllOrders:', error);
  }
  return localOrderStore;
}

export async function updateOrderStatus(
  id: string, 
  status: OrderStatus, 
  paymentStatus?: PaymentStatus
): Promise<Order | null> {
  const now = new Date().toISOString();
  const order = localOrderStore.find(o => o.id === id || o.orderNumber === id);
  if (!order) return null;

  order.status = status;
  if (paymentStatus) {
    order.paymentStatus = paymentStatus;
  }
  order.updatedAt = now;

  try {
    if (db && process.env.NEXT_PUBLIC_FIREBASE_API_KEY && !process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('Mock')) {
      const docRef = doc(db, 'orders', order.id);
      await updateDoc(docRef, {
        status,
        ...(paymentStatus ? { paymentStatus } : {}),
        updatedAt: now,
      });
    }
  } catch (error) {
    console.warn('[Order Service] Firestore update error:', error);
  }

  return order;
}

export async function recordTransaction(tx: Transaction): Promise<Transaction> {
  try {
    if (db && process.env.NEXT_PUBLIC_FIREBASE_API_KEY && !process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('Mock')) {
      const docRef = doc(db, 'transactions', tx.id);
      await setDoc(docRef, tx);
    }
  } catch (error) {
    console.warn('[Transaction Service] Saved locally:', error);
  }

  localTransactionStore.unshift(tx);
  return tx;
}

export async function getAllTransactions(): Promise<Transaction[]> {
  try {
    if (db && process.env.NEXT_PUBLIC_FIREBASE_API_KEY && !process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('Mock')) {
      const txRef = collection(db, 'transactions');
      const snapshot = await getDocs(txRef);
      if (!snapshot.empty) {
        return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Transaction));
      }
    }
  } catch (error) {
    console.warn('[Transaction Service] Fallback getAllTransactions:', error);
  }
  return localTransactionStore;
}

export async function getStoreStats(): Promise<StoreStats> {
  const orders = await getAllOrders();
  const paidOrders = orders.filter(o => o.paymentStatus === 'paid');
  const pendingOrders = orders.filter(o => o.status === 'pending');
  const totalRevenue = paidOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  return {
    totalRevenue,
    totalOrders: orders.length,
    paidOrders: paidOrders.length,
    pendingOrders: pendingOrders.length,
    totalProducts: 8,
  };
}
