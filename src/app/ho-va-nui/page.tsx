import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Mountain,
  Droplets,
  Leaf,
  Award,
  CheckCircle,
  TreePine,
  Fish,
} from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = generateSEOMetadata({
  title: "Núi Nhân Tạo & Hồ Bơi Sinh Thái - Thiết Kế Cảnh Quan Độc Đáo | Nguyễn Duy",
  description:
    "Chuyên thiết kế và thi công núi nhân tạo, hồ bơi sinh thái tự nhiên không hóa chất. Tạo dựng cảnh quan hài hòa với thiên nhiên, thân thiện môi trường. Tư vấn miễn phí.",
  keywords: [
    "núi nhân tạo",
    "hồ bơi sinh thái",
    "hồ bơi tự nhiên",
    "cảnh quan núi đá",
    "eco pool",
    "natural swimming pool",
    "thiết kế cảnh quan",
    "hồ sinh thái",
    "hệ thống lọc sinh học",
    "không hóa chất",
    "thân thiện môi trường",
    "bền vững",
    "Việt Nam",
  ],
  canonical: "https://nguyenduy.com.vn/ho-va-nui",
});

const mountainLakeServices = [
  {
    id: "nui-nhan-tao",
    title: "Núi Nhân Tạo",
    description:
      "Thiết kế và thi công núi đá nhân tạo với cảnh quan tự nhiên, tạo điểm nhấn ấn tượng cho không gian",
    image: "/images/services/mountain-lake-hero.jpg",
    href: "/ho-va-nui/nui-nhan-tao",
    features: [
      "Độ cao linh hoạt 3-50m",
      "Vật liệu đá tự nhiên cao cấp",
      "Hệ thống thác nước tích hợp",
      "Thiết kế theo địa hình thực tế",
    ],
    highlights: ["Cảnh quan tự nhiên", "Độ bền cao", "Tích hợp thác nước"],
  },
  {
    id: "ho-boi-sinh-thai",
    title: "Hồ Bơi Sinh Thái",
    description:
      "Hồ bơi tự nhiên không sử dụng hóa chất, lọc nước bằng hệ thống sinh học và thực vật thủy sinh",
    image: "/images/services/eco-pool.jpg",
    href: "/ho-va-nui/ho-boi-sinh-thai",
    features: [
      "100% không hóa chất",
      "Hệ thống lọc sinh học",
      "Thực vật thủy sinh tự nhiên",
      "Nước trong suốt như hồ núi",
    ],
    highlights: ["Thân thiện môi trường", "An toàn sức khỏe", "Chi phí vận hành thấp"],
  },
];

const designPhilosophy = [
  {
    title: "Hài hòa với thiên nhiên",
    description:
      "Mỗi công trình được thiết kế để hòa quyện với cảnh quan tự nhiên xung quanh, tạo nên sự cân bằng hoàn hảo.",
    icon: <Leaf className="h-8 w-8" />,
    color: "green",
  },
  {
    title: "Bền vững môi trường",
    description:
      "Sử dụng vật liệu tự nhiên, công nghệ sinh học và giảm thiểu tác động đến hệ sinh thái địa phương.",
    icon: <TreePine className="h-8 w-8" />,
    color: "emerald",
  },
  {
    title: "Trải nghiệm tự nhiên",
    description:
      "Mang đến cảm giác như đang ở trong môi trường tự nhiên hoang sơ, xa rời khỏi sự ồn ào của đô thị.",
    icon: <Mountain className="h-8 w-8" />,
    color: "blue",
  },
];

const constructionApproach = [
  {
    phase: "Giai đoạn 1",
    title: "Khảo sát & Nghiên cứu",
    description: "Phân tích địa chất, thủy văn và hệ sinh thái để thiết kế phù hợp",
    duration: "2-3 tuần",
    activities: [
      "Khảo sát địa chất chi tiết",
      "Nghiên cứu nguồn nước",
      "Phân tích hệ sinh thái hiện tại",
      "Đánh giá tác động môi trường",
    ],
  },
  {
    phase: "Giai đoạn 2",
    title: "Thiết kế & Mô phỏng",
    description: "Tạo bản thiết kế 3D và mô phỏng hệ sinh thái tương lai",
    duration: "3-4 tuần",
    activities: [
      "Thiết kế kiến trúc cảnh quan",
      "Mô hình 3D chi tiết",
      "Tính toán hệ thống lọc",
      "Lựa chọn thực vật phù hợp",
    ],
  },
  {
    phase: "Giai đoạn 3",
    title: "Thi công & Xây dựng",
    description: "Thi công chuyên nghiệp với đội ngũ có kinh nghiệm cao",
    duration: "6-12 tuần",
    activities: [
      "Đào đắp và tạo địa hình",
      "Lắp đặt hệ thống kỹ thuật",
      "Thi công cảnh quan núi đá",
      "Hoàn thiện chi tiết",
    ],
  },
  {
    phase: "Giai đoạn 4",
    title: "Vận hành & Bảo trì",
    description: "Hướng dẫn vận hành và chương trình bảo trì dài hạn",
    duration: "Liên tục",
    activities: [
      "Đào tạo vận hành",
      "Thiết lập hệ sinh thái",
      "Bảo trì định kỳ",
      "Hỗ trợ kỹ thuật 24/7",
    ],
  },
];

