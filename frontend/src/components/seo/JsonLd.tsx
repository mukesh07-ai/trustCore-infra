import React from 'react';
import { Project } from '@/types/project';

export function LocalBusinessJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': 'https://trustcoreinfra.com/#realestateagent',
    name: 'TrustCore Infra',
    telephone: '+917788800049',
    email: 'trustcoreinfra@gmail.com',
    url: 'https://trustcoreinfra.com',
    logo: 'https://trustcoreinfra.com/logo.svg',
    image: 'https://trustcoreinfra.com/og-image.jpg',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sector 18',
      addressLocality: 'Noida',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201301',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 28.5706,
      longitude: 77.3219,
    },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00',
      closes: '19:00',
    }],
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Noida' },
      { '@type': 'AdministrativeArea', name: 'Greater Noida' },
      { '@type': 'AdministrativeArea', name: 'Noida Extension' },
      { '@type': 'AdministrativeArea', name: 'Yamuna Expressway' }
    ],
    sameAs: [
      'https://www.facebook.com/trustcoreinfra',
      'https://www.instagram.com/trustcoreinfra',
      'https://www.linkedin.com/company/trustcoreinfra'
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface PropertyListingJsonLdProps {
  project: Project;
}

export function PropertyListingJsonLd({ project }: PropertyListingJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: project.metaTitle || project.name,
    description: project.metaDescription || project.description,
    url: `https://trustcoreinfra.com/projects/${project.slug}`,
    about: {
      '@type': 'RealEstateAgreement',
      identifier: project.rera !== 'N/A' ? project.rera : undefined,
      description: project.description,
      price: {
        '@type': 'MonetaryAmount',
        currency: project.price.currency,
        value: project.price.min,
        description: `Starting from ${project.price.label}`
      },
      offeredBy: {
        '@type': 'RealEstateAgent',
        name: 'TrustCore Infra',
        telephone: '+917788800049'
      }
    },
    image: [project.coverImage, ...project.gallery.slice(0, 2)],
    address: {
      '@type': 'PostalAddress',
      streetAddress: project.location,
      addressLocality: project.area,
      addressRegion: project.city,
      addressCountry: 'IN'
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
