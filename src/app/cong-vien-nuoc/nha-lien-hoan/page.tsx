import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Home,
  Shield,
  Users,
  Heart,
  CheckCircle,
  Baby,
  Sparkles,
  Target,
} from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = generateSEOMetadata({
  title: "Nhà Liên Hoàn - Khu Vui Chơi Đa Tầng An Toàn Cho Trẻ Em | Nguyễn Duy",
  description:
    "Thiết kế và thi công nhà liên hoàn 3-4 tầng với hệ thống phun nước đa dạng, vật liệu an toàn cho trẻ em. Khu vui chơi tương tác hấp dẫn và giáo dục.",
  keywords: [
    "nhà liên hoàn",
    "multi level play structure",
    "khu vui chơi trẻ em",
    "play house water park",
    "hệ thống phun nước",
    "vật liệu an toàn trẻ em",
    "thiết kế nhà liên hoàn",
    "thi công khu vui chơi",
    "công viên nước trẻ em",
    "hoạt động tương tác",
    "giáo dục qua vui chơi",
    "Việt Nam",
  ],
  canonical: "https://nguyenduy.com.vn/cong-vien-nuoc/nha-lien-hoan",
});

const playLevels = [
  {
    level: "Tầng 1",
    title: "Khu Vực Khám Phá",
    description: "Dành cho trẻ nhỏ 2-5 tuổi với các hoạt động nhẹ nhàng và an toàn",
    height: "0.5-1m",
    features: ["Vòi phun nước mini", "Cầu trượt nhỏ", "Khu chơi nước cạn", "Đồ chơi tương tác"],
    color: "green",
  },
  {
    level: "Tầng 2",
    title: "Khu Vực Phiêu Lưu",
    description: "Cho trẻ 5-8 tuổi với các thử thách vừa phải và thú vị",
    height: "1-2m",
    features: ["Cầu leo dây", "Đường hầm nước", "Máng trượt vừa", "Xô đổ nước lớn"],
    color: "blue",
  },
  {
    level: "Tầng 3-4",
    title: "Khu Vực Thử Thách",
    description: "Dành cho trẻ lớn 8-12 tuổi với các hoạt động đòi hỏi kỹ năng cao hơn",
    height: "2-4m",
    features: [
      "Cầu trượt dài",
      "Hệ thống phun nước áp lực",
      "Khu tương tác nhóm",
      "Xô đổ khổng lồ 1000L",
    ],
    color: "orange",
  },
];

const interactiveFeatures = [
  {
    name: "Xô Đổ Nước Khổng Lồ",
    description: "Xô chứa 1000L nước đổ xuống mỗi 3-5 phút, tạo cảm giác bất ngờ thú vị",
    icon: <Target className="h-8 w-8" />,
    specs: ["Dung tích 1000L", "Chu kỳ 3-5 phút", "Âm thanh cảnh báo", "An toàn tuyệt đối"],
  },
  {
    name: "Hệ Thống Phun Nước Đa Dạng",
    description: "Hàng trăm vòi phun với áp lực và hướng khác nhau, kích thích khả năng quan sát",
    icon: <Sparkles className="h-8 w-8" />,
    specs: ["200+ vòi phun", "5 kiểu phun khác nhau", "Điều khiển tự động", "Tiết kiệm nước"],
  },
  {
    name: "Hoạt Động Tương Tác Nhóm",
    description: "Các trò chơi đòi hỏi sự phối hợp nhóm, phát triển kỹ năng xã hội",
    icon: <Users className="h-8 w-8" />,
    specs: ["Trò chơi nhóm", "Phát triển kỹ năng", "Tương tác xã hội", "Học qua chơi"],
  },
];

