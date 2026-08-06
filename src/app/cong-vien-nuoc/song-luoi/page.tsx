import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Waves,
  Leaf,
  Clock,
  Users,
  CheckCircle,
  Wind,
  Droplets,
  Sun,
} from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = generateSEOMetadata({
  title: "Sông Lười - Dòng Sông Thư Giãn Nhân Tạo Độc Đáo | Nguyễn Duy",
  description:
    "Thiết kế và thi công sông lười dài 500-800m với tốc độ chảy êm ái 0.5m/s. Trải nghiệm thư giãn tuyệt vời giữa cảnh quan xanh mướt. Tư vấn miễn phí.",
  keywords: [
    "sông lười",
    "lazy river",
    "dòng sông nhân tạo",
    "thiết kế sông lười",
    "thi công lazy river",
    "dòng nước thư giãn",
    "trải nghiệm thả phao",
    "cảnh quan sông nước",
    "hệ thống tuần hoàn nước",
    "công viên nước",
    "nghỉ dưỡng thư giãn",
    "Việt Nam",
  ],
  canonical: "https://nguyenduy.com.vn/cong-vien-nuoc/song-luoi",
});

const lazyRiverFeatures = [
  {
    title: "Dòng Chảy Tự Nhiên",
    description: "Tốc độ chảy được tính toán kỹ lưỡng để tạo cảm giác thư giãn tối ưu",
    icon: <Waves className="h-8 w-8" />,
    specs: [
      "Tốc độ 0.3-0.7 m/s",
      "Độ sâu 1.0-1.4m",
      "Lưu lượng 200-500 m³/h",
      "Điều khiển tự động",
    ],
  },
  {
    title: "Cảnh Quan Nhiệt Đới",
    description: "Hai bên bờ được thiết kế với thực vật nhiệt đới tạo bóng mát tự nhiên",
    icon: <Leaf className="h-8 w-8" />,
    specs: ["Cây xanh bản địa", "Hệ thống tưới tự động", "Tạo bóng mát", "Không gian xanh"],
  },
  {
    title: "Trải Nghiệm Đa Dạng",
    description: "Nhiều khu vực với đặc điểm riêng biệt suốt hành trình dài 500-800m",
    icon: <Sun className="h-8 w-8" />,
    specs: ["Khu vực nắng", "Khu vực râm mát", "Thác nước mini", "Cầu qua sông"],
  },
];

const journeyZones = [
  {
    zone: "Khu vực khởi đầu",
    title: "Cổng Vào Thư Giãn",
    description: "Nơi du khách bắt đầu hành trình với ghế phao và cảm nhận dòng chảy nhẹ nhàng",
    features: [
      "Khu phát phao miễn phí",
      "Hướng dẫn an toàn",
      "Khu vực nghỉ ngơi",
      "Tủ để đồ an toàn",
    ],
    length: "50m",
    experience: "Khởi động thư giãn",
  },
  {
    zone: "Khu vực rừng nhiệt đới",
    title: "Hành Lang Xanh Mướt",
    description: "Đoạn đường qua khu vực cây xanh um tùm với âm thanh thiên nhiên nhẹ nhàng",
    features: [
      "Mái che cây xanh tự nhiên",
      "Âm thanh chim hót",
      "Thác nước nhỏ",
      "Điểm check-in đẹp",
    ],
    length: "200-300m",
    experience: "Hòa mình với thiên nhiên",
  },
  {
    zone: "Khu vực mở",
    title: "Không Gian Rộng Lớn",
    description: "Đoạn sông rộng với tầm nhìn toàn cảnh công viên và bầu trời xanh",
    features: ["Tầm nhìn 360 độ", "Ánh nắng tự nhiên", "Gió mát", "Chụp ảnh panorama"],
    length: "150-200m",
    experience: "Cảm nhận không gian thoáng đãng",
  },
  {
    zone: "Khu vực kết thúc",
    title: "Bến Đỗ Thư Thái",
    description: "Điểm kết thúc hành trình với khu vực nghỉ ngơi và dịch vụ ăn uống",
    features: ["Bàn ghế nghỉ ngơi", "Khu ăn uống nhẹ", "Wifi miễn phí", "Dịch vụ spa chân"],
    length: "50-100m",
    experience: "Hoàn thành hành trình thư giãn",
  },
];

