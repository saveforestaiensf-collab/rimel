import React, { useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { MaisonPage } from './pages/MaisonPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

function StructuredData() {
  const { products, language } = useStore();
  const velours = products.find((p) => p.slug === 'velours') || products[0];

  useEffect(() => {
    if (!velours) return;
    const scriptId = 'rimel-product-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const schema: Record<string, unknown> = {
      '@context': 'https://schema.org/',
      '@type': 'Product',
      name: `RIMEL ${velours.name}`,
      description: velours.description[language],
      brand: {
        '@type': 'Brand',
        name: 'RIMEL',
      },
      size: velours.volume,
      image: velours.images,
    };

    if (velours.priceDzd !== null) {
      schema.offers = {
        '@type': 'Offer',
        priceCurrency: 'DZD',
        price: velours.priceDzd,
        availability:
          velours.available && velours.stock > 0
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
      };
    }

    scriptEl.textContent = JSON.stringify(schema);
  }, [velours, language]);

  return null;
}

function AppRouter() {
  const { route } = useStore();

  if (route === 'admin') {
    return <AdminPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B]">
      <StructuredData />
      <Navbar />
      <main className="flex-1">
        {route === 'home' && <HomePage />}
        {route === 'collection' && <HomePage />}
        {route === 'shop' && <ShopPage />}
        {route === 'product' && <ProductDetailPage />}
        {route === 'checkout' && <CheckoutPage />}
        {route === 'maison' && <MaisonPage />}
        {route === 'contact' && <ContactPage />}
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppRouter />
    </StoreProvider>
  );
}
