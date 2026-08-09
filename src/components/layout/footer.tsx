import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { companyInfo } from "@/data/company";
import { footerNavigation } from "@/data/navigation";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full max-w-full overflow-hidden bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto w-full max-w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="space-y-8 lg:gap-12">
          {/* Company Information */}
          <div className="lg:grid lg:grid-cols-4 lg:gap-12">
            <div className="lg:col-span-2">
              <div className="mb-6 flex items-center space-x-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600">
                  <span className="text-xl font-bold text-white">ND</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold">{companyInfo.name}</h2>
                  <p className="text-sm text-gray-300">{companyInfo.slogan}</p>
                </div>
              </div>

              <div className="mb-6 space-y-4">
                {/* Address */}
                <div className="flex items-start space-x-3">
                  <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-400" />
                  <div>
                    <p className="leading-relaxed text-gray-300">{companyInfo.address}</p>
                    <Link
                      href={companyInfo.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm text-blue-400 transition-colors hover:text-blue-300"
                    >
                      Xem trên bản đồ →
                    </Link>
                  </div>
                </div>

                {/* Phone */}
                <Link
                  href={`tel:${companyInfo.hotline}`}
                  className="flex items-center space-x-3 text-gray-300 transition-colors hover:text-white"
                >
                  <Phone className="h-5 w-5 text-blue-400" />
                  <span>{companyInfo.hotline}</span>
                </Link>

                {/* Email */}
                <Link
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-center space-x-3 text-gray-300 transition-colors hover:text-white"
                >
                  <Mail className="h-5 w-5 text-blue-400" />
                  <span>{companyInfo.email}</span>
                </Link>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {companyInfo.socialLinks.facebook && (
                  <Link
                    href={companyInfo.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 transition-colors hover:bg-blue-600"
                    aria-label="Facebook"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </Link>
                )}
                {companyInfo.socialLinks.linkedin && (
                  <Link
                    href={companyInfo.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 transition-colors hover:bg-blue-600"
                    aria-label="LinkedIn"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                    </svg>
                  </Link>
                )}
                {companyInfo.socialLinks.zalo && (
                  <Link
                    href={companyInfo.socialLinks.zalo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 transition-colors hover:bg-blue-600"
                    aria-label="Zalo"
                  >
                    <span className="text-sm font-bold">Z</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Navigation Links - Side by side on mobile */}
            <div className="grid grid-cols-2 gap-8 pt-8 lg:col-span-2 lg:gap-12">
              {/* Company Links */}
              <div>
                <h3 className="mb-6 text-lg font-semibold">Công ty</h3>
                <ul className="space-y-3">
                  {footerNavigation.company.map((item, index) => (
                    <li key={`li-fot-${index}`}>
                      <Link
                        href={item.href}
                        className="text-gray-300 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Services Links */}
              <div>
                <h3 className="mb-6 text-lg font-semibold">Dịch vụ</h3>
                <ul className="space-y-3">
                  {footerNavigation.services.map((item, index) => (
                    <li key={`ft-nav-${index}`}>
                      <Link
                        href={item.href}
                        className="text-gray-300 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* Call to Action */}
        <Separator className="my-8 bg-gray-700" />
      </div>

      {/* Copyright */}
      <div className="w-full max-w-full border-t border-gray-700">
        <div className="container mx-auto w-full max-w-full px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between space-y-2 sm:flex-row sm:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} {companyInfo.name}. Tất cả quyền được bảo lưu.
            </p>
            {/* <div className="flex space-x-6 text-sm text-gray-400">
              <Link href="/chinh-sach-bao-mat" className="transition-colors hover:text-white">
                Chính sách bảo mật
              </Link>
              <Link href="/dieu-khoan-su-dung" className="transition-colors hover:text-white">
                Điều khoản sử dụng
              </Link>
            </div> */}
          </div>
        </div>
      </div>
    </footer>
  );
}