const technicalSpecs = [
  {
    category: "Thông số thiết kế",
    specs: [
      { label: "Chiều dài tổng", value: "500-800 m" },
      { label: "Chiều rộng", value: "3-5 m" },
      { label: "Độ sâu", value: "1.0-1.4 m" },
      { label: "Tốc độ dòng chảy", value: "0.3-0.7 m/s" },
    ],
  },
  {
    category: "Hệ thống kỹ thuật",
    specs: [
      { label: "Công suất bơm", value: "50-150 kW" },
      { label: "Lưu lượng tuần hoàn", value: "200-500 m³/h" },
      { label: "Hệ thống lọc", value: "Cát + Carbon" },
      { label: "Chu kỳ lọc", value: "4-6 giờ/lần" },
    ],
  },
  {
    category: "Sức chứa & An toàn",
    specs: [
      { label: "Sức chứa", value: "150-300 người" },
      { label: "Thời gian hoàn thành", value: "30-45 phút" },
      { label: "Độ tuổi phù hợp", value: "Tất cả lứa tuổi" },
      { label: "Giám sát", value: "Camera 24/7" },
    ],
  },
];
const relaxationBenefits = [
  "Giảm stress và căng thẳng hiệu quả",
  "Cải thiện tuần hoàn máu nhờ nước mát",
  "Tăng cường sự thư giãn cho cơ bắp",
  "Kết nối với thiên nhiên và bạn bè",
  "Tạo khoảnh khắc yên tĩnh giữa cuộc sống bận rộn",
  "Phù hợp cho người cao tuổi và trẻ nhỏ",
];

const designPrinciples = [
  {
    principle: "Tự nhiên hóa",
    description: "Thiết kế mô phỏng dòng sông tự nhiên với các khúc cong và độ rộng thay đổi",
    icon: <Wind className="h-6 w-6" />,
  },
  {
    principle: "Đa trải nghiệm",
    description: "Tạo ra những trải nghiệm khác nhau qua từng đoạn đường của hành trình",
    icon: <Droplets className="h-6 w-6" />,
  },
  {
    principle: "An toàn tối ưu",
    description: "Đáy sông êm ái, không góc cạnh, độ sâu phù hợp và hệ thống cứu hộ",
    icon: <Users className="h-6 w-6" />,
  },
  {
    principle: "Bền vững môi trường",
    description: "Sử dụng hệ thống tuần hoàn nước và thực vật lọc tự nhiên",
    icon: <Leaf className="h-6 w-6" />,
  },
];

