import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/lib/store/cart-context';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import WhatsAppButton from '@/components/common/WhatsAppButton';
import { OrganizationJsonLd } from '@/components/common/JsonLd';

export const metadata: Metadata = {
  metadataBase: new URL('https://dsbeautycare.com'),
  title: {
    default: 'DS Beauty Care | Proper Skincare & Beauty Tools Ghana',
    template: '%s | DS Beauty Care',
  },
  description:
    'A glowing skin is as a result of proper skincare. Shop authentic facial massagers, ultrasonic sonic cleansers, retinol night serums, and detox masks with instant Moolre Mobile Money checkout.',
  keywords: [
    'DS Beauty Care',
    'Dru Cosmetics',
    'Skincare Ghana',
    'Facial Cleanser Accra',
    'Retinol Serum Ghana',
    '5 in 1 Facial Massager',
    'Green Tea Mask Stick',
    'Beauty Tools Ghana',
    'Moolre Payment Ghana',
  ],
  authors: [{ name: 'DS Beauty Care' }],
  creator: 'DS Beauty Care',
  publisher: 'DS Beauty Care',
  openGraph: {
    title: 'DS Beauty Care | A glowing skin is as a result of proper skincare',
    description:
      'Explore salon-grade skincare devices, collagen-boosting serums, and purifying detox clay masks. Fast delivery in Ghana.',
    url: 'https://dsbeautycare.com',
    siteName: 'DS Beauty Care',
    locale: 'en_GH',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DS Beauty Care Ghana',
    description: 'A glowing skin is as a result of proper skincare.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap"
          rel="stylesheet"
        />
        <OrganizationJsonLd />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-editorial-bg text-editorial-dark font-sans selection:bg-brand-500 selection:text-white">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
