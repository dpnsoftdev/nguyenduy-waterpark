import { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Hammer } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import { mainServices } from "@/data/services";

export const metadata: Metadata = generateSEOMetadata({
  title: "Dịch vụ Công ty Xây dựng Nguyễn Duy",
  description:
    "Xem các dịch vụ chính của Công ty Xây dựng Nguyễn Duy: thi công xây dựng, thiết kế kiến trúc, cảnh quan sân vườn, công viên nước, hồ bơi sinh thái.",
  keywords: [
    "dịch vụ xây dựng",
    "thiết kế cảnh quan",
    "công viên nước",
    "hồ bơi sinh thái",
    "eco resort",
  ],
  canonical: "https://nguyenduy.com.vn/dich-vu",
});

const whyChooseOurServices = [
  {
    title: "Kinh nghiệm",
    description: "15+ năm kinh nghiệm trong ngành xây dựng và thiết kế",
  },
  {
    title: "Chất lượng",
    description: "Đảm bảo chất lượng cao với tiêu chuẩn quốc tế",
  },
  {
    title: "Sáng tạo",
    description: "Thiết kế độc đáo và phù hợp với nhu cầu từng khách hàng",
  },
  {
    title: "Bền vững",
    description: "Phát triển các giải pháp thân thiện với môi trường",
  },
  {
    title: "Giá cạnh tranh",
    description: "Giá cả hợp lý với chất lượng tốt nhất",
  },
  {
    title: "Hỗ trợ 24/7",
    description: "Tư vấn và hỗ trợ mọi lúc, mọi nơi",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <Hammer className="mr-2 h-4 w-4" />
              Dịch vụ
            </div>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Các Dịch Vụ{" "}
              <span className="relative text-blue-600">
                Chính
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-blue-200"
                  viewBox="0 0 200 12"
                  fill="currentColor"
                >
                  <path d="M0,8 Q100,0 200,8 L200,12 L0,12 Z" />
                </svg>
              </span>
            </h1>

            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600 sm:text-xl">
              Chúng tôi cung cấp đa dạng dịch vụ thiết kế và thi công với chất lượng cao từ các công
              trình nhỏ đến các dự án phức tạp.
            </p>
          </div>
        </div>
      </Section>

      {/* Main Services Section */}
      <Section padding="xl" background="muted" className="relative overflow-hidden">
        <div className="space-y-16">
          {/* Services Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {mainServices.map((service) => (
              <div
                key={service.id}
                className="overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Service Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image || "/images/services/default.jpg"}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="space-y-6 p-6">
                  <div>
                    <h3 className="mb-2 text-xl font-bold text-gray-900">{service.title}</h3>
                    <p className="leading-relaxed text-gray-600">{service.description}</p>
                  </div>

                  {/* Features List */}
                  {service.features && (
                    <ul className="space-y-2">
                      {service.features.slice(0, 4).map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                          <div className="mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-600" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* CTA Link */}
                  <div className="flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700">
                    <span>Tìm hiểu thêm</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Why Choose Our Services */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Tại sao chọn chúng tôi
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Dịch vụ tại Nguyễn Duy
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Chúng tôi cam kết mang đến các dịch vụ chất lượng cao với chi phí hợp lý
              </p>
            </div>
          </div>

          {/* Why Choose Grid */}
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-3">
            {whyChooseOurServices.map((reason, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 p-8 transition-all duration-300 hover:shadow-lg"
              >
                <div className="mb-4 flex items-center space-x-3">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{reason.title}</h3>
                </div>
                <p className="leading-relaxed text-gray-600">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Service Process Section */}
      <Section padding="xl" background="muted" className="relative overflow-hidden">
        <div className="space-y-16 pb-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                Quy trình
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Quy Trình Thực Hiện Dịch Vụ
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Chúng tôi theo dõi từng bước để đảm bảo chất lượng tốt nhất
              </p>
            </div>
          </div>

          {/* Process Steps */}
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              {
                step: 1,
                title: "Tư vấn",
                description: "Nghe tư vấn nhu cầu của khách hàng",
              },
              {
                step: 2,
                title: "Khảo sát",
                description: "Khảo sát địa hình và điều kiện",
              },
              {
                step: 3,
                title: "Thiết kế",
                description: "Thiết kế phương án tối ưu",
              },
              {
                step: 4,
                title: "Thi công",
                description: "Thực hiện dự án theo tiến độ",
              },
            ].map((process, index) => (
              <div
                key={index}
                className="flex h-full flex-col justify-between rounded-2xl bg-white p-8 text-center shadow-lg transition-all duration-300 hover:shadow-2xl"
              >
                <div>
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                    {process.step}
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">{process.title}</h3>
                  <p className="text-sm text-gray-600">{process.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <CTASection
          padding="none"
          title="Bạn cần dịch vụ của chúng tôi?"
          description="Liên hệ với chúng tôi ngay để nhận tư vấn miễn phí từ đội ngũ chuyên gia."
          buttons={[
            { label: "Liên hệ ngay", href: "/lien-he", variant: "primary" },
            { label: "Xem dự án", href: "/du-an", variant: "secondary" },
          ]}
        />
      </Section>
    </main>
  );
}