const safetyStandards = [
  {
    title: "Vật liệu thân thiện trẻ em",
    description: "100% vật liệu không độc hại, chống trơn trượt và bảo vệ da trẻ nhỏ",
    icon: <Baby className="h-6 w-6" />,
  },
  {
    title: "Thiết kế bo tròn toàn bộ",
    description: "Không có góc nhọn, tất cả được bo tròn mịn màng để tránh thương tích",
    icon: <Heart className="h-6 w-6" />,
  },
  {
    title: "Hệ thống giám sát 360°",
    description: "Thiết kế mở, phụ huynh có thể quan sát con em từ mọi góc độ",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    title: "Độ cao an toàn theo lứa tuổi",
    description: "Mỗi khu vực có độ cao phù hợp, giảm thiểu nguy cơ chấn thương khi ngã",
    icon: <Target className="h-6 w-6" />,
  },
];
const developmentBenefits = [
  "Phát triển khả năng vận động thô và tinh",
  "Tăng cường sự tự tin và can đảm",
  "Học cách giải quyết vấn đề một cách sáng tạo",
  "Phát triển kỹ năng xã hội qua hoạt động nhóm",
  "Tăng cường sức khỏe thông qua vận động",
  "Khuyến khích tinh thần khám phá và học hỏi",
];

const technicalSpecs = [
  {
    category: "Kích thước tổng thể",
    specs: [
      { label: "Chiều cao tối đa", value: "4-6 m" },
      { label: "Diện tích sàn", value: "100-200 m²" },
      { label: "Sức chứa", value: "50-80 trẻ" },
      { label: "Độ tuổi", value: "2-12 tuổi" },
    ],
  },
  {
    category: "Hệ thống nước",
    specs: [
      { label: "Lưu lượng nước", value: "50-100 m³/h" },
      { label: "Số điểm phun", value: "150-300 điểm" },
      { label: "Áp lực phun", value: "0.5-2 bar" },
      { label: "Hệ thống tuần hoàn", value: "24h liên tục" },
    ],
  },
  {
    category: "An toàn & Chất lượng",
    specs: [
      { label: "Vật liệu chính", value: "Composite FRP" },
      { label: "Chống trượt", value: "Cấp độ R11-R13" },
      { label: "Chống UV", value: "15+ năm" },
      { label: "Tiêu chuẩn", value: "EN 1176, ASTM" },
    ],
  },
];

