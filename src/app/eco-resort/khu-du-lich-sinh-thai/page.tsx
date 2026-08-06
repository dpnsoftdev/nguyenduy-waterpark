import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  ShieldCheck,
  UsersRound,
  Sprout,
  Landmark,
  GraduationCap,
  TrendingUp,
} from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { ecoTourismData, ecoResortSEOKeywords } from "@/data/eco-resort";
import { CTASection } from "@/components/shared";

export const metadata: Metadata = generateSEOMetadata({
  title: "Khu Du Lịch Sinh Thái - Phát Triển Du Lịch Bền Vững & Bảo Tồn | Nguyễn Duy",
  description: ecoTourismData.description.slice(0, 155) + "...",
  keywords: ecoResortSEOKeywords.ecoTourism,
  canonical: "https://nguyenduy.com.vn/eco-resort/khu-du-lich-sinh-thai",
});

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "shield-check": ShieldCheck,
  "users-round": UsersRound,
  sprout: Sprout,
  landmark: Landmark,
  "graduation-cap": GraduationCap,
  "trending-up": TrendingUp,
};

export default function EcoTourismPage() {
  return (
    <main className="min-h-screen">
      {/* Breadcrumb Navigation */}
      <Section padding="sm" background="muted" className="pt-24 sm:pt-28">
        <nav className="flex items-center space-x-2 text-sm">
          <Link href="/" className="text-gray-500 hover:text-gray-700">
            Trang chủ
          </Link>
          <span className="text-gray-400">/</span>
          <Link href="/eco-resort" className="text-gray-500 hover:text-gray-700">
            Eco Resort
          </Link>
          <span className="text-gray-400">/</span>
          <span className="font-medium text-gray-900">Khu Du Lịch Sinh Thái</span>
        </nav>
      </Section>

      {/* Hero Section with Image */}
      <Section padding="none" background="transparent">
        <div className="relative h-[60vh] min-h-[500px]">
          <Image
            src={ecoTourismData.heroImage}
            alt={ecoTourismData.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />

          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 pb-12 sm:px-6 md:pb-16 lg:px-8">
              <div className="max-w-4xl">
                <div className="mb-4 inline-flex items-center rounded-full border border-teal-300/30 bg-teal-500/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                  <MapPin className="mr-2 h-4 w-4" />
                  Eco Resort
                </div>
                <h1 className="mb-4 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                  {ecoTourismData.title}
                </h1>
                <p className="text-xl leading-relaxed text-gray-200">
                  {ecoTourismData.shortDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Introduction Section */}
      <Section padding="xl" background="white">
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl leading-relaxed text-gray-700">{ecoTourismData.description}</p>
          </div>
        </div>
      </Section>

      {/* Approach Section */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Phương pháp
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                {ecoTourismData.approach.title}
              </h2>
            </div>
          </div>

          {/* Approach Content */}
          <div className="mx-auto max-w-5xl">
            <div className="rounded-3xl bg-white p-8 shadow-xl md:p-12">
              <p className="text-lg leading-relaxed text-gray-700">
                {ecoTourismData.approach.content}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Principles Section */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-800">
                Nguyên tắc phát triển
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Nguyên Tắc Du Lịch Sinh Thái Tái Tạo
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Vượt xa việc giảm thiểu tác động, chúng tôi tạo ra lợi ích tích cực cho môi trường,
                văn hóa và cộng đồng địa phương
              </p>
            </div>
          </div>

          {/* Principles Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {ecoTourismData.principles.map((principle, index) => {
              const Icon = iconMap[principle.icon] || MapPin;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 to-cyan-50 p-8 transition-all duration-300 hover:shadow-xl"
                >
                  <div className="space-y-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal-600">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{principle.title}</h3>
                    <p className="leading-relaxed text-gray-600">{principle.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Process Section */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Quy trình thực hiện
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Quy Trình Phát Triển Du Lịch Sinh Thái
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Quy trình 5 bước từ đánh giá đến vận hành bền vững
              </p>
            </div>
          </div>

          {/* Process Timeline */}
          <div className="mx-auto max-w-4xl">
            <div className="space-y-8">
              {ecoTourismData.process.map((step, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-xl"
                >
                  <div className="flex items-start gap-6">
                    {/* Step Number */}
                    <div className="flex-shrink-0">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-600 shadow-lg">
                        <span className="text-2xl font-bold text-white">{step.step}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-2">
                      <h3 className="mb-3 text-2xl font-bold text-gray-900">{step.title}</h3>
                      <p className="text-lg leading-relaxed text-gray-600">{step.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Benefits Section */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-800">
                Lợi ích
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Lợi Ích Của Du Lịch Sinh Thái
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Tạo giá trị bền vững cho môi trường, kinh tế và xã hội
              </p>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            {ecoTourismData.benefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 p-8 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-teal-600">
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-bold text-gray-900">{benefit.title}</h3>
                    <p className="leading-relaxed text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Features Section */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Dịch vụ & tiện ích
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Các Dịch Vụ Khu Du Lịch Sinh Thái
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Trải nghiệm toàn diện kết nối con người với thiên nhiên và văn hóa
              </p>
            </div>
          </div>

          {/* Features List */}
          <div className="mx-auto max-w-4xl">
            <div className="rounded-3xl bg-white p-8 shadow-xl md:p-12">
              <div className="grid gap-6 md:grid-cols-2">
                {ecoTourismData.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="h-2 w-2 flex-shrink-0 rounded-full bg-teal-600" />
                    <span className="text-lg text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Case Study Section */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-800">
                Nghiên cứu điển hình
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Mô Hình Du Lịch Sinh Thái Cộng Đồng
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Kết quả từ 6 năm nghiên cứu và triển khai tại Đà Nẵng, Việt Nam
              </p>
            </div>
          </div>

          {/* Case Study Content */}
          <div className="mx-auto max-w-5xl">
            <div className="rounded-3xl border border-teal-100 bg-gradient-to-br from-teal-50 to-cyan-50 p-8 md:p-12">
              <div className="space-y-6">
                <p className="text-lg leading-relaxed text-gray-700">
                  Dự án thí điểm dọc thung lũng sông Cu Đê gần thành phố Đà Nẵng đã phát triển một
                  mô hình du lịch phù hợp với văn hóa địa phương và nhạy cảm với sinh thái, dẫn đến
                  cải thiện thu nhập và kinh tế xã hội, bảo vệ môi trường và hạ tầng phân tán tác
                  động thấp.
                </p>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl bg-white p-6">
                    <h4 className="mb-3 text-xl font-bold text-gray-900">Chuyển Đổi Sinh Kế</h4>
                    <p className="text-gray-600">
                      Từ phụ thuộc vào tài nguyên sang nền kinh tế du lịch sinh thái đa dạng thông
                      qua huy động và trao quyền cho cộng đồng địa phương, bao gồm dân tộc thiểu số
                      Cơ Tu.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white p-6">
                    <h4 className="mb-3 text-xl font-bold text-gray-900">Phát Triển Liên Kết</h4>
                    <p className="text-gray-600">
                      Bao gồm phục hồi văn hóa, bảo tồn môi trường, nông lâm nghiệp thích ứng, phát
                      triển kỹ năng, quản trị hợp tác xã, hạ tầng phân tán và đa dạng hóa thu nhập.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Gallery Section */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-800">
                Thư viện ảnh
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                {ecoTourismData.gallery.title}
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Hình ảnh từ các dự án du lịch sinh thái tiêu biểu
              </p>
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            {ecoTourismData.gallery.images.map((image, index) => (
              <div
                key={index}
                className="group relative h-80 overflow-hidden rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl"
              >
                <Image
                  src={image}
                  alt={`${ecoTourismData.title} - Hình ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Phát Triển Khu Du Lịch Sinh Thái Bền Vững"
        description="Liên hệ với chúng tôi để nhận tư vấn miễn phí về phát triển khu du lịch sinh thái kết hợp bảo tồn và phát triển cộng đồng"
        buttons={[{ label: "Liên hệ tư vấn", href: "/lien-he", variant: "primary" }]}
        gradient="from-teal-600 to-cyan-600"
        background="white"
      />
    </main>
  );
}
