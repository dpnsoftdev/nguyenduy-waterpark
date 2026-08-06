import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, TreePine, MapPin } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { ecoResortCategories, ecoResortSEOKeywords } from "@/data/eco-resort";
import { CTASection } from "@/components/shared";

export const metadata: Metadata = generateSEOMetadata({
  title: "Eco Resort - Thiết Kế & Thi Công Khu Nghỉ Dưỡng Sinh Thái Bền Vững",
  description:
    "Chuyên thiết kế và thi công eco resort, cảnh quan sân vườn, công viên cây xanh, khu du lịch sinh thái. " +
    "Áp dụng nguyên tắc bảo tồn và phát triển bền vững, sử dụng vật liệu tự nhiên, cây bản địa.",
  keywords: ecoResortSEOKeywords.main,
  canonical: "https://nguyenduy.com.vn/eco-resort",
});

const approachHighlights = [
  {
    icon: "leaf",
    title: "Thiết Kế Sinh Thái",
    description:
      "Hài hòa với tự nhiên, tối đa hóa ánh sáng và thông gió tự nhiên, giảm tiêu thụ năng lượng",
  },
  {
    icon: "recycle",
    title: "Vật Liệu Bền Vững",
    description:
      "Sử dụng vật liệu địa phương, tái tạo như tre, đá, gỗ. Áp dụng nguyên tắc kinh tế tuần hoàn 3R",
  },
  {
    icon: "trees",
    title: "Cây Xanh Bản Địa",
    description: "Ưu tiên cây bản địa phù hợp khí hậu, giảm tưới tiêu, bảo tồn đa dạng sinh học",
  },
  {
    icon: "users",
    title: "Hòa Nhập Cộng Đồng",
    description:
      "Tích hợp văn hóa địa phương, tạo việc làm, hợp tác với cộng đồng trong phát triển",
  },
];

const whyChooseUs = [
  {
    title: "Kinh Nghiệm 15+ Năm",
    description:
      "Đội ngũ chuyên gia thiết kế cảnh quan và xây dựng eco resort với nhiều năm kinh nghiệm",
  },
  {
    title: "Phương Pháp Tái Tạo",
    description: "Áp dụng nguyên tắc du lịch tái tạo, vượt xa việc chỉ giảm tác động tiêu cực",
  },
  {
    title: "Bảo Tồn Đa Dạng Sinh Học",
    description:
      "Ưu tiên bảo vệ hệ sinh thái, tạo môi trường cho động thực vật phát triển tự nhiên",
  },
  {
    title: "Tiết Kiệm Chi Phí",
    description: "Giảm chi phí vận hành dài hạn nhờ thiết kế thông minh và sử dụng cây bản địa",
  },
];

export default function EcoResortPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
              <Leaf className="mr-2 h-4 w-4" />
              Eco Resort
            </div>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Thiết Kế & Thi Công{" "}
              <span className="relative text-green-600">
                Khu Nghỉ Dưỡng Sinh Thái
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-green-200"
                  viewBox="0 0 200 12"
                  fill="currentColor"
                >
                  <path d="M0,8 Q100,0 200,8 L200,12 L0,12 Z" />
                </svg>
              </span>
            </h1>

            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600 sm:text-xl">
              Chúng tôi chuyên thiết kế và xây dựng các khu nghỉ dưỡng sinh thái, cảnh quan sân
              vườn, công viên xanh và khu du lịch sinh thái bền vững, hài hòa với thiên nhiên và bảo
              tồn đa dạng sinh học.
            </p>
          </div>
        </div>
      </Section>

      {/* Main Categories Section */}
      <Section padding="xl" background="muted" className="relative overflow-hidden">
        <div className="space-y-16">
          {/* Section Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                Dịch vụ của chúng tôi
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Các Loại Hình Eco Resort
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Ba lĩnh vực chuyên môn của chúng tôi trong thiết kế và xây dựng bền vững
              </p>
            </div>
          </div>

          {/* Categories Grid */}
          <div className="grid gap-8 md:grid-cols-3">
            {ecoResortCategories.map((category, index) => {
              const icons = [TreePine, Leaf, MapPin];
              const Icon = icons[index];
              const colors = [
                {
                  bg: "bg-green-50",
                  border: "border-green-200",
                  text: "text-green-600",
                  hover: "hover:border-green-400",
                },
                {
                  bg: "bg-emerald-50",
                  border: "border-emerald-200",
                  text: "text-emerald-600",
                  hover: "hover:border-emerald-400",
                },
                {
                  bg: "bg-teal-50",
                  border: "border-teal-200",
                  text: "text-teal-600",
                  hover: "hover:border-teal-400",
                },
              ];
              const color = colors[index];

              return (
                <Link
                  key={category.id}
                  href={`/eco-resort/${category.slug}`}
                  className={`group overflow-hidden rounded-2xl border-2 bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${color.border} ${color.hover}`}
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={category.heroImage}
                      alt={category.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                    {/* Icon Badge */}
                    <div
                      className={`absolute right-4 top-4 ${color.bg} ${color.text} rounded-xl p-3 shadow-lg`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-4 p-6">
                    <h3 className="text-2xl font-bold text-gray-900 transition-colors group-hover:text-green-600">
                      {category.title}
                    </h3>

                    <p className="line-clamp-3 leading-relaxed text-gray-600">
                      {category.shortDescription}
                    </p>

                    {/* CTA */}
                    <div
                      className={`flex items-center gap-2 ${color.text} font-semibold transition-all group-hover:gap-3`}
                    >
                      <span>Tìm hiểu thêm</span>
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Our Approach Section */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Phương pháp của chúng tôi
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Cách Tiếp Cận Thiết Kế Sinh Thái
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Chúng tôi áp dụng các nguyên tắc thiết kế sinh thái hiện đại, kết hợp bảo tồn và
                phát triển bền vững
              </p>
            </div>
          </div>

          {/* Approach Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {approachHighlights.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 p-6 transition-all duration-300 hover:shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-600">
                    {item.icon === "leaf" && <Leaf className="h-6 w-6 text-white" />}
                    {item.icon === "recycle" && (
                      <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                    {item.icon === "trees" && <TreePine className="h-6 w-6 text-white" />}
                    {item.icon === "users" && (
                      <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                      </svg>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Why Choose Us Section */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                Lợi thế cạnh tranh
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Tại Sao Chọn Chúng Tôi?
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Đối tác đáng tin cậy cho dự án eco resort của bạn
              </p>
            </div>
          </div>

          {/* Why Choose Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((reason, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-6 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex items-start space-x-3">
                  <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-green-600">
                    <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 text-base font-bold text-gray-900">{reason.title}</h3>
                    <p className="text-sm leading-relaxed text-gray-600">{reason.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Bạn Muốn Xây Dựng Eco Resort?"
        description="Liên hệ với chúng tôi để nhận tư vấn miễn phí về thiết kế và thi công khu nghỉ dưỡng
              sinh thái bền vững."
        buttons={[
          { label: "Liên hệ tư vấn", href: "/lien-he", variant: "primary" },
          { label: "Xem dự án đã thực hiện", href: "/du-an", variant: "secondary" },
        ]}
        gradient="from-green-600 to-emerald-600"
        background="white"
      />
    </main>
  );
}
