import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Droplets, Leaf, Fish, CheckCircle, Heart, Zap, Sun } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import {
  ecoPoolTypes,
  aquaticPlants,
  filtrationSystem,
  operationalAdvantages,
  seasonalCare,
  technicalSpecs,
} from "./data";

export const metadata: Metadata = generateSEOMetadata({
  title: "Hồ Bơi Sinh Thái - Hồ Bơi Tự Nhiên Không Hóa Chất | Nguyễn Duy",
  description:
    "Thiết kế và thi công hồ bơi sinh thái 100% không hóa chất, hệ thống lọc sinh học tự nhiên. An toàn cho sức khỏe, thân thiện môi trường, chi phí vận hành thấp.",
  keywords: [
    "hồ bơi sinh thái",
    "eco pool",
    "natural swimming pool",
    "hồ bơi tự nhiên",
    "không hóa chất",
    "hệ thống lọc sinh học",
    "thực vật thủy sinh",
    "hồ bơi thân thiện môi trường",
    "biopool",
    "organic pool",
    "swimming pond",
    "hồ bơi xanh",
    "bền vững",
    "Việt Nam",
  ],
  canonical: "https://nguyenduy.com.vn/ho-va-nui/ho-boi-sinh-thai",
});

export const healthBenefits = [
  {
    benefit: "An toàn cho da",
    description: "Không có chlorine và hóa chất, an toàn cho làn da nhạy cảm và trẻ em",
    icon: <Heart className="h-6 w-6" />,
  },
  {
    benefit: "Tốt cho hô hấp",
    description: "Không khí xung quanh giàu oxy từ thực vật, tốt cho hệ hô hấp",
    icon: <Leaf className="h-6 w-6" />,
  },
  {
    benefit: "Giảm stress tự nhiên",
    description: "Âm thanh nước chảy và cảnh quan xanh giúp thư giãn tinh thần",
    icon: <Sun className="h-6 w-6" />,
  },
  {
    benefit: "Kết nối thiên nhiên",
    description: "Trải nghiệm bơi như trong môi trường tự nhiên hoang sơ",
    icon: <Fish className="h-6 w-6" />,
  },
];

