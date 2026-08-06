interface ServiceStructuredDataProps {
  service: {
    name: string;
    description: string;
    category: string;
    provider: string;
    url: string;
    image?: string;
    priceRange?: string;
    serviceType: string;
  };
}

export function ServiceStructuredData({ service }: ServiceStructuredDataProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.description,
    "category": service.category,
    "provider": {
      "@type": "Organization",
      "name": service.provider,
      "url": "https://nguyenduy.com.vn"
    },
    "url": service.url,
    "serviceType": service.serviceType,
    "areaServed": {
      "@type": "Country",
      "name": "Vietnam"
    },
    ...(service.image && {
      "image": service.image
    }),
    ...(service.priceRange && {
      "priceRange": service.priceRange
    })
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}