export default function MultiLevelPlayPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="relative">
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/services/construction.jpg"
              alt="Nhà liên hoàn khu vui chơi trẻ em"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 via-emerald-800/80 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl text-center text-white">
            <div className="space-y-6">
              <nav className="text-sm text-green-200">
                <Link href="/cong-vien-nuoc" className="hover:text-white">
                  Công viên nước
                </Link>
                <span className="mx-2">›</span>
                <span>Nhà liên hoàn</span>
              </nav>

              <div className="inline-flex items-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur-sm">
                <Home className="mr-2 h-5 w-5" />
                Thiết kế cho trẻ em
              </div>

              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
                Nhà Liên Hoàn
                <br />
                <span className="bg-gradient-to-r from-yellow-400 to-green-400 bg-clip-text text-transparent">
                  Khu Vui Chơi Đa Tầng
                </span>
              </h1>

              <p className="mx-auto max-w-3xl text-lg leading-relaxed text-green-100 sm:text-xl">
                Không gian vui chơi an toàn và giáo dục cho trẻ em với 3-4 tầng hoạt động đa dạng,
                phát triển toàn diện các kỹ năng.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Play Levels Section */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                Phân chia theo lứa tuổi
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Ba Tầng
                <br />
                <span className="text-green-600">Phiêu Lưu</span>
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Mỗi tầng được thiết kế riêng biệt phù hợp với từng độ tuổi và khả năng phát triển
              </p>
            </div>
          </div>

          <div className="space-y-8">
            {playLevels.map((level, index) => (
              <div key={index} className="overflow-hidden rounded-2xl bg-white shadow-lg">
                <div className="flex flex-col lg:flex-row">
                  <div
                    className={`bg-gradient-to-br from-${level.color}-600 to-${level.color}-700 p-8 text-white lg:w-1/3`}
                  >
                    <div className="space-y-4">
                      <div className="text-sm font-semibold opacity-90">{level.level}</div>
                      <h3 className="text-2xl font-bold">{level.title}</h3>
                      <p className="leading-relaxed opacity-90">{level.description}</p>
                      <div className="inline-block rounded-full bg-white/20 px-3 py-1 text-sm font-medium">
                        Độ cao: {level.height}
                      </div>
                    </div>
                  </div>

                  <div className="p-8 lg:w-2/3">
                    <h4 className="mb-4 text-lg font-semibold text-gray-900">Hoạt động chính:</h4>
                    <div className="grid gap-3 md:grid-cols-2">
                      {level.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <CheckCircle
                            className={`h-4 w-4 flex-shrink-0 text-${level.color}-600`}
                          />
                          <span className="text-gray-700">{feature}</span>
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
      {/* Interactive Features */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Tính năng tương tác
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Hoạt Động
                <br />
                <span className="text-blue-600">Tương Tác Đa Dạng</span>
              </h2>
            </div>
          </div>

          <div className="space-y-12">
            {interactiveFeatures.map((feature, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg"
              >
                <div className="flex flex-col lg:flex-row lg:items-center">
                  <div className="p-8 lg:w-2/3">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white">
                          {feature.icon}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">{feature.name}</h3>
                      </div>
                      <p className="text-lg leading-relaxed text-gray-600">{feature.description}</p>
                    </div>
                  </div>

                  <div className="bg-white p-6 lg:w-1/3">
                    <h4 className="mb-4 font-semibold text-gray-900">Thông số:</h4>
                    <div className="space-y-2">
                      {feature.specs.map((spec, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                          <span className="text-sm text-gray-700">{spec}</span>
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

      {/* Safety Standards */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-800">
                Tiêu chuẩn an toàn
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                An Toàn
                <br />
                <span className="text-red-600">Cho Trẻ Em</span>
              </h2>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {safetyStandards.map((standard, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-8 text-center shadow-lg transition-all duration-300 hover:shadow-xl"
              >
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white">
                    {standard.icon}
                  </div>
                </div>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{standard.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{standard.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Development Benefits */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-800">
                Lợi ích phát triển
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Phát Triển
                <br />
                <span className="text-purple-600">Toàn Diện</span>
              </h2>
              <p className="text-lg leading-relaxed text-gray-600">
                Vui chơi có ý nghĩa, góp phần phát triển thể chất và tinh thần cho trẻ em
              </p>
            </div>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="grid gap-6 md:grid-cols-2">
              {developmentBenefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 p-6"
                >
                  <Heart className="mt-1 h-6 w-6 flex-shrink-0 text-purple-600" />
                  <p className="font-medium text-gray-900">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
      {/* Technical Specifications */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-800">
                Thông số kỹ thuật
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Chi Tiết
                <br />
                <span className="text-orange-600">Kỹ Thuật</span>
              </h2>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {technicalSpecs.map((category, index) => (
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

      {/* Navigation to other services */}
      <Section padding="xl" background="white">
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
              <p className="text-sm text-gray-600">Trải nghiệm sóng biển giữa lòng thành phố</p>
            </Link>
            <Link
              href="/cong-vien-nuoc/mang-truot-da-lan"
              className="group rounded-2xl bg-gradient-to-br from-orange-50 to-orange-100 p-6 transition-all hover:shadow-lg"
            >
              <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-orange-600">
                Máng Trượt Đa Làn
              </h3>
              <p className="text-sm text-gray-600">Cảm giác mạnh với tốc độ cao</p>
            </Link>
            <Link
              href="/cong-vien-nuoc/song-luoi"
              className="group rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 p-6 transition-all hover:shadow-lg"
            >
              <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-purple-600">
                Sông Lười
              </h3>
              <p className="text-sm text-gray-600">Thư giãn trên dòng nước êm ái</p>
            </Link>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Muốn tạo khu vui chơi an toàn cho trẻ em?"
        description="Hãy để chúng tôi thiết kế một nhà liên hoàn độc đáo, vừa vui chơi vừa giáo dục cho các bé yêu."
        buttons={[
          {
            label: "Tư vấn thiết kế",
            href: "/lien-he",
            variant: "primary",
            icon: <ArrowRight className="h-4 w-4" />,
            iconDirection: "right",
          },
          {
            label: "Xem thư viện ý tưởng",
            href: "/du-an",
            variant: "secondary",
          },
        ]}
        gradient="from-green-600 to-emerald-700"
      />
    </main>
  );
}
