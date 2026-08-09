import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mountain, Droplets, TreePine, CheckCircle, Ruler, Shield } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import {
  constructionTechniques,
  ecosystemBenefits,
  maintenanceGuide,
  mountainTypes,
  technicalSpecs,
  waterfallIntegration,
} from "./data";
import { ROUTES_IMAGE } from "@/constants";

export const metadata: Metadata = generateSEOMetadata({
  title: "Núi Nhân Tạo - Thiết Kế & Thi Công Cảnh Quan Núi Đá Tự Nhiên | Nguyễn Duy",
  description:
    "Chuyên thiết kế và thi công núi nhân tạo với vật liệu đá tự nhiên, độ cao linh hoạt 3-50m. Tích hợp thác nước, cảnh quan và hệ sinh thái bền vững. Tư vấn miễn phí.",
  keywords: [
    "núi nhân tạo",
    "artificial mountain",
    "thiết kế núi đá",
    "thi công núi nhân tạo",
    "cảnh quan núi nước",
    "đá tự nhiên",
    "thác nước nhân tạo",
    "rockwork landscape",
    "fake mountain",
    "cảnh quan resort",
    "thiết kế địa hình",
    "eco landscape",
    "Việt Nam",
  ],
  canonical: "https://nguyenduy.com.vn/ho-va-nui/nui-nhan-tao",
});

