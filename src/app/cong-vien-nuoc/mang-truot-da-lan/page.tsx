import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Zap,
  Shield,
  Gauge,
  Users,
  CheckCircle,
  TrendingUp,
  Clock,
  Ruler,
} from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = generateSEOMetadata({
  title: "Máng Trượt Đa Làn - Thiết Kế & Thi Công Chuyên Nghiệp | Nguyễn Duy",
  description:
    "Chuyên thiết kế và thi công máng trượt nước đa làn với độ cao 25m, tốc độ 40km/h. Vật liệu composite cao cấp, an toàn tuyệt đối. Phù hợp mọi lứa tuổi.",
  keywords: [
    "máng trượt nước",
    "water slides",
    "máng trượt đa làn",
    "thiết kế máng trượt",
    "thi công máng trượt",
    "tube slides",
    "body slides",
    "racing slides",
    "vật liệu composite",
    "an toàn máng trượt",
    "công viên nước",
    "Việt Nam",
  ],
  canonical: "https://nguyenduy.com.vn/cong-vien-nuoc/mang-truot-da-lan",
});

const slideTypes = [
  {
    name: "Racing Slides",
    title: "Máng Trượt Đua Tốc Độ",
    description: "Hệ thống 4-6 làn đua song song, tạo cảm giác thi đua hấp dẫn",
    image: "/images/services/waterpark.jpg",
    features: ["4-6 làn trượt song song", "Độ cao 15-20m", "Chiều dài 80-120m", "Tốc độ 25-35km/h"],
    suitable: "Thanh thiếu niên và người lớn",
  },
  {
    name: "Tube Slides",
    title: "Máng Trượt Phao Đơn/Đôi",
    description: "Trượt bằng phao cao su với các đoạn cong thú vị và an toàn",
    image: "/images/services/waterpark-hero.jpg",
    features: [
      "Phao đơn hoặc đôi",
      "Đường kính ống 2.5-3m",
      "Độ dài đến 200m",
      "Các khúc cong 360°",
    ],
    suitable: "Cả gia đình, mọi lứa tuổi",
  },
];
const slideSpecs = [
  {
    category: "Kích thước & Thiết kế",
    specs: [
      { label: "Độ cao tối đa", value: "25 m" },
      { label: "Chiều dài tối đa", value: "200 m" },
      { label: "Số làn tối đa", value: "6 làn" },
      { label: "Độ nghiêng", value: "15-45°" },
    ],
  },
  {
    category: "Hiệu suất & Tốc độ",
    specs: [
      { label: "Tốc độ tối đa", value: "40 km/h" },
      { label: "Lưu lượng người", value: "240 người/h/làn" },
      { label: "Trọng lượng tối đa", value: "120 kg/người" },
      { label: "Độ tuổi tối thiểu", value: "8 tuổi" },
    ],
  },
  {
    category: "Vật liệu & An toàn",
    specs: [
      { label: "Chất liệu", value: "Composite FRP" },
      { label: "Độ dày thành", value: "8-12 mm" },
      { label: "Khả năng chống UV", value: "15+ năm" },
      { label: "Hệ số ma sát", value: "0.08-0.12" },
    ],
  },
];

const safetyFeatures = [
  {
    title: "Thiết kế ergonomic",
    description: "Thiết kế phù hợp với cơ thể người, giảm tối đa chấn thương",
    icon: <Users className="h-6 w-6" />,
  },
  {
    title: "Bề mặt chống trượt",
    description: "Khu vực xuất phát có bề mặt chống trượt đặc biệt",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    title: "Hệ thống cảm biến",
    description: "Cảm biến tự động phát hiện người trượt và điều khiển nước",
    icon: <Gauge className="h-6 w-6" />,
  },
  {
    title: "Khu vực đáp",
    description: "Bể đáp sâu đủ với hệ thống giảm chấn hiệu quả",
    icon: <Zap className="h-6 w-6" />,
  },
];

