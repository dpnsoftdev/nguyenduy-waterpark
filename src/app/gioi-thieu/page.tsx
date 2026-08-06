import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Award, Zap, Heart, Target } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";

export const metadata: Metadata = generateSEOMetadata({
  title: "Giới thiệu Công ty Xây dựng Nguyễn Duy",
  description:
    "Tìm hiểu về Công ty Xây dựng Nguyễn Duy - đơn vị hàng đầu trong thiết kế và thi công công viên nước, cảnh quan sân vườn, hồ bơi sinh thái. Hơn 15 năm kinh nghiệm, 150+ dự án hoàn thành.",
  keywords: ["giới thiệu công ty", "nguyễn duy", "xây dựng", "thiết kế", "công viên nước"],
  canonical: "https://nguyenduy.com.vn/gioi-thieu",
  ogImage: "/images/company/main-office.jpg",
});

const companyValues = [
  {
    id: "integrity",
    icon: Award,
    title: "Uy tín",
    description: "Cam kết thực hiện dự án với độ tin cậy cao, luôn đảm bảo chất lượng và tiến độ",
  },
  {
    id: "innovation",
    icon: Zap,
    title: "Sáng tạo",
    description: "Áp dụng các công nghệ mới nhất và ý tưởng độc đáo trong mỗi dự án",
  },
  {
    id: "sustainability",
    icon: Heart,
    title: "Bền vững",
    description: "Phát triển các giải pháp thân thiện với môi trường và bền vững lâu dài",
  },
  {
    id: "excellence",
    icon: Target,
    title: "Xuất sắc",
    description: "Luôn nỗ lực vượt qua kỳ vọng khách hàng với dịch vụ tuyệt vời",
  },
];

const missionPoints = [
  "Cung cấp giải pháp thiết kế và thi công chất lượng cao",
  "Đáp ứng nhu cầu đa dạng của khách hàng từ nhỏ đến lớn",
  "Bảo vệ môi trường thông qua các dự án sinh thái",
  "Phát triển nguồn nhân lực chuyên nghiệp",
  "Tạo ra các công trình bền vững, tiết kiệm năng lượng",
];