export default function LazyRiverPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="relative">
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/services/landscape.jpg"
              alt="Sông lười thư giãn"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 via-cyan-800/80 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl text-center text-white">
            <div className="space-y-6">
              <nav className="text-sm text-teal-200">
                <Link href="/cong-vien-nuoc" className="hover:text-white">
                  Công viên nước
                </Link>
                <span className="mx-2">›</span>
                <span>Sông lười</span>
              </nav>

              <div className="inline-flex items-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur-sm">
                <Waves className="mr-2 h-5 w-5" />
                Thư giãn tuyệt đối
              </div>

              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
                Sông Lười
                <br />
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  Hành Trình Thư Giãn
                </span>
              </h1>

              <p className="mx-auto max-w-3xl text-lg leading-relaxed text-teal-100 sm:text-xl">
                Trôi dạt nhẹ nhàng trên dòng nước trong mát, qua những cảnh quan xanh mướt trong
                hành trình thư giãn dài 30-45 phút.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Features Overview */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-800">
                Đặc điểm nổi bật
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Trải Nghiệm
                <br />
                <span className="text-teal-600">Sông Lười</span>
              </h2>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {lazyRiverFeatures.map((feature, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-xl"
              >
                <div className="mb-6 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-600 text-white">
                    {feature.icon}
                  </div>
                </div>

                <h3 className="mb-4 text-xl font-bold text-gray-900">{feature.title}</h3>
                <p className="mb-6 leading-relaxed text-gray-600">{feature.description}</p>

                <div className="space-y-2">
                  {feature.specs.map((spec, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="h-2 w-2 rounded-full bg-teal-600"></div>
                      <span className="text-sm text-gray-700">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Journey Zones */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                Hành trình khám phá
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Bốn Khu Vực
                <br />
                <span className="text-green-600">Đặc Biệt</span>
              </h2>
              <p className="text-lg leading-relaxed text-gray-600">
                Mỗi đoạn đường mang đến những trải nghiệm khác nhau trong cùng một hành trình
              </p>
            </div>
          </div>

          <div className="space-y-8">
            {journeyZones.map((zone, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 shadow-lg"
              >
                <div className="flex flex-col lg:flex-row">
                  <div className="bg-gradient-to-br from-teal-600 to-cyan-700 p-8 text-white lg:w-1/3">
                    <div className="space-y-4">
                      <div className="text-sm font-semibold opacity-90">{zone.zone}</div>
                      <h3 className="text-2xl font-bold">{zone.title}</h3>
                      <p className="leading-relaxed opacity-90">{zone.description}</p>
                      <div className="flex space-x-4">
                        <div className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium">
                          <Clock className="mr-1 inline h-3 w-3" />
                          {zone.length}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 lg:w-2/3">
                    <div className="mb-6">
                      <h4 className="mb-2 text-lg font-semibold text-gray-900">Đặc điểm:</h4>
                      <p className="mb-4 font-medium text-teal-800">{zone.experience}</p>
                    </div>

                    <div className="grid gap-3 md:grid-cols-2">
                      {zone.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <CheckCircle className="h-4 w-4 flex-shrink-0 text-teal-600" />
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
      {/* Technical Specifications */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Thông số kỹ thuật
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Chi Tiết
                <br />
                <span className="text-blue-600">Kỹ Thuật</span>
              </h2>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {technicalSpecs.map((category, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 shadow-lg"
              >
                <div className="bg-gradient-to-r from-teal-600 to-cyan-600 p-6 text-white">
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

      {/* Design Principles */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-800">
                Nguyên tắc thiết kế
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Triết Lý
                <br />
                <span className="text-purple-600">Thiết Kế</span>
              </h2>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {designPrinciples.map((principle, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 p-6 text-center"
              >
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-600 text-white">
                    {principle.icon}
                  </div>
                </div>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{principle.principle}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Relaxation Benefits */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                Lợi ích sức khỏe
              </div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Thư Giãn
                <br />
                <span className="text-green-600">Toàn Diện</span>
              </h2>
              <p className="text-lg leading-relaxed text-gray-600">
                Sông lười mang lại nhiều lợi ích tích cực cho sức khỏe thể chất và tinh thần
              </p>
            </div>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="grid gap-6 md:grid-cols-2">
              {relaxationBenefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 rounded-2xl bg-white p-6 shadow-lg"
                >
                  <Leaf className="mt-1 h-6 w-6 flex-shrink-0 text-green-600" />
                  <p className="font-medium text-gray-900">{benefit}</p>
                </div>
              ))}
            </div>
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
              <p className="text-sm text-gray-600">Cảm giác như ở bãi biển thật</p>
            </Link>
            <Link
              href="/cong-vien-nuoc/mang-truot-da-lan"
              className="group rounded-2xl bg-gradient-to-br from-orange-50 to-orange-100 p-6 transition-all hover:shadow-lg"
            >
              <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-orange-600">
                Máng Trượt Đa Làn
              </h3>
              <p className="text-sm text-gray-600">Tốc độ và cảm giác mạnh</p>
            </Link>
            <Link
              href="/cong-vien-nuoc/nha-lien-hoan"
              className="group rounded-2xl bg-gradient-to-br from-green-50 to-green-100 p-6 transition-all hover:shadow-lg"
            >
              <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-green-600">
                Nhà Liên Hoàn
              </h3>
              <p className="text-sm text-gray-600">Vui chơi an toàn cho trẻ em</p>
            </Link>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Muốn có sông lười riêng tại resort của bạn?"
        description="Liên hệ để được thiết kế dòng sông thư giãn độc đáo, mang lại trải nghiệm khó quên cho khách hàng."
        buttons={[
          {
            label: "Tư vấn thiết kế",
            href: "/lien-he",
            variant: "primary",
            icon: <ArrowRight className="h-4 w-4" />,
            iconDirection: "right",
          },
          {
            label: "Khám phá ý tưởng",
            href: "/du-an",
            variant: "secondary",
          },
        ]}
        gradient="from-teal-600 to-cyan-700"
      />
    </main>
  );
}
