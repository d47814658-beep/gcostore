import { useEffect } from 'react';
import type { Produit } from '@/lib/supabase';

export function useLocalBusinessSchema() {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'ElectronicsStore',
      name: 'GCO STORE',
      description:
        'Boutique informatique à Cotonou et Abomey-Calavi, Bénin. PC portables, refroidisseurs, clés USB, périphériques et accessoires pour étudiants UAC et professionnels.',
      url: 'https://gcostore.bj',
      telephone: '+22994523671',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Cotonou',
        addressRegion: 'Littoral',
        addressCountry: 'BJ',
      },
      areaServed: [
        { '@type': 'City', name: 'Cotonou' },
        { '@type': 'City', name: 'Abomey-Calavi' },
      ],
      priceRange: '$$',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '19:00',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+22994523671',
        contactType: 'sales',
        availableLanguage: 'French',
      },
      sameAs: ['https://wa.me/22994523671'],
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    script.id = 'local-business-schema';
    document.head.appendChild(script);

    return () => {
      document.getElementById('local-business-schema')?.remove();
    };
  }, []);
}

export function useProductSchema(product: Produit | null) {
  useEffect(() => {
    if (!product) return;

    const mainImage = product.produit_images?.find((img) => img.ordre === 0) || product.produit_images?.[0];

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.nom,
      brand: { '@type': 'Brand', name: product.marque },
      description:
        product.description ||
        `${product.nom} ${product.marque} disponible chez GCO Store Cotonou - Livraison Abomey-Calavi`,
      image: mainImage?.image_url || undefined,
      category: product.categorie,
      offers: {
        '@type': 'Offer',
        price: product.prix,
        priceCurrency: 'XOF',
        availability: product.disponible
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
        seller: { '@type': 'Organization', name: 'GCO STORE' },
        url: 'https://gcostore.bj',
      },
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    script.id = 'product-schema';
    document.head.appendChild(script);

    return () => {
      document.getElementById('product-schema')?.remove();
    };
  }, [product]);
}