const visionPoints = [
  "Trở thành công ty hàng đầu trong lĩnh vực thiết kế xây dựng tại Việt Nam",
  "Mở rộng hoạt động sang khu vực Đông Nam Á",
  "Đầu tư vào nghiên cứu và phát triển công nghệ mới",
  "Tạo cơ hội việc làm cho hàng nghìn lao động",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <Award className="mr-2 h-4 w-4" />
              Về chúng tôi
            </div>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Công ty Xây dựng{" "}
              <span className="relative text-blue-600">
                Nguyễn Duy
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
              Hơn 15 năm kinh nghiệm, 150+ dự án hoàn thành, 98% khách hàng hài lòng. Chúng tôi là
              đối tác tin cậy cho các công trình cảnh quan, công viên nước và hồ bơi sinh thái tại
              Việt Nam.
            </p>
          </div>
        </div>
      </Section>

      {/* Company Overview Section */}
      <Section padding="xl" background="muted" className="relative overflow-hidden">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Câu chuyện của Nguyễn Duy
              </h2>

              <div className="space-y-4 text-lg leading-relaxed text-gray-600">
                <p>
                  <strong className="text-gray-900">Công ty Xây dựng Nguyễn Duy</strong> được thành
                  lập với mục tiêu mang đến những giải pháp thiết kế và thi công chất lượng cao cho
                  các dự án công viên nước, cảnh quan sân vườn, và hồ bơi sinh thái.
                </p>

                <p>
                  Từ những dự án nhỏ ban đầu, chúng tôi đã phát triển thành một công ty chuyên
                  nghiệp với đội ngũ gồm các kiến trúc sư, kỹ sư, và công nhân lành nghề. Mỗi dự án
                  đều được thực hiện với sự tận tâm, chú ý đến chi tiết, và cam kết về chất lượng
                  tuyệt đối.
                </p>

                <p>
                  Sự thành công của chúng tôi được xây dựng trên nền tảng tin tưởng từ khách hàng.
                  Chúng tôi không chỉ là nhà thầu, mà là đối tác tin cậy giúp biến những ý tưởng
                  thành hiện thực.
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="rounded-full bg-blue-600 px-8 py-6 text-lg font-semibold text-white hover:bg-blue-700"
              >
                <Link href="/ho-so-nang-luc">Xem hồ sơ năng lực</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full border-2 border-gray-300 px-8 py-6 text-lg font-semibold text-gray-700 hover:border-blue-600 hover:text-blue-600"
              >
                <Link href="/lien-he">Liên hệ tư vấn</Link>
              </Button>
            </div>
          </div>

          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Main Image */}
              <div className="relative col-span-2 h-64 overflow-hidden rounded-2xl shadow-2xl sm:h-80">
                <Image
                  src="/images/company/main-office.jpg"
                  alt="Công ty Xây dựng Nguyễn Duy"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Smaller Images */}
              <div className="relative h-32 overflow-hidden rounded-xl shadow-xl sm:h-40">
                <Image
                  src="/images/company/team.jpg"
                  alt="Đội ngũ chuyên gia"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>

              <div className="relative h-32 overflow-hidden rounded-xl shadow-xl sm:h-40">
                <Image
                  src="/images/company/equipment.jpg"
                  alt="Thiết bị thi công"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Mission & Vision Section */}
      <Section padding="xl" background="white">
        <div className="grid gap-12 md:grid-cols-2 lg:gap-16">
          {/* Mission */}
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              Sứ mệnh
            </div>

            <h3 className="text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
              Sứ Mệnh Của Chúng Tôi
            </h3>

            <p className="text-lg leading-relaxed text-gray-600">
              Chúng tôi cam kết mang đến những giải pháp thiết kế và thi công chất lượng cao, thân
              thiện với môi trường, góp phần tạo nên những không gian sống đẹp, hiện đại và bền
              vững.
            </p>

            <ul className="space-y-3">
              {missionPoints.map((point, index) => (
                <li key={index} className="flex items-start space-x-3 text-gray-700">
                  <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600">
                    <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-lg">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Vision */}
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
              Tầm nhìn
            </div>

            <h3 className="text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
              Tầm Nhìn Của Chúng Tôi
            </h3>

            <p className="text-lg leading-relaxed text-gray-600">
              Trở thành công ty hàng đầu trong lĩnh vực thiết kế xây dựng tại Việt Nam, được tin
              tưởng bởi hàng ngàn khách hàng và mở rộng sang khu vực Đông Nam Á.
            </p>

            <ul className="space-y-3">
              {visionPoints.map((point, index) => (
                <li key={index} className="flex items-start space-x-3 text-gray-700">
                  <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-600">
                    <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-lg">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Company Values Section */}
      <Section padding="xl" background="muted" className="relative overflow-hidden">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Giá trị cốt lõi
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Những Giá Trị Cốt Lõi
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Những giá trị này hướng dẫn mọi quyết định và hành động của chúng tôi
              </p>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {companyValues.map((value) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={value.id}
                  className="rounded-2xl bg-white p-8 text-center shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
                    <IconComponent className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-gray-900">{value.title}</h3>
                  <p className="leading-relaxed text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Hợp tác với chúng tôi"
        description="Bạn có dự án cần thi công hoặc thiết kế? Liên hệ với đội ngũ chuyên gia của chúng tôi
              ngay hôm nay để nhận tư vấn miễn phí."
        buttons={[
          { label: "Liên hệ tư vấn", href: "/lien-he", variant: "primary" },
          { label: "Xem các dự án", href: "/du-an", variant: "secondary" },
        ]}
        gradient="from-blue-600 to-blue-700"
        background="white"
      />
    </main>
  );
}
