import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { companyInfo } from "@/data/company";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingContactButtons } from "@/components/layout/floating-contact-buttons";
import { BackToTop } from "@/components/layout/back-to-top";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: companyInfo.name,
    template: `%s | ${companyInfo.name}`,
  },
  description: `${companyInfo.slogan}. Chuyên thi công xây dựng, thiết kế cảnh quan, công viên nước và các công trình sinh thái. Liên hệ: ${companyInfo.hotline}`,
  keywords: [
    "xây dựng",
    "thiết kế cảnh quan",
    "công viên nước",
    "eco resort",
    "hồ bơi sinh thái",
    "núi nhân tạo",
    companyInfo.name,
  ],
  authors: [{ name: companyInfo.name }],
  creator: companyInfo.name,
  publisher: companyInfo.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: companyInfo.name,
    title: companyInfo.name,
    description: companyInfo.slogan,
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
  verification: {
    // Add verification codes when available
    // google: "verification-code",
    // yandex: "verification-code",
    // yahoo: "verification-code",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full w-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full min-w-full max-w-full flex-col overflow-x-hidden bg-white text-gray-900">
        {/* Global Layout Components */}
        <Header />

        {/* Main Content */}
        <main className="w-full flex-1 overflow-x-hidden pt-16 lg:pt-20">{children}</main>

        {/* Global Footer */}
        <Footer />

        {/* Floating Elements */}
        <FloatingContactButtons />
        <BackToTop />
      </body>
    </html>
  );
}
