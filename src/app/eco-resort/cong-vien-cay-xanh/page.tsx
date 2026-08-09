import { Metadata } from "next";
import Image from "next/image";
import { TreePine, Wind, Flower, Umbrella, Heart, Zap } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { greenParkData, ecoResortSEOKeywords } from "@/data/eco-resort";
import { CTASection } from "@/components/shared";
import { Breadcrumb } from "@/components/shared/breadcrumb";

export const metadata: Metadata = generateSEOMetadata({
  title: "Công Viên Cây Xanh - Thiết Kế Rừng Đô Thị & Không Gian Xanh | Nguyễn Duy",
  description: greenParkData.description.slice(0, 155) + "...",
  keywords: ecoResortSEOKeywords.greenPark,
  canonical: "https://nguyenduy.com.vn/eco-resort/cong-vien-cay-xanh",
});

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "tree-pine": TreePine,
  wind: Wind,
  flower: Flower,
  umbrella: Umbrella,
  heart: Heart,
  zap: Zap,
};

export default function GreenParkPage() {
  return (
    <main className="min-h-screen">
      {/* Breadcrumb Navigation */}
      <Section padding="sm" background="muted" className="pt-24 sm:pt-28">
        <Breadcrumb
          items={[
            {
              label: "Trang chủ",
              href: "/",
            },
            {
              label: "Eco Resort",
              href: "/eco-resort",
            },
            {
              label: "Công Viên Cây Xanh",
            },
          ]}
        />
      </Section>

      {/* Hero Section with Image */}
      <Section padding="none" background="transparent">
        <div className="relative h-[60vh] min-h-[500px]">
          <Image
            src={greenParkData.heroImage}
            alt={greenParkData.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />

          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 pb-12 sm:px-6 md:pb-16 lg:px-8">
              <div className="max-w-4xl">
                <div className="mb-4 inline-flex items-center rounded-full border border-emerald-300/30 bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                  <TreePine className="mr-2 h-4 w-4" />
                  Eco Resort
                </div>
                <h1 className="mb-4 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                  {greenParkData.title}
                </h1>
                <p className="text-xl leading-relaxed text-gray-200">
                  {greenParkData.shortDescription}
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
            <p className="text-xl leading-relaxed text-gray-700">{greenParkData.description}</p>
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
                {greenParkData.approach.title}
              </h2>
            </div>
          </div>

          {/* Approach Content */}
          <div className="mx-auto max-w-5xl">
            <div className="rounded-3xl bg-white p-8 shadow-xl md:p-12">
              <p className="text-lg leading-relaxed text-gray-700">
                {greenParkData.approach.content}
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
              <div className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
                Nguyên tắc thiết kế
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Nguyên Tắc Thiết Kế Công Viên Cây Xanh
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Áp dụng nguyên tắc thiết kế sinh thái để tạo ra không gian xanh đô thị bền vững,
                phục vụ cộng đồng và môi trường
              </p>
            </div>
          </div>

          {/* Principles Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {greenParkData.principles.map((principle, index) => {
              const Icon = iconMap[principle.icon] || TreePine;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-green-50 p-8 transition-all duration-300 hover:shadow-xl"
                >
                  <div className="space-y-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-600">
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
                Quy Trình Xây Dựng Công Viên Cây Xanh
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Quy trình 5 bước từ quy hoạch đến vận hành bền vững
              </p>
            </div>
          </div>

          {/* Process Timeline */}
          <div className="mx-auto max-w-4xl">
            <div className="space-y-8">
              {greenParkData.process.map((step, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-xl"
                >
                  <div className="flex items-start gap-6">
                    {/* Step Number */}
                    <div className="flex-shrink-0">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-green-600 shadow-lg">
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
              <div className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
                Lợi ích
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Lợi Ích Của Công Viên Xanh Đô Thị
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Mang lại giá trị toàn diện cho môi trường, kinh tế và cộng đồng
              </p>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            {greenParkData.benefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 p-8 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-600">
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
                Tiện ích & dịch vụ
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Các Tiện Ích Trong Công Viên
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Không gian đa chức năng phục vụ nhu cầu đa dạng của cộng đồng
              </p>
            </div>
          </div>

          {/* Features List */}
          <div className="mx-auto max-w-4xl">
            <div className="rounded-3xl bg-white p-8 shadow-xl md:p-12">
              <div className="grid gap-6 md:grid-cols-2">
                {greenParkData.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="h-2 w-2 flex-shrink-0 rounded-full bg-emerald-600" />
                    <span className="text-lg text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Stats Section */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
                Tác động
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Tác Động Của Không Gian Xanh
              </h2>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
            {/* 1 */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 p-8 text-center">
              <div className="mb-2 text-4xl font-bold text-emerald-600">30%</div>
              <p className="font-medium text-gray-700">Giảm nhiệt độ đô thị</p>
            </div>

            {/* 2 */}
            <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 p-8 text-center">
              <div className="mb-2 text-4xl font-bold text-blue-600">40%</div>
              <p className="font-medium text-gray-700">Cải thiện chất lượng không khí</p>
            </div>

            {/* 3 */}
            <div className="rounded-2xl bg-gradient-to-br from-green-50 to-teal-50 p-8 text-center">
              <div className="mb-2 text-4xl font-bold text-green-600">50%</div>
              <p className="font-medium text-gray-700">Tăng giá trị bất động sản</p>
            </div>

            {/* 4 */}
            <div className="rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 p-8 text-center">
              <div className="mb-2 text-4xl font-bold text-cyan-600">15–20°C</div>
              <p className="font-medium text-gray-700">Mức giảm nhiệt độ bề mặt</p>
            </div>

            {/* 5 */}
            <div className="rounded-2xl bg-gradient-to-br from-lime-50 to-green-50 p-8 text-center">
              <div className="mb-2 text-4xl font-bold text-lime-600">10–15 m²</div>
              <p className="font-medium text-gray-700">Không gian xanh đề xuất/người</p>
            </div>

            {/* 6 */}
            <div className="rounded-2xl bg-gradient-to-br from-teal-50 to-emerald-50 p-8 text-center">
              <div className="mb-2 text-4xl font-bold text-teal-600">5–10 dB</div>
              <p className="font-medium text-gray-700">Giảm tiếng ồn nhờ cây xanh</p>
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
              <div className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
                Thư viện ảnh
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                {greenParkData.gallery.title}
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Các dự án công viên xanh đô thị tiêu biểu
              </p>
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            {greenParkData.gallery.images.map((image, index) => (
              <div
                key={index}
                className="group relative h-80 overflow-hidden rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl"
              >
                <Image
                  src={image}
                  alt={`${greenParkData.title} - Hình ${index + 1}`}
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
        title="Xây Dựng Công Viên Xanh Phát Triển Cộng Đồng"
        description="Liên hệ với chúng tôi để nhận tư vấn miễn phí về quy hoạch và xây dựng công viên cây xanh đô thị bền vững"
        buttons={[{ label: "Liên hệ tư vấn", href: "/lien-he", variant: "primary" }]}
      />
    </main>
  );
}
