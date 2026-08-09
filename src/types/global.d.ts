// Global type definitions for the project

// EmailJS types
declare module "@emailjs/browser" {
  export function init(publicKey: string): void;
  export function send(
    serviceID: string,
    templateID: string,
    templateParams?: Record<string, unknown>,
    options?: {
      publicKey?: string;
      blockHeadless?: boolean;
      blockList?: {
        list?: string[];
        watchVariable?: string;
      };
      limitRate?: {
        throttle?: number;
        id?: string;
      };
    }
  ): Promise<{ status: number; text: string }>;
}

// Common component props
export interface BaseProps {
  className?: string;
  children?: React.ReactNode;
}

// Navigation types
export interface NavigationItem {
  label: string;
  href: string;
  children?: NavigationItem[];
}

// Project types
export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  images: string[];
  coverImage: string;
  status: "completed" | "in-progress" | "design-consultation";
  location?: string;
  year?: number;
  area?: string;
  client?: string;
}

// Service types
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features?: string[];
  image?: string;
  href?: string;
}

// News/Article types
export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  publishedAt: string;
  category: string;
  tags?: string[];
}

// Contact form types
export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

// Company information types
export interface CompanyInfo {
  name: string;
  slogan: string;
  hotline: string;
  email: string;
  address: string;
  googleMapsUrl: string;
  socialLinks: {
    facebook?: string;
    zalo?: string;
    linkedin?: string;
  };
}

// SEO types
export interface SEOMeta {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  ogImage?: string;
  ogType?: string;
}

// Page component props
export interface PageProps {
  params: Record<string, string>;
  searchParams: Record<string, string | string[] | undefined>;
}

// Animation variants for Framer Motion
export interface AnimationVariants {
  hidden: {
    opacity?: number;
    y?: number;
    x?: number;
    scale?: number;
  };
  visible: {
    opacity?: number;
    y?: number;
    x?: number;
    scale?: number;
    transition?: {
      duration?: number;
      delay?: number;
      ease?: string | number[];
      stagger?: number;
    };
  };
  [key: string]: any;
}

// Image types
export interface OptimizedImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  placeholder?: "blur" | "empty";
  blurDataURL?: string;
}

// Gallery types
export interface GalleryImage extends OptimizedImage {
  id: string;
  caption?: string;
  category?: string;
}

// Statistics types
export interface Statistic {
  id: string;
  label: string;
  value: string | number;
  suffix?: string;
  icon?: string;
}

export {};