const materialAdvantages = [
  "Chống tia UV và thời tiết khắc nghiệt trong 15+ năm",
  "Bề mặt nhẵn, giảm ma sát để tăng tốc độ trượt",
  "Khả năng chống ăn mòn của chlorine và hóa chất",
  "Dễ dàng vệ sinh và bảo trì hàng ngày",
  "Màu sắc bền đẹp, không phai trong thời gian dài",
  "Khả năng chịu tải cao, an toàn tuyệt đối",
];
export default function WaterSlidesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="relative">
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/services/waterpark.jpg"
              alt="Máng trượt nước đa làn"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-orange-900/90 via-red-800/80 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl text-center text-white">
            <div className="space-y-6">
              <nav className="text-sm text-orange-200">
                <Link href="/cong-vien-nuoc" className="hover:text-white">
                  Công viên nước
                </Link>
                <span className="mx-2">›</span>
                <span>Máng trượt đa làn</span>
              </nav>

              <div className="inline-flex items-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur-sm">
                <Zap className="mr-2 h-5 w-5" />
                Trải nghiệm tốc độ
              </div>

              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
                Máng Trượt
                <br />
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                  Đa Làn
                </span>
              </h1>

              <p className="mx-auto max-w-3xl text-lg leading-relaxed text-orange-100 sm:text-xl">
                Cảm giác mạnh với tốc độ lên đến 40km/h, nhiều kiểu trượt đa dạng phù hợp từ trẻ em
                đến người lớn.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Slide Types Section */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-800">
                Các loại máng trượt
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Đa Dạng Kiểu
                <br />
                <span className="text-orange-600">Máng Trượt</span>
              </h2>
            </div>
          </div>

          <div className="space-y-12">
            {slideTypes.map((slide, index) => (
              <div
                key={slide.name}
                className={`flex flex-col gap-12 lg:flex-row ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="lg:w-1/2">
                  <div className="relative h-80 overflow-hidden rounded-2xl shadow-2xl">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center lg:w-1/2">
                  <div className="space-y-6">
                    <div>
                      <h3 className="mb-4 text-3xl font-bold text-gray-900">{slide.title}</h3>
                      <p className="text-lg leading-relaxed text-gray-600">{slide.description}</p>
                    </div>

                    <div className="grid gap-3 md:grid-cols-2">
                      {slide.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <CheckCircle className="h-4 w-4 flex-shrink-0 text-green-600" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-lg bg-orange-50 p-4">
                      <p className="text-orange-800">
                        <strong>Phù hợp:</strong> {slide.suitable}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
      {/* Technical Specifications */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                Thông số kỹ thuật
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Chi Tiết Kỹ Thuật
                <br />
                <span className="text-green-600">Máng Trượt</span>
              </h2>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {slideSpecs.map((category, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 shadow-lg"
              >
                <div className="bg-gradient-to-r from-orange-600 to-red-600 p-6 text-white">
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

      {/* Safety Features */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-800">
                Tính năng an toàn
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                An Toàn
                <br />
                <span className="text-red-600">Tuyệt Đối</span>
              </h2>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {safetyFeatures.map((feature, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-8 text-center shadow-lg transition-all duration-300 hover:shadow-xl"
              >
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Material Advantages */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Vật liệu cao cấp
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Composite FRP
                <br />
                <span className="text-blue-600">Chất Lượng Quốc Tế</span>
              </h2>
            </div>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="grid gap-6 md:grid-cols-2">
              {materialAdvantages.map((advantage, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-6"
                >
                  <CheckCircle className="mt-1 h-6 w-6 flex-shrink-0 text-blue-600" />
                  <p className="font-medium text-gray-900">{advantage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
      {/* Navigation to other services */}
      <Section padding="xl" background="muted">
        <div className="space-y-8">
          <h2 className="text-center text-3xl font-bold text-gray-900">Các Dịch Vụ Khác</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Link
              href="/cong-vien-nuoc/ho-tao-song"
              className="group rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-6 transition-all hover:shadow-lg"
            >
              <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-blue-600">
                Hồ Tạo Sóng
              </h3>
              <p className="text-sm text-gray-600">Trải nghiệm như ở bãi biển thật</p>
            </Link>
            <Link
              href="/cong-vien-nuoc/nha-lien-hoan"
              className="group rounded-2xl bg-gradient-to-br from-green-50 to-green-100 p-6 transition-all hover:shadow-lg"
            >
              <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-green-600">
                Nhà Liên Hoàn
              </h3>
              <p className="text-sm text-gray-600">Khu vui chơi đa tầng cho trẻ em</p>
            </Link>
            <Link
              href="/cong-vien-nuoc/song-luoi"
              className="group rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 p-6 transition-all hover:shadow-lg"
            >
              <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-purple-600">
                Sông Lười
              </h3>
              <p className="text-sm text-gray-600">Thư giãn trôi dạt êm ái</p>
            </Link>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Muốn có máng trượt đa làn tại dự án của bạn?"
        description="Liên hệ để được tư vấn thiết kế và báo giá máng trượt phù hợp với không gian và ngân sách."
        buttons={[
          {
            label: "Tư vấn thiết kế",
            href: "/lien-he",
            variant: "primary",
            icon: <ArrowRight className="h-4 w-4" />,
            iconDirection: "right",
          },
          {
            label: "Xem dự án đã thực hiện",
            href: "/du-an",
            variant: "secondary",
          },
        ]}
        gradient="from-orange-600 to-red-700"
      />
    </main>
  );
}