const ecoSystemBenefits = [
  {
    title: "Cải thiện chất lượng không khí",
    description: "Thực vật xung quanh hấp thụ CO2 và tạo ra oxy trong lành",
    icon: <Leaf className="h-6 w-6" />,
  },
  {
    title: "Điều hòa nhiệt độ tự nhiên",
    description: "Tạo vi khí hậu mát mẻ, giảm nhiệt độ môi trường 3-5°C",
    icon: <Droplets className="h-6 w-6" />,
  },
  {
    title: "Thu hút đa dạng sinh học",
    description: "Tạo môi trường sống cho các loài động thực vật địa phương",
    icon: <Fish className="h-6 w-6" />,
  },
  {
    title: "Giảm ô nhiễm tiếng ồn",
    description: "Âm thanh của nước chảy và lá cây che lấp tiếng ồn đô thị",
    icon: <Mountain className="h-6 w-6" />,
  },
];

const qualityCommitments = [
  "Sử dụng 100% vật liệu tự nhiên và thân thiện môi trường",
  "Đảm bảo hệ sinh thái ổn định và bền vững theo thời gian",
  "Tuân thủ nghiêm ngặt các tiêu chuẩn quốc tế về an toàn",
  "Bảo hành công trình và hỗ trợ kỹ thuật dài hạn",
  "Cam kết về thẩm mỹ và chức năng của công trình",
  "Tư vấn và đào tạo vận hành chuyên nghiệp",
];

