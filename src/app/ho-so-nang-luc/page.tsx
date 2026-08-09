import { Metadata } from "next";
import { Award, Shield, Zap, Users, TrendingUp, CheckCircle } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";

export const metadata: Metadata = generateSEOMetadata({
  title: "Hồ sơ năng lực Công ty Xây dựng Nguyễn Duy",
  description:
    "Xem hồ sơ năng lực chi tiết của Công ty Xây dựng Nguyễn Duy. Chứng chỉ, giấy phép, kinh nghiệm, và các công trình tiêu biểu.",
  keywords: ["hồ sơ năng lực", "nguyễn duy", "chứng chỉ", "kinh nghiệm", "dự án"],
  canonical: "https://nguyenduy.com.vn/ho-so-nang-luc",
});

const certifications = [
  {
    id: "iso9001",
    title: "Chứng chỉ ISO 9001:2015",
    issuer: "Tổ chức Tiêu chuẩn Quốc tế",
    year: 2019,
    description: "Hệ thống quản lý chất lượng đạt tiêu chuẩn quốc tế",
    icon: Award,
  },
  {
    id: "construction-license",
    title: "Giấy phép thi công xây dựng",
    issuer: "Sở Xây dựng TP.HCM",
    year: 2009,
    description: "Giấy phép thi công các công trình dân dụng và công nghiệp",
    icon: Shield,
  },
  {
    id: "design-license",
    title: "Giấy phép thiết kế kiến trúc",
    issuer: "Sở Xây dựng TP.HCM",
    year: 2011,
    description: "Giấy phép thiết kế kiến trúc và cảnh quan",
    icon: Zap,
  },
  {
    id: "environmental",
    title: "Chứng chỉ Thân thiện môi trường",
    issuer: "Sở Tài nguyên & Môi trường",
    year: 2018,
    description: "Cam kết phát triển bền vững và bảo vệ môi trường",
    icon: CheckCircle,
  },
];

const expertiseAreas = [
  {
    id: "construction",
    title: "Thi công xây dựng",
    description: "Chuyên thi công các công trình từ nhỏ đến lớn",
    skills: [
      "Thi công nhà ở dân dụng",
      "Công trình công nghiệp",
      "Cơ sở hạ tầng",
      "Hoàn thiện nội thất",
    ],
    icon: Shield,
  },
  {
    id: "design",
    title: "Thiết kế kiến trúc",
    description: "Thiết kế sáng tạo và hiện đại",
    skills: ["Thiết kế kiến trúc", "Thiết kế cảnh quan", "Thiết kế nội thất", "BIM 3D modeling"],
    icon: Zap,
  },
  {
    id: "waterpark",
    title: "Công viên nước",
    description: "Chuyên môn hóa trong lĩnh vực giải trí dưới nước",
    skills: ["Hồ bơi tạo sóng", "Máng trượt nước", "Sông lười", "Khu vui chơi trẻ em"],
    icon: Award,
  },
  {
    id: "eco-resort",
    title: "Eco Resort",
    description: "Phát triển khu nghỉ dưỡng sinh thái bền vững",
    skills: ["Thiết kế cảnh quan", "Hệ thống sinh thái", "Năng lượng tái tạo", "Quản lý nước"],
    icon: TrendingUp,
  },
];

export default function CompanyProfilePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <Shield className="mr-2 h-4 w-4" />
              Hồ sơ năng lực
            </div>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Hồ Sơ{" "}
              <span className="relative text-blue-600">
                Năng Lực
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
              Khám phá những chứng chỉ, giấy phép, kinh nghiệm, và năng lực chuyên môn của Công ty
              Xây dựng Nguyễn Duy
            </p>
          </div>
        </div>
      </Section>

      {/* Certifications Section */}
      <Section padding="xl" background="muted" className="relative overflow-hidden">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                <Award className="mr-2 h-4 w-4" />
                Chứng chỉ & Giấy phép
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Chứng Chỉ & Giấy Phép
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Chúng tôi sở hữu các chứng chỉ và giấy phép quan trọng từ các tổ chức hàng đầu
              </p>
            </div>
          </div>

          {/* Certifications Grid */}
          <div className="grid gap-8 md:grid-cols-2">
            {certifications.map((cert) => {
              const IconComponent = cert.icon;
              return (
                <div
                  key={cert.id}
                  className="rounded-2xl border-l-4 border-blue-600 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-blue-100">
                      <IconComponent className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1 text-xl font-bold text-gray-900">{cert.title}</h3>
                      <p className="mb-2 text-sm text-gray-500">
                        {cert.issuer} • {cert.year}
                      </p>
                      <p className="leading-relaxed text-gray-600">{cert.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Expertise Section */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                <Zap className="mr-2 h-4 w-4" />
                Năng lực
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Lĩnh Vực Chuyên Môn
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Chúng tôi có kinh nghiệm sâu rộng trong nhiều lĩnh vực
              </p>
            </div>
          </div>

          {/* Expertise Grid */}
          <div className="grid gap-8 md:grid-cols-2">
            {expertiseAreas.map((expertise) => {
              const IconComponent = expertise.icon;
              return (
                <div
                  key={expertise.id}
                  className="rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 p-8 transition-all duration-300 hover:shadow-2xl"
                >
                  <div className="mb-6 flex items-center space-x-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600">
                      <IconComponent className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{expertise.title}</h3>
                  </div>

                  <p className="mb-6 leading-relaxed text-gray-600">{expertise.description}</p>

                  <div className="space-y-3">
                    <p className="text-sm font-semibold uppercase text-gray-700">Chuyên môn</p>
                    <ul className="space-y-2">
                      {expertise.skills.map((skill, index) => (
                        <li key={index} className="flex items-center text-gray-700">
                          <CheckCircle className="mr-3 h-5 w-5 flex-shrink-0 text-green-500" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Team & Resources Section */}
      <Section padding="xl" background="muted" className="relative overflow-hidden">
        <div className="space-y-16 pb-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-800">
                <Users className="mr-2 h-4 w-4" />
                Tài nguyên
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Đội Ngũ & Tài Nguyên
              </h2>
            </div>
          </div>

          {/* Resources Grid */}
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              {
                title: "50+",
                subtitle: "Chuyên gia",
                description: "Kiến trúc sư, kỹ sư, và công nhân lành nghề",
              },
              {
                title: "3",
                subtitle: "Văn phòng",
                description: "TP.HCM, Hà Nội, Đà Nẵng",
              },
              {
                title: "100+",
                subtitle: "Máy móc hiện đại",
                description: "Thiết bị thi công chuyên biệt",
              },
            ].map((resource, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-8 text-center shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mb-2 text-4xl font-bold text-blue-600">{resource.title}</div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">{resource.subtitle}</h3>
                <p className="text-gray-600">{resource.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <CTASection
          title="Hợp tác với chúng tôi"
          description="Liên hệ với chúng tôi ngay để thảo luận về dự án của bạn. Đội ngũ chuyên gia chúng tôi
              sẵn sàng cung cấp tư vấn miễn phí."
          buttons={[
            { label: "Liên hệ tư vấn", href: "/lien-he", variant: "primary" },
            { label: "Tìm hiểu thêm", href: "/gioi-thieu", variant: "secondary" },
          ]}
          gradientType="peach"
          padding="none"
        />
      </Section>
    </main>
  );
}