export default function EcoSwimmingPoolPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent">
        <div className="relative">
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/services/eco-pool.jpg"
              alt="Hồ bơi sinh thái tự nhiên"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 via-green-800/80 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl px-8 py-16 text-center text-white">
            <div className="space-y-6">
              <nav className="text-sm text-emerald-200">
                <Link href="/ho-va-nui" className="hover:text-white">
                  Hồ và Núi
                </Link>
                <span className="mx-2">›</span>
                <span>Hồ bơi sinh thái</span>
              </nav>

              <div className="inline-flex items-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur-sm">
                <Droplets className="mr-2 h-5 w-5" />
                100% không hóa chất
              </div>

              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
                Hồ Bơi Sinh Thái
                <br />
                <span className="bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                  Tự Nhiên Hoàn Toàn
                </span>
              </h1>

              <p className="mx-auto max-w-3xl text-lg leading-relaxed text-emerald-100 sm:text-xl">
                Trải nghiệm bơi lội trong môi trường tự nhiên hoàn toàn, không hóa chất, với hệ
                thống lọc sinh học và thực vật thủy sinh.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Eco Pool Types */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
                Hai loại hình chính
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Phong Cách
                <br />
                <span className="text-emerald-600">Hồ Sinh Thái</span>
              </h2>
            </div>
          </div>

          <div className="space-y-12">
            {ecoPoolTypes.map((pool, index) => (
              <div
                key={index}
                className={`flex flex-col gap-12 lg:flex-row ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="lg:w-1/2">
                  <div className="relative h-80 overflow-hidden rounded-2xl shadow-2xl">
                    <Image
                      src={pool.image}
                      alt={pool.title}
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
                      <div className="mb-2 text-sm font-semibold text-emerald-600">{pool.type}</div>
                      <h3 className="mb-4 text-3xl font-bold text-gray-900">{pool.title}</h3>
                      <p className="text-lg leading-relaxed text-gray-600">{pool.description}</p>
                    </div>

                    <div className="grid gap-3 md:grid-cols-2">
                      {pool.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <CheckCircle className="h-4 w-4 flex-shrink-0 text-green-600" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <div className="rounded-lg bg-blue-100 px-4 py-2">
                        <span className="text-sm font-medium text-blue-800">
                          Khu bơi: {pool.swimArea}
                        </span>
                      </div>
                      <div className="rounded-lg bg-green-100 px-4 py-2">
                        <span className="text-sm font-medium text-green-800">
                          Khu lọc: {pool.regenerationArea}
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
      {/* Filtration System */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Hệ thống lọc sinh học
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Ba Khu Vực
                <br />
                <span className="text-blue-600">Lọc Tự Nhiên</span>
              </h2>
              <p className="text-lg leading-relaxed text-gray-600">
                Hệ thống 3 khu vực làm việc cùng nhau để tạo ra nước trong suốt hoàn toàn tự nhiên
              </p>
            </div>
          </div>

          <div className="space-y-8">
            {filtrationSystem.map((zone, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 shadow-lg"
              >
                <div className="flex flex-col lg:flex-row">
                  <div className="bg-gradient-to-br from-blue-600 to-cyan-700 p-8 text-white lg:w-1/3">
                    <div className="space-y-4">
                      <div className="text-sm font-semibold opacity-90">{zone.zone}</div>
                      <h3 className="text-2xl font-bold">{zone.title}</h3>
                      <p className="leading-relaxed opacity-90">{zone.description}</p>
                      <div className="inline-block rounded-full bg-white/20 px-3 py-1 text-sm font-medium">
                        Độ sâu: {zone.depth}
                      </div>
                    </div>
                  </div>

                  <div className="p-8 lg:w-2/3">
                    <h4 className="mb-4 text-lg font-semibold text-gray-900">Chức năng chính:</h4>
                    <div className="grid gap-3 md:grid-cols-2">
                      {zone.functions.map((func, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <CheckCircle className="h-4 w-4 flex-shrink-0 text-blue-600" />
                          <span className="text-gray-700">{func}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Aquatic Plants */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                Thực vật thủy sinh
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Hệ Thống Thực Vật
                <br />
                <span className="text-green-600">Lọc Sinh Học</span>
              </h2>
              <p className="text-lg leading-relaxed text-gray-600">
                Các loài thực vật được chọn lọc kỹ càng để tạo hệ sinh thái cân bằng và hiệu quả
              </p>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {aquaticPlants.map((category, index) => (
              <div key={index} className="rounded-2xl bg-white p-8 shadow-lg">
                <div className="mb-6 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-600">
                    <Leaf className="h-8 w-8 text-white" />
                  </div>
                </div>

                <h3 className="mb-6 text-center text-xl font-bold text-gray-900">
                  {category.category}
                </h3>

                <div className="space-y-4">
                  {category.plants.map((plant, idx) => (
                    <div key={idx} className="rounded-lg bg-green-50 p-4">
                      <h4 className="mb-2 font-semibold text-green-900">{plant.name}</h4>
                      <p className="text-sm text-green-700">{plant.function}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Health Benefits */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-800">
                Lợi ích sức khỏe
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                An Toàn Cho
                <br />
                <span className="text-red-600">Sức Khỏe</span>
              </h2>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {healthBenefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-red-50 to-pink-50 p-6 text-center"
              >
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white">
                    {benefit.icon}
                  </div>
                </div>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{benefit.benefit}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      {/* Operational Advantages */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-800">
                Ưu điểm vận hành
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Tiết Kiệm
                <br />
                <span className="text-orange-600">Chi Phí</span>
              </h2>
              <p className="text-lg leading-relaxed text-gray-600">
                Hồ bơi sinh thái mang lại nhiều lợi ích kinh tế và vận hành vượt trội
              </p>
            </div>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="grid gap-6 md:grid-cols-2">
              {operationalAdvantages.map((advantage, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 rounded-2xl bg-white p-6 shadow-lg"
                >
                  <Zap className="mt-1 h-6 w-6 flex-shrink-0 text-orange-600" />
                  <p className="font-medium text-gray-900">{advantage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Technical Specifications */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-800">
                Thông số kỹ thuật
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Chi Tiết
                <br />
                <span className="text-purple-600">Kỹ Thuật</span>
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

      {/* Seasonal Care */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800">
                Bảo trì theo mùa
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Chăm Sóc
                <br />
                <span className="text-amber-600">Ququanh Năm</span>
              </h2>
              <p className="text-lg leading-relaxed text-gray-600">
                Hướng dẫn chăm sóc hồ bơi sinh thái theo từng mùa trong năm
              </p>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {seasonalCare.map((season, index) => (
              <div key={index} className="rounded-2xl bg-white p-6 shadow-lg">
                <div className="mb-6">
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{season.season}</h3>
                  <div className="h-1 w-16 rounded bg-amber-600"></div>
                </div>

                <div className="space-y-3">
                  {season.activities.map((activity, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-600" />
                      <span className="text-sm text-gray-700">{activity}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Navigation to other services */}
      <Section padding="xl" background="white">
        <div className="space-y-8">
          <h2 className="text-center text-3xl font-bold text-gray-900">Dịch Vụ Liên Quan</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/ho-va-nui/nui-nhan-tao"
              className="group rounded-2xl bg-gradient-to-br from-stone-50 to-amber-100 p-8 transition-all hover:shadow-lg"
            >
              <h3 className="mb-4 text-2xl font-bold text-gray-900 group-hover:text-stone-600">
                Núi Nhân Tạo
              </h3>
              <p className="mb-4 text-gray-600">Cảnh quan núi đá tự nhiên với thác nước hùng vĩ</p>
              <div className="flex items-center font-semibold text-stone-600">
                <span>Khám phá thêm</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              href="/ho-va-nui"
              className="group rounded-2xl bg-gradient-to-br from-emerald-50 to-green-100 p-8 transition-all hover:shadow-lg"
            >
              <h3 className="mb-4 text-2xl font-bold text-gray-900 group-hover:text-emerald-600">
                Tổng Quan Hồ & Núi
              </h3>
              <p className="mb-4 text-gray-600">Xem toàn bộ dịch vụ cảnh quan sinh thái</p>
              <div className="flex items-center font-semibold text-emerald-600">
                <span>Xem tất cả</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Muốn có hồ bơi sinh thái riêng tại nhà?"
        description="Liên hệ ngay để được tư vấn thiết kế hồ bơi sinh thái phù hợp, mang thiên nhiên trong lành đến không gian sống của bạn."
        buttons={[
          {
            label: "Tư vấn thiết kế miễn phí",
            href: "/lien-he",
            variant: "primary",
            icon: <ArrowRight className="h-4 w-4" />,
            iconDirection: "right",
          },
          {
            label: "Xem hồ bơi mẫu",
            href: "/du-an",
            variant: "secondary",
          },
        ]}
      />
    </main>
  );
}