export default function MountainLakePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="relative">
          {/* Background Image */}
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/services/mountain-lake-hero.jpg"
              alt="Núi nhân tạo và hồ sinh thái"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-emerald-800/70 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl text-center text-white">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur-sm">
                <Mountain className="mr-2 h-5 w-5" />
                Cảnh quan sinh thái
              </div>

              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
                Núi Nhân Tạo &
                <br />
                <span className="relative bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                  Hồ Bơi Sinh Thái
                </span>
              </h1>

              <p className="mx-auto max-w-3xl text-lg leading-relaxed text-green-100 sm:text-xl">
                Tạo dựng không gian sống hài hòa với thiên nhiên thông qua núi đá nhân tạo và hồ bơi
                sinh thái tự nhiên, mang lại trải nghiệm thư giãn đích thực.
              </p>

              <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:justify-center">
                <Button size="lg" className="bg-emerald-500 text-white hover:bg-emerald-600">
                  <Link href="#dich-vu" className="flex items-center gap-2">
                    Khám phá dịch vụ
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  <Link href="/lien-he" className="flex items-center gap-2">
                    Tư vấn thiết kế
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
              <div className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
                Dịch vụ chuyên biệt
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Tạo Dựng Cảnh Quan
                <br />
                <span className="text-emerald-600">Núi & Hồ Tự Nhiên</span>
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Chuyên môn sâu trong việc thiết kế và thi công các công trình cảnh quan hài hòa với
                môi trường
              </p>
            </div>
          </div>

          {/* Services Detail */}
          <div className="space-y-12">
            {mountainLakeServices.map((service, index) => (
              <div
                key={service.id}
                className={`flex flex-col gap-12 lg:flex-row ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className="lg:w-1/2">
                  <div className="relative h-80 overflow-hidden rounded-2xl shadow-2xl">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-110"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center lg:w-1/2">
                  <div className="space-y-6">
                    <div>
                      <h3 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
                        {service.title}
                      </h3>
                      <p className="text-lg leading-relaxed text-gray-600">{service.description}</p>
                    </div>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2">
                      {service.highlights.map((highlight, idx) => (
                        <span
                          key={idx}
                          className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>

                    {/* Features */}
                    <div className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 flex-shrink-0 text-emerald-600" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 font-semibold text-emerald-600 hover:text-emerald-700"
                    >
                      <span>Tìm hiểu chi tiết</span>
                      <ArrowRight className="h-4 w-4 transition-transform hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Design Philosophy Section */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Triết lý thiết kế
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Phong Cách Thiết Kế
                <br />
                <span className="text-blue-600">Sinh Thái Bền Vững</span>
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Chúng tôi tin rằng kiến trúc cảnh quan tốt nhất là khi con người sống hài hòa với
                thiên nhiên
              </p>
            </div>
          </div>

          {/* Philosophy Grid */}
          <div className="grid gap-8 md:grid-cols-3">
            {designPhilosophy.map((philosophy, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 p-8 text-center transition-all duration-300 hover:shadow-lg"
              >
                <div className="mb-6 flex justify-center">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full bg-${philosophy.color}-600 text-white`}
                  >
                    {philosophy.icon}
                  </div>
                </div>
                <h3 className="mb-4 text-xl font-bold text-gray-900">{philosophy.title}</h3>
                <p className="leading-relaxed text-gray-600">{philosophy.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Construction Approach Section */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-800">
                Phương pháp thi công
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Quy Trình Thi Công
                <br />
                <span className="text-orange-600">Chuyên Nghiệp</span>
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Phương pháp tiếp cận khoa học và chuyên nghiệp đảm bảo chất lượng công trình
              </p>
            </div>
          </div>

          {/* Process Timeline */}
          <div className="space-y-8">
            {constructionApproach.map((phase, index) => (
              <div key={index} className="overflow-hidden rounded-2xl bg-white shadow-lg">
                <div className="flex flex-col lg:flex-row">
                  {/* Phase Info */}
                  <div className="bg-gradient-to-br from-orange-600 to-orange-700 p-8 text-white lg:w-1/3">
                    <div className="space-y-4">
                      <div className="text-sm font-semibold opacity-90">{phase.phase}</div>
                      <h3 className="text-2xl font-bold">{phase.title}</h3>
                      <p className="leading-relaxed opacity-90">{phase.description}</p>
                      <div className="inline-block rounded-full bg-white/20 px-3 py-1 text-sm font-medium">
                        {phase.duration}
                      </div>
                    </div>
                  </div>

                  {/* Activities */}
                  <div className="p-8 lg:w-2/3">
                    <h4 className="mb-4 text-lg font-semibold text-gray-900">Hoạt động chính:</h4>
                    <div className="grid gap-3 md:grid-cols-2">
                      {phase.activities.map((activity, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <CheckCircle className="h-4 w-4 flex-shrink-0 text-orange-600" />
                          <span className="text-gray-700">{activity}</span>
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

      {/* Ecosystem Benefits Section */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                Lợi ích hệ sinh thái
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Lợi Ích Môi Trường
                <br />
                <span className="text-green-600">& Sức Khỏe</span>
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Những lợi ích tích cực mà núi nhân tạo và hồ sinh thái mang lại cho môi trường và
                con người
              </p>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {ecoSystemBenefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 p-6 text-center transition-all duration-300 hover:shadow-lg hover:shadow-green-100"
              >
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white">
                    {benefit.icon}
                  </div>
                </div>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{benefit.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Quality Commitments Section */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-800">
                Cam kết chất lượng
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Cam Kết Của
                <br />
                <span className="text-purple-600">Nguyễn Duy</span>
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Chúng tôi cam kết mang đến những công trình chất lượng cao và bền vững
              </p>
            </div>
          </div>

          {/* Commitments List */}
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-6 md:grid-cols-2">
              {qualityCommitments.map((commitment, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl"
                >
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-purple-600">
                    <Award className="h-5 w-5 text-white" />
                  </div>
                  <p className="font-medium leading-relaxed text-gray-900">{commitment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Khám phá vẻ đẹp của thiên nhiên ngay tại nhà bạn?"
        description="Hãy để chúng tôi thiết kế một không gian núi và hồ sinh thái độc đáo, mang thiên nhiên hoang sơ đến với cuộc sống hàng ngày của bạn."
        buttons={[
          {
            label: "Tư vấn thiết kế miễn phí",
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
        gradient="from-emerald-600 to-green-700"
      />
    </main>
  );
}
