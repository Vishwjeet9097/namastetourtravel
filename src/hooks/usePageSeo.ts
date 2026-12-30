import { useEffect } from 'react';
import { PageId } from '../data/pages';

interface PageSeoConfig {
  title: string;
  description: string;
  keywords: string;
  breadcrumbName: string;
  schemaType: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'FAQPage' | 'ContactPage';
}

export const SITE_NAME = 'Namaste Tour & Travels';
export const CANONICAL_SITE_URL = 'https://namastetourtravel.in';

export const PAGE_SEO: Record<PageId, PageSeoConfig> = {
  home: {
    title: 'Namaste Tour & Travels – Bodhgaya, Gaya, Bihar | Tours & Taxi',
    description:
      'Namaste Tour & Travels near Mahabodhi Temple, Bodhgaya, Gaya, Bihar. Buddhist Circuit Tours, Private AC Cars & Gaya Airport Taxi. Near Birla Dharmshala.',
    keywords:
      'Namaste Tour & Travels, Namaste Tour and Travels Bodhgaya, Namaste Tour Travels Gaya, Namaste Tour Travels Bihar, Namaste Tour Travels near Mahabodhi Temple, Namaste Tour Travel Bodh Gaya, tour operator near Mahabodhi Temple, travel agency near Birla Dharmshala Bodh Gaya, Bodhgaya tour packages, Gaya airport taxi, car rental Bodhgaya Gaya Bihar, Buddhist circuit tour packages Bihar, Tempo Traveller Gaya, Innova Crysta Bodh Gaya',
    breadcrumbName: 'Home',
    schemaType: 'WebPage',
  },
  tours: {
    title: 'Tour Packages – Namaste Tour & Travels Bodhgaya, Gaya, Bihar',
    description:
      'Buddhist Circuit tours from Bodhgaya & Gaya by Namaste Tour & Travels near Mahabodhi Temple: 8-Day Circuit, Rajgir & Nalanda Day Trip, Private AC Car & Guide.',
    keywords:
      'Namaste Tour & Travels tour packages, Bodhgaya tour packages, Bodh Gaya tours near Mahabodhi Temple, Gaya Bihar pilgrimage tours, Rajgir Nalanda one day tour from Bodhgaya, Buddhist circuit tour packages India, Sarnath Kushinagar Lumbini tour from Gaya',
    breadcrumbName: 'Tours & Packages',
    schemaType: 'CollectionPage',
  },
  about: {
    title: 'About Namaste Tour & Travels | Near Mahabodhi Temple, Bodhgaya',
    description:
      'Located near Birla Dharmshala & Mahabodhi Temple in Bodhgaya, Gaya, Bihar. Trusted local Buddhist heritage guides & private AC car fleet serving pilgrims daily.',
    keywords:
      'about Namaste Tour & Travels, Namaste Tour Travels Bodhgaya Gaya Bihar, local travel agency near Mahabodhi Temple, licensed tour guide Bodh Gaya Bihar, Birla Dharmshala Bodh Gaya travel desk',
    breadcrumbName: 'About Us',
    schemaType: 'AboutPage',
  },
  guide: {
    title: 'Bodhgaya & Gaya Travel Guide | Namaste Tour & Travels Bihar',
    description:
      'Bodhgaya, Gaya & Mahabodhi Temple travel guide by Namaste Tour & Travels: Best season, Gaya Airport & rail distances, temple timings, rules & pilgrim FAQs.',
    keywords:
      'Bodhgaya travel guide, Bodh Gaya Gaya Bihar guide, Mahabodhi Temple timings rules, Gaya airport to Bodhgaya distance, best time to visit Bodh Gaya, Bodh Gaya to Rajgir Nalanda distance, Namaste Tour & Travels FAQs',
    breadcrumbName: 'Travel Guide & FAQs',
    schemaType: 'FAQPage',
  },
  contact: {
    title: 'Contact Namaste Tour & Travels | Bodhgaya, Gaya, Bihar Taxi',
    description:
      'Book AC cars, Gaya Airport taxi & tours near Mahabodhi Temple & Birla Dharmshala, Bodhgaya, Gaya, Bihar. Call/WhatsApp +91 6205 146 060 · namastetourtrav@gmail.com.',
    keywords:
      'contact Namaste Tour & Travels Bodhgaya, Namaste Tour Travels phone number Gaya, taxi booking near Mahabodhi Temple, Gaya railway station cab booking, WhatsApp car booking Bodhgaya Bihar, Birla Dharmshala Bodh Gaya',
    breadcrumbName: 'Contact Us',
    schemaType: 'ContactPage',
  },
};

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => {
    el!.setAttribute(key, value);
  });
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Dynamically synchronizes title, meta description, keywords, OpenGraph,
 * Twitter Card, canonical URL, and per-page BreadcrumbList/WebPage JSON-LD
 * whenever the active page changes.
 */
export function usePageSeo(activePage: PageId) {
  useEffect(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;

    const seo = PAGE_SEO[activePage];
    const origin = window.location.origin;
    const baseUrl = `${origin}${window.location.pathname}`;
    const canonicalUrl =
      activePage === 'home' ? baseUrl : `${baseUrl}#${activePage}`;
    const ogImageUrl = `${origin}/og-image.jpg`;

    document.title = seo.title;

    upsertMeta('meta[name="description"]', {
      name: 'description',
      content: seo.description,
    });
    upsertMeta('meta[name="keywords"]', {
      name: 'keywords',
      content: seo.keywords,
    });
    upsertMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: seo.title,
    });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: seo.description,
    });
    upsertMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: canonicalUrl,
    });
    upsertMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: ogImageUrl,
    });
    upsertMeta('meta[property="og:image:secure_url"]', {
      property: 'og:image:secure_url',
      content: ogImageUrl,
    });
    upsertMeta('meta[property="og:image:width"]', {
      property: 'og:image:width',
      content: '1200',
    });
    upsertMeta('meta[property="og:image:height"]', {
      property: 'og:image:height',
      content: '630',
    });
    upsertMeta('meta[property="og:image:alt"]', {
      property: 'og:image:alt',
      content: 'Namaste Tour & Travels logo — Near Mahabodhi Temple, Bodh Gaya, Gaya, Bihar',
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: seo.title,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: seo.description,
    });
    upsertMeta('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: ogImageUrl,
    });
    upsertMeta('meta[name="twitter:image:alt"]', {
      name: 'twitter:image:alt',
      content: 'Namaste Tour & Travels logo — Near Mahabodhi Temple, Bodh Gaya, Gaya, Bihar',
    });

    upsertLink('canonical', canonicalUrl);

    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
    ];

    if (activePage !== 'home') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: seo.breadcrumbName,
        item: canonicalUrl,
      });
    }

    const dynamicSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': seo.schemaType,
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: seo.title,
          description: seo.description,
          inLanguage: 'en-IN',
          isPartOf: { '@id': `${origin}/#website` },
          about: { '@id': `${origin}/#business` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems,
        },
      ],
    };

    const scriptId = 'dynamic-page-ldjson';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(dynamicSchema);
  }, [activePage]);
}