export default function ArtificialMountainPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent">
        <div className="relative">
          <div className="absolute inset-0 -z-10">
            <Image
              src={`${ROUTES_IMAGE.HO_VA_NUI.NUI_NHAN_TAO}/hero.jpg`}
              alt="Núi nhân tạo cảnh quan"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-stone-800/80 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl px-8 py-16 text-center text-white">
            <div className="space-y-6">
              <nav className="text-sm text-gray-300">
                <Link href="/ho-va-nui" className="hover:text-white">
                  Hồ và Núi
                </Link>
                <span className="mx-2">›</span>
                <span>Núi nhân tạo</span>
              </nav>

              <div className="inline-flex items-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur-sm">
                <Mountain className="mr-2 h-5 w-5" />
                Tạo dựng cảnh quan núi non
              </div>

              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
                Núi Nhân Tạo
                <br />
                <span className="bg-gradient-to-r from-stone-400 to-amber-400 bg-clip-text text-transparent">
                  Cảnh Quan Hùng Vĩ
                </span>
              </h1>

              <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-200 sm:text-xl">
                Tái hiện vẻ đẹp hùng vĩ của thiên nhiên với công nghệ hiện đại, tạo điểm nhấn ấn
                tượng và môi trường sống trong lành.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Mountain Types */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-stone-100 px-4 py-2 text-sm font-semibold text-stone-800">
                Phong cách thiết kế
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Hai Phong Cách <span className="text-stone-600">Núi Nhân Tạo</span>
              </h2>
            </div>
          </div>

          <div className="space-y-12">
            {mountainTypes.map((mountain, index) => (
              <div
                key={index}
                className={`flex flex-col gap-12 lg:flex-row ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="lg:w-1/2">
                  <div className="relative h-80 overflow-hidden rounded-2xl shadow-2xl">
                    <Image
                      src={mountain.image}
                      alt={mountain.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>
                </div>

                <div className="flex flex-col justify-center lg:w-1/2">
                  <div className="space-y-6">
                    <div>
                      <div className="mb-2 text-sm font-semibold text-stone-600">
                        {mountain.type}
                      </div>
                      <h3 className="mb-4 text-3xl font-bold text-gray-900">{mountain.title}</h3>
                      <p className="text-lg leading-relaxed text-gray-600">
                        {mountain.description}
                      </p>
                    </div>

                    <div className="grid gap-3 md:grid-cols-2">
                      {mountain.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <CheckCircle className="h-4 w-4 flex-shrink-0 text-green-600" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <div className="rounded-lg bg-stone-100 px-4 py-2">
                        <span className="text-sm font-medium text-stone-800">
                          <Ruler className="mr-1 inline h-4 w-4" />
                          Độ cao: {mountain.height}
                        </span>
                      </div>
                      <div className="rounded-lg bg-blue-100 px-4 py-2">
                        <span className="text-sm font-medium text-blue-800">
                          Phù hợp: {mountain.suitable}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
      {/* Construction Techniques */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-800">
                Công nghệ thi công
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Kỹ Thuật Thi Công
                <br />
                <span className="text-orange-600">Chuyên Nghiệp</span>
              </h2>
            </div>
          </div>

          <div className="space-y-12">
            {constructionTechniques.map((tech, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-gradient-to-br from-orange-50 to-red-50 shadow-lg"
              >
                <div className="p-8">
                  <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                      <h3 className="mb-4 text-2xl font-bold text-gray-900">{tech.technique}</h3>
                      <p className="mb-6 text-lg leading-relaxed text-gray-600">
                        {tech.description}
                      </p>

                      <div>
                        <h4 className="mb-3 font-semibold text-gray-900">Quy trình thực hiện:</h4>
                        <div className="space-y-2">
                          {tech.process.map((step, idx) => (
                            <div key={idx} className="flex items-center space-x-3">
                              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white">
                                {idx + 1}
                              </div>
                              <span className="text-gray-700">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-4 font-semibold text-gray-900">Ưu điểm nổi bật:</h4>
                      <div className="space-y-3">
                        {tech.advantages.map((advantage, idx) => (
                          <div key={idx} className="flex items-center space-x-3">
                            <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-600" />
                            <span className="text-gray-700">{advantage}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Waterfall Integration */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Tích hợp thác nước
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Hệ Thống Thác Nước <span className="text-blue-600">Tích Hợp</span>
              </h2>
              <p className="text-lg leading-relaxed text-gray-600">
                Thác nước không chỉ tạo vẻ đẹp mà còn mang lại âm thanh thiên nhiên thư giãn
              </p>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {waterfallIntegration.map((waterfall, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-xl"
              >
                <div className="mb-6 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600">
                    <Droplets className="h-8 w-8 text-white" />
                  </div>
                </div>

                <h3 className="mb-4 text-center text-xl font-bold text-gray-900">
                  {waterfall.type}
                </h3>
                <p className="mb-6 text-center leading-relaxed text-gray-600">
                  {waterfall.description}
                </p>

                <div className="mb-4 space-y-2">
                  <h4 className="font-semibold text-gray-900">Thông số:</h4>
                  {waterfall.specs.map((spec, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                      <span className="text-sm text-gray-700">{spec}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-lg bg-blue-50 p-3 text-center">
                  <span className="text-sm font-medium text-blue-800">{waterfall.effect}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Ecosystem Benefits */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                Lợi ích sinh thái
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Tác Động Tích Cực
                <br />
                <span className="text-green-600">Đến Môi Trường</span>
              </h2>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {ecosystemBenefits.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 p-8"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-green-600">
                    <TreePine className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-bold text-gray-900">{item.benefit}</h3>
                    <p className="mb-3 leading-relaxed text-gray-600">{item.description}</p>
                    <div className="rounded-lg bg-green-100 px-3 py-2">
                      <span className="text-sm font-medium text-green-800">{item.impact}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
      {/* Technical Specifications */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-800">
                Thông số kỹ thuật
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Chi Tiết <span className="text-purple-600">Kỹ Thuật</span>
              </h2>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {technicalSpecs.map((category, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 shadow-lg"
              >
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
                  <h3 className="text-xl font-bold">{category.category}</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {category.specs.map((spec, idx) => (
                      <div key={idx} className="flex justify-between border-b border-gray-200 pb-2">
                        <span className="text-gray-600">{spec.label}</span>
                        <span className="font-semibold text-gray-900">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Maintenance Guide */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800">
                Bảo trì & Vận hành
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Hướng Dẫn <span className="text-amber-600">Bảo Trì</span>
              </h2>
              <p className="text-lg leading-relaxed text-gray-600">
                Quy trình bảo trì định kỳ đảm bảo núi nhân tạo luôn đẹp và bền vững
              </p>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {maintenanceGuide.map((guide, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 p-8 shadow-lg"
              >
                <div className="mb-6">
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{guide.period}</h3>
                  <div className="h-1 w-16 rounded bg-amber-600"></div>
                </div>

                <div className="space-y-3">
                  {guide.tasks.map((task, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <Shield className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-600" />
                      <span className="text-sm text-gray-700">{task}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Navigation to other services */}
      <Section padding="xl" background="muted">
        <div className="space-y-8">
          <h2 className="text-center text-3xl font-bold text-gray-900">Dịch Vụ Liên Quan</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/ho-va-nui/ho-boi-sinh-thai"
              className="group rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-100 p-8 transition-all hover:shadow-lg"
            >
              <h3 className="mb-4 text-2xl font-bold text-gray-900 group-hover:text-blue-600">
                Hồ Bơi Sinh Thái
              </h3>
              <p className="mb-4 text-gray-600">
                Hồ bơi tự nhiên không hóa chất, thân thiện môi trường
              </p>
              <div className="flex items-center font-semibold text-blue-600">
                <span>Tìm hiểu thêm</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              href="/ho-va-nui"
              className="group rounded-2xl bg-gradient-to-br from-green-50 to-emerald-100 p-8 transition-all hover:shadow-lg"
            >
              <h3 className="mb-4 text-2xl font-bold text-gray-900 group-hover:text-green-600">
                Tổng Quan Hồ & Núi
              </h3>
              <p className="mb-4 text-gray-600">
                Xem toàn bộ dịch vụ cảnh quan núi và hồ sinh thái
              </p>
              <div className="flex items-center font-semibold text-green-600">
                <span>Xem tất cả</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Muốn có núi nhân tạo tại dự án của bạn?"
        description="Liên hệ ngay để được tư vấn thiết kế núi nhân tạo độc đáo, tạo điểm nhấn ấn tượng cho không gian sống."
        buttons={[
          {
            label: "Tư vấn thiết kế miễn phí",
            href: "/lien-he",
            variant: "primary",
            icon: <ArrowRight className="h-4 w-4" />,
            iconDirection: "right",
          },
          {
            label: "Xem portfolio",
            href: "/du-an",
            variant: "secondary",
          },
        ]}
      />
    </main>
  );
}
