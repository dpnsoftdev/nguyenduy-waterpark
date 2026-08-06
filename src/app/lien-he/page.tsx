import { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { ContactForm } from "@/components/forms/contact-form";
import { companyInfo } from "@/data/company";

export const metadata: Metadata = generateSEOMetadata({
  title: "Liên hệ Công ty Xây dựng Nguyễn Duy",
  description:
    "Liên hệ với Công ty Xây dựng Nguyễn Duy. Địa chỉ, số điện thoại, email, và biểu mẫu liên hệ. Chúng tôi sẵn sàng tư vấn 24/7.",
  keywords: ["liên hệ", "nguyễn duy", "công ty xây dựng", "điện thoại", "địa chỉ", "email"],
  canonical: "https://nguyenduy.com.vn/lien-he",
});

const contactMethods = [
  {
    id: "phone",
    icon: Phone,
    title: "Gọi cho chúng tôi",
    description: "Gọi trực tiếp để tư vấn ngay",
    content: companyInfo.hotline,
    link: `tel:${companyInfo.hotline}`,
  },
  {
    id: "email",
    icon: Mail,
    title: "Gửi email",
    description: "Gửi email để nhận phản hồi chi tiết",
    content: companyInfo.email,
    link: `mailto:${companyInfo.email}`,
  },
  {
    id: "location",
    icon: MapPin,
    title: "Đến thăm",
    description: "Ghé thăm văn phòng chính của chúng tôi",
    content: companyInfo.address,
    link: companyInfo.googleMapsUrl,
  },
];

const businessHours = [
  { day: "Thứ 2 - Thứ 6", hours: "08:00 - 17:00" },
  { day: "Thứ 7", hours: "08:00 - 12:00" },
  { day: "Chủ nhật", hours: "Đóng cửa" },
];

const offices = [
  {
    city: "TP.HCM",
    address: "123 Đường ABC, Phường XYZ, Quận 1, TP.HCM",
    phone: "0987 654 321",
    email: "tphcm@nguyenduy.com.vn",
  },
  {
    city: "Hà Nội",
    address: "456 Đường DEF, Phường UVW, Quận Hoàn Kiếm, Hà Nội",
    phone: "0912 345 678",
    email: "hanoi@nguyenduy.com.vn",
  },
  {
    city: "Đà Nẵng",
    address: "789 Đường GHI, Phường RST, Quận Hải Châu, Đà Nẵng",
    phone: "0898 765 432",
    email: "danang@nguyenduy.com.vn",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <MessageSquare className="mr-2 h-4 w-4" />
              Liên hệ
            </div>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Hãy{" "}
              <span className="relative text-blue-600">
                Liên Hệ
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-blue-200"
                  viewBox="0 0 200 12"
                  fill="currentColor"
                >
                  <path d="M0,8 Q100,0 200,8 L200,12 L0,12 Z" />
                </svg>
              </span>{" "}
              Với Chúng Tôi
            </h1>

            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600 sm:text-xl">
              Chúng tôi sẵn sàng lắng nghe và trợ giúp bạn 24/7. Hãy liên hệ qua các cách dưới đây
            </p>
          </div>
        </div>
      </Section>

      {/* Contact Methods */}
      <Section padding="xl" background="muted" className="relative overflow-hidden">
        <div className="space-y-16">
          {/* Contact Methods Grid */}
          <div className="grid gap-8 md:grid-cols-3">
            {contactMethods.map((method) => {
              const IconComponent = method.icon;
              return (
                <Link key={method.id} href={method.link} target="_blank" rel="noopener noreferrer">
                  <div className="h-full cursor-pointer rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100">
                      <IconComponent className="h-7 w-7 text-blue-600" />
                    </div>

                    <h3 className="mb-2 text-xl font-bold text-gray-900">{method.title}</h3>

                    <p className="mb-4 text-sm leading-relaxed text-gray-600">
                      {method.description}
                    </p>

                    <p className="text-lg font-semibold text-blue-600">{method.content}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Business Hours */}
      <Section padding="xl" background="white" className="relative overflow-hidden">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Hours */}
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <Clock className="mr-2 h-4 w-4" />
              Giờ làm việc
            </div>

            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Giờ Làm Việc
            </h2>

            <div className="space-y-4">
              {businessHours.map((schedule, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-xl bg-gradient-to-r from-blue-50 to-blue-100 p-4"
                >
                  <span className="font-semibold text-gray-900">{schedule.day}</span>
                  <span className="font-bold text-blue-600">{schedule.hours}</span>
                </div>
              ))}
            </div>

            <div className="rounded-lg border-l-4 border-green-600 bg-green-50 p-6">
              <p className="font-semibold text-green-900">
                💡 Tip: Hãy liên hệ qua email để nhận phản hồi chi tiết về dự án của bạn
              </p>
            </div>
          </div>

          {/* Quick Contact */}
          <div className="rounded-2xl bg-gray-50 p-8 shadow-lg">
            <h3 className="mb-6 text-2xl font-bold text-gray-900">Gửi tin nhắn cho chúng tôi</h3>
            <p className="mb-6 text-gray-600">
              Điền biểu mẫu dưới đây và chúng tôi sẽ liên hệ lại bạn trong 24 giờ.
            </p>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Tên của bạn"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <input
                type="email"
                placeholder="Email của bạn"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <textarea
                placeholder="Tin nhắn của bạn"
                rows={4}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <Button className="w-full rounded-lg bg-blue-600 py-3 text-lg font-semibold text-white hover:bg-blue-700">
                Gửi tin nhắn
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Offices */}
      <Section padding="xl" background="muted" className="relative overflow-hidden">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                <MapPin className="mr-2 h-4 w-4" />
                Văn phòng
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Các Văn Phòng
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Chúng tôi có văn phòng tại các thành phố chính
              </p>
            </div>
          </div>

          {/* Offices Grid */}
          <div className="grid gap-8 md:grid-cols-3">
            {offices.map((office, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mb-6 border-b-2 border-blue-600 pb-6">
                  <h3 className="text-2xl font-bold text-gray-900">{office.city}</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-blue-600" />
                    <div>
                      <p className="mb-1 text-sm uppercase text-gray-500">Địa chỉ</p>
                      <p className="leading-relaxed text-gray-700">{office.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone className="mt-1 h-5 w-5 flex-shrink-0 text-blue-600" />
                    <div>
                      <p className="mb-1 text-sm uppercase text-gray-500">Điện thoại</p>
                      <Link
                        href={`tel:${office.phone}`}
                        className="font-semibold text-blue-600 hover:text-blue-700"
                      >
                        {office.phone}
                      </Link>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Mail className="mt-1 h-5 w-5 flex-shrink-0 text-blue-600" />
                    <div>
                      <p className="mb-1 text-sm uppercase text-gray-500">Email</p>
                      <Link
                        href={`mailto:${office.email}`}
                        className="font-semibold text-blue-600 hover:text-blue-700"
                      >
                        {office.email}
                      </Link>
                    </div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="mt-6 w-full rounded-lg border-2 border-blue-600 py-2 text-blue-600 hover:bg-blue-50"
                >
                  <Link href={office.address}>Xem bản đồ</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Full Contact Form */}
      <Section padding="xl" background="white" className="relative overflow-hidden">
        <div className="space-y-12">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Gửi Yêu Cầu Của Bạn
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Điền biểu mẫu dưới đây để chúng tôi có thể liên hệ bạn soonest.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="w-full">
            <ContactForm />
          </div>
        </div>
      </Section>
    </main>
  );
}
