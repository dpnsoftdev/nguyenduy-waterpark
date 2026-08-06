import { Metadata } from "next";

import { SEOMeta } from "@/types/global";

export function generateMetadata({
  title,
  description,
  keywords = [],
  canonical,
  ogImage,
  ogType = "website",
}: SEOMeta): Metadata {
  const siteName = "Công ty Xây dựng Nguyễn Duy";
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

  return {
    title: fullTitle,
    description,
    keywords: keywords.join(", "),
    openGraph: {
      title: fullTitle,
      description,
      type: (ogType as "website" | "article") || "website",
      siteName,
      images: ogImage
        ? [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
    alternates: {
      canonical,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function generateStructuredData(type: string, data: Record<string, unknown>) {
  const baseStructuredData = {
    "@context": "https://schema.org",
    "@type": type,
    ...data,
  };

  return JSON.stringify(baseStructuredData);
}

export function generateBreadcrumbStructuredData(
  breadcrumbs: Array<{ name: string; url: string }>
) {
  return generateStructuredData("BreadcrumbList", {
    itemListElement: breadcrumbs.map((breadcrumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: breadcrumb.name,
      item: breadcrumb.url,
    })),
  });
}

export function generateLocalBusinessStructuredData() {
  return generateStructuredData("LocalBusiness", {
    name: "Công ty Xây dựng Nguyễn Duy",
    description: "Công ty chuyên thi công xây dựng, thiết kế cảnh quan, công viên nước",
    url: "https://nguyenduy.com.vn",
    telephone: "0987-654-321",
    email: "info@nguyenduy.com.vn",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Đường ABC",
      addressLocality: "TP.HCM",
      addressRegion: "TP.HCM",
      postalCode: "700000",
      addressCountry: "VN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "10.762622",
      longitude: "106.660172",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "12:00",
      },
    ],
    sameAs: ["https://facebook.com/nguyenduy", "https://linkedin.com/company/nguyenduy"],
  });
}
