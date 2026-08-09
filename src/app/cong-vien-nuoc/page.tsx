import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Waves, Shield, Hammer, Users, Star, CheckCircle } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { ROUTES_IMAGE } from "@/constants";

export const metadata: Metadata = generateSEOMetadata({
  title: "Công Viên Nước - Thiết Kế & Thi Công Chuyên Nghiệp | Nguyễn Duy",
  description:
    "Chuyên thiết kế và thi công công viên nước với hồ tạo sóng, máng trượt đa làn, nhà liên hoàn và sông lười. 15+ năm kinh nghiệm với tiêu chuẩn quốc tế. Liên hệ tư vấn miễn phí.",
  keywords: [
    "công viên nước",
    "hồ tạo sóng",
    "máng trượt nước",
    "nhà liên hoàn",
    "sông lười",
    "thiết kế công viên nước",
    "thi công công viên nước",
    "công viên giải trí",
    "khu vui chơi dưới nước",
    "hệ thống lọc nước",
    "an toàn công viên nước",
    "Việt Nam",
  ],
  canonical: "https://nguyenduy.com.vn/cong-vien-nuoc",
});

const waterParkServices = [
  {
    id: "ho-tao-song",
    title: "Hồ Tạo Sóng",
    description:
      "Hồ bơi tạo sóng hiện đại với công nghệ tiên tiến, mang lại trải nghiệm như tại bãi biển",
    image: `${ROUTES_IMAGE.CONG_VIEN_NUOC.HO_TAO_SONG}/hero.jpg`,
    href: "/cong-vien-nuoc/ho-tao-song",
    features: [
      "Sóng cao tối đa 2.5m",
      "Diện tích rộng 1000m²",
      "Hệ thống an toàn tiêu chuẩn quốc tế",
    ],
  },
  {
    id: "mang-truot-da-lan",
    title: "Máng Trượt Đa Làn",
    description: "Các loại máng trượt đa dạng từ tốc độ cao đến gia đình, phù hợp mọi lứa tuổi",
    image: `${ROUTES_IMAGE.CONG_VIEN_NUOC.MANG_TRUOT_DA_LAN}/hero.jpg`,
    href: "/cong-vien-nuoc/mang-truot-da-lan",
    features: ["Độ cao tối đa 25m", "Tốc độ 40km/h", "Chất liệu composite chống trơn trượt"],
  },
  {
    id: "nha-lien-hoan",
    title: "Nhà Liên Hoàn",
    description: "Khu vui chơi đa tầng dành cho trẻ em với nhiều hoạt động hấp dẫn và an toàn",
    image: `${ROUTES_IMAGE.CONG_VIEN_NUOC.NHA_LIEN_HOAN}/hero.jpg`,
    href: "/cong-vien-nuoc/nha-lien-hoan",
    features: ["3-4 tầng vui chơi", "Chất liệu thân thiện trẻ em", "Hệ thống phun nước đa dạng"],
  },
  {
    id: "song-luoi",
    title: "Sông Lười",
    description: "Dòng sông nhân tạo chảy êm đềm để thư giãn và tận hưởng không gian yên tĩnh",
    image: `${ROUTES_IMAGE.CONG_VIEN_NUOC.SONG_LUOI}/hero.jpg`,
    href: "/cong-vien-nuoc/song-luoi",
    features: ["Chiều dài 500-800m", "Độ sâu 1.2m", "Tốc độ chảy 0.5m/s"],
  },
];

const constructionProcess = [
  {
    step: 1,
    title: "Khảo sát & Tư vấn",
    description: "Khảo sát địa hình, phân tích nhu cầu và đưa ra phương án tối ưu",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    step: 2,
    title: "Thiết kế 3D",
    description: "Thiết kế chi tiết với mô hình 3D cho khách hàng dễ dàng hình dung",
    icon: <Hammer className="h-6 w-6" />,
  },
  {
    step: 3,
    title: "Thi công chuyên nghiệp",
    description: "Đội ngũ kỹ thuật giàu kinh nghiệm với thiết bị hiện đại",
    icon: <Users className="h-6 w-6" />,
  },
  {
    step: 4,
    title: "Bàn giao & Bảo hành",
    description: "Kiểm tra chất lượng, đào tạo vận hành và bảo hành dài hạn",
    icon: <Star className="h-6 w-6" />,
  },
];

const whyChooseUs = [
  "15+ năm kinh nghiệm trong ngành công viên nước",
  "Đội ngũ kỹ sư chuyên môn cao được đào tạo quốc tế",
  "Sử dụng công nghệ và thiết bị tiên tiến nhất",
  "Tuân thủ nghiêm ngặt các tiêu chuẩn an toàn quốc tế",
  "Dịch vụ hậu mãi và bảo trì chuyên nghiệp",
  "Chi phí cạnh tranh với chất lượng đảm bảo",
];

const technicalStandards = [
  {
    title: "An toàn tuyệt đối",
    description: "Tuân thủ tiêu chuẩn ASTM F24 Committee và EN 1069 châu Âu",
    icon: <Shield className="h-8 w-8" />,
  },
  {
    title: "Chất lượng vượt trội",
    description: "Sử dụng vật liệu composite chất lượng cao, chống UV và ăn mòn",
    icon: <Star className="h-8 w-8" />,
  },
  {
    title: "Công nghệ tiên tiến",
    description: "Hệ thống lọc nước hiện đại, tự động hóa và tiết kiệm năng lượng",
    icon: <Waves className="h-8 w-8" />,
  },
];

export default function WaterParkPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent">
        <div className="relative">
          {/* Background Image */}
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/services/waterpark-hero.jpg"
              alt="Công viên nước hiện đại"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/70 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl px-8 py-16 text-center text-white">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur-sm">
                <Waves className="mr-2 h-5 w-5" />
                Chuyên gia công viên nước
              </div>

              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
                Công Viên Nước
                <br />
                <span className="relative bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Đẳng Cấp Quốc Tế
                </span>
              </h1>

              <p className="mx-auto max-w-3xl text-lg leading-relaxed text-blue-100 sm:text-xl">
                Thiết kế và thi công công viên nước hiện đại với công nghệ tiên tiến, đảm bảo an
                toàn và mang lại trải nghiệm giải trí tuyệt vời cho mọi lứa tuổi.
              </p>

              <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:justify-center">
                <Button size="lg" className="bg-cyan-500 text-white hover:bg-cyan-600">
                  <Link href="#dich-vu" className="flex items-center gap-2">
                    Xem dịch vụ
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  <Link href="/lien-he" className="flex items-center gap-2">
                    Tư vấn miễn phí
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Services Overview Section */}
      <Section id="dich-vu" padding="xl" background="muted">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Dịch vụ chính
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Các Hạng Mục Thi Công
                <br />
                <span className="text-blue-600">Công Viên Nước</span>
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Chúng tôi cung cấp đầy đủ các dịch vụ từ thiết kế đến thi công và vận hành công viên
                nước
              </p>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
            {waterParkServices.map((service) => (
              <div
                key={service.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Service Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                  {/* Floating title */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-6 p-6">
                  <p className="leading-relaxed text-gray-600">{service.description}</p>

                  {/* Features List */}
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="mr-3 h-4 w-4 flex-shrink-0 text-green-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA Link */}
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700"
                  >
                    <span>Tìm hiểu chi tiết</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Technical Standards Section */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                Tiêu chuẩn kỹ thuật
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Cam Kết Chất Lượng
                <br />
                <span className="text-green-600">Tiêu Chuẩn Quốc Tế</span>
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Mọi công trình của chúng tôi đều tuân thủ nghiêm ngặt các tiêu chuẩn an toàn và chất
                lượng quốc tế
              </p>
            </div>
          </div>

          {/* Standards Grid */}
          <div className="grid gap-8 md:grid-cols-3">
            {technicalStandards.map((standard, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 p-8 text-center transition-all duration-300 hover:shadow-lg"
              >
                <div className="mb-4 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white">
                    {standard.icon}
                  </div>
                </div>
                <h3 className="mb-4 text-xl font-bold text-gray-900">{standard.title}</h3>
                <p className="leading-relaxed text-gray-600">{standard.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Construction Process Section */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-800">
                Quy trình thi công
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Quy Trình Thi Công
                <br />
                <span className="text-orange-600">Chuyên Nghiệp</span>
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Quy trình 4 bước được chuẩn hóa đảm bảo chất lượng và tiến độ tối ưu
              </p>
            </div>
          </div>

          {/* Process Steps */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {constructionProcess.map((process, index) => (
              <div
                key={index}
                className="relative rounded-2xl bg-white p-8 text-center shadow-lg transition-all duration-300 hover:shadow-2xl"
              >
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-orange-600 text-sm font-bold text-white">
                  {process.step}
                </div>

                {/* Icon */}
                <div className="mb-4 flex justify-center pt-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                    {process.icon}
                  </div>
                </div>

                <h3 className="mb-3 text-lg font-bold text-gray-900">{process.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Why Choose Us Section */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-800">
                Lý do chọn chúng tôi
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Tại Sao Chọn <span className="text-purple-600">Nguyễn Duy?</span>
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Chúng tôi là đối tác đáng tin cậy với nhiều ưu thế vượt trội
              </p>
            </div>
          </div>

          {/* Advantages Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((advantage, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 rounded-2xl bg-gradient-to-r from-purple-50 to-purple-100 p-6 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-purple-600">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <p className="font-medium text-gray-900">{advantage}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Bạn muốn xây dựng công viên nước?"
        description="Liên hệ với chúng tôi ngay để nhận tư vấn miễn phí và báo giá chi tiết từ đội ngũ chuyên gia hàng đầu."
        buttons={[
          {
            label: "Tư vấn miễn phí",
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
        gradientType="aqua"
      />
    </main>
  );
}
