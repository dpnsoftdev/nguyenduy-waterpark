import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Lightbulb } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import { designConsultationProjects } from "@/data/projects";

export const metadata: Metadata = generateSEOMetadata({
  title: "Dự án đang tư vấn & thiết kế - Công ty Xây dựng Nguyễn Duy",
  description:
    "Các dự án đang trong giai đoạn tư vấn và thiết kế của Công ty Xây dựng Nguyễn Duy. Tư vấn thiết kế công viên nước, eco resort, cảnh quan chuyên nghiệp.",
  keywords: [
    "tư vấn thiết kế",
    "dự án đang thiết kế",
    "thiết kế công viên nước",
    "tư vấn eco resort",
    "thiết kế cảnh quan",
  ],
  canonical: "https://nguyenduy.com.vn/du-an/dang-tu-van-thiet-ke",
});

export default function DesignConsultationProjectsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-800">
              <Lightbulb className="mr-2 h-4 w-4" />
              Đang tư vấn & thiết kế
            </div>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Dự Án{" "}
              <span className="relative text-orange-600">
                Đang Tư Vấn & Thiết Kế
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-orange-200"
                  viewBox="0 0 200 12"
                  fill="currentColor"
                >
                  <path d="M0,8 Q100,0 200,8 L200,12 L0,12 Z" />
                </svg>
              </span>
            </h1>

            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600 sm:text-xl">
              Các dự án đang trong giai đoạn lập kế hoạch, tư vấn và thiết kế chi tiết trước khi đi
              vào thi công.
            </p>

            <div className="flex items-center justify-center gap-8 pt-4">
              <div className="text-center">
                <div className="mb-1 text-4xl font-bold text-orange-600">
                  {designConsultationProjects.length}
                </div>
                <div className="font-medium text-gray-600">Dự án đang thiết kế</div>
              </div>
              <div className="h-12 w-px bg-gray-300" />
              <div className="text-center">
                <div className="mb-1 text-4xl font-bold text-orange-600">
                  {new Date().getFullYear()}
                </div>
                <div className="font-medium text-gray-600">Năm thiết kế</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Design Consultation Projects Grid */}
      <Section padding="xl" background="muted">
        <div className="space-y-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/du-an" className="transition-colors hover:text-blue-600">
              Dự án
            </Link>
            <span>/</span>
            <span className="font-medium text-gray-900">Đang tư vấn & thiết kế</span>
          </nav>

          {/* Projects Grid */}
          {designConsultationProjects.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {designConsultationProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/du-an/${project.id}`}
                  className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  {/* Project Image */}
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    {/* Status Badge */}
                    <div className="absolute right-4 top-4">
                      <span className="flex items-center gap-1 rounded-full bg-orange-600 px-3 py-1 text-xs font-semibold text-white">
                        <Lightbulb className="h-3 w-3" />
                        Đang thiết kế
                      </span>
                    </div>

                    {/* Quick Info */}
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="flex items-center gap-4 text-sm">
                        {project.location && (
                          <span className="flex items-center gap-1">
                            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            {project.location}
                          </span>
                        )}
                        {project.year && (
                          <span className="flex items-center gap-1">
                            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                                clipRule="evenodd"
                              />
                            </svg>
                            {project.year}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-4 p-6">
                    <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-orange-600">
                      {project.title}
                    </h3>
                    <p className="line-clamp-2 leading-relaxed text-gray-600">
                      {project.description}
                    </p>

                    {/* Project Details */}
                    <div className="flex flex-wrap gap-3 pt-2">
                      {project.area && (
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
                          {project.area}
                        </span>
                      )}
                      {project.client && (
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
                          {project.client}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between border-t pt-4">
                      <span className="text-sm font-semibold text-orange-600">
                        Dự kiến {project.year}
                      </span>
                      <span className="flex items-center gap-2 font-semibold text-orange-600 transition-all group-hover:gap-3">
                        <span>Xem chi tiết</span>
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <div className="mb-4 text-gray-400">
                <Lightbulb className="mx-auto h-16 w-16" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900">Chưa có dự án nào</h3>
              <p className="text-gray-600">
                Hiện tại chưa có dự án đang tư vấn & thiết kế nào được công bố.
              </p>
            </div>
          )}
        </div>
      </Section>

      {/* Design Process Section */}
      <Section padding="xl" background="white">
        <div className="space-y-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Quy Trình Tư Vấn & Thiết Kế
            </h2>
            <p className="text-lg leading-relaxed text-gray-600">
              Chúng tôi tuân thủ quy trình thiết kế chuyên nghiệp và sáng tạo
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-5">
            {[
              {
                step: 1,
                title: "Tiếp nhận",
                description: "Lắng nghe nhu cầu và mong muốn của khách hàng",
                icon: (
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                    <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                  </svg>
                ),
              },
              {
                step: 2,
                title: "Khảo sát",
                description: "Khảo sát thực địa và phân tích điều kiện",
                icon: (
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
              },
              {
                step: 3,
                title: "Ý tưởng",
                description: "Phát triển ý tưởng và phác thảo ban đầu",
                icon: (
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                  </svg>
                ),
              },
              {
                step: 4,
                title: "Thiết kế",
                description: "Thiết kế chi tiết và lập bản vẽ kỹ thuật",
                icon: (
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                ),
              },
              {
                step: 5,
                title: "Phê duyệt",
                description: "Trình bày và hoàn thiện thiết kế",
                icon: (
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
              },
            ].map((process) => (
              <div
                key={process.step}
                className="rounded-2xl bg-gradient-to-br from-orange-50 to-orange-100 p-6 text-center transition-all duration-300 hover:shadow-lg"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 text-white">
                  {process.icon}
                </div>
                <div className="mb-2 text-xs font-bold text-orange-600">Bước {process.step}</div>
                <h3 className="mb-2 text-base font-bold text-gray-900">{process.title}</h3>
                <p className="text-xs leading-relaxed text-gray-600">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Design Services */}
      <Section padding="xl" background="muted">
        <div className="space-y-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Dịch Vụ Tư Vấn & Thiết Kế
            </h2>
            <p className="text-lg leading-relaxed text-gray-600">
              Chúng tôi cung cấp đa dạng dịch vụ tư vấn và thiết kế chuyên nghiệp
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Thiết kế cảnh quan",
                description: "Thiết kế cảnh quan sân vườn, công viên với không gian xanh hài hòa",
                icon: (
                  <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
              },
              {
                title: "Thiết kế công viên nước",
                description: "Thiết kế các loại hình công viên nước với đầy đủ tiện ích giải trí",
                icon: (
                  <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
              },
              {
                title: "Thiết kế eco resort",
                description: "Thiết kế khu nghỉ dưỡng sinh thái hài hòa với thiên nhiên",
                icon: (
                  <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  </svg>
                ),
              },
              {
                title: "Thiết kế hồ bơi sinh thái",
                description: "Thiết kế hồ bơi tự nhiên với hệ thống lọc sinh học",
                icon: (
                  <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
              },
              {
                title: "Thiết kế núi nhân tạo",
                description: "Thiết kế núi nhân tạo với thác nước và hang động",
                icon: (
                  <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-.5a1.5 1.5 0 000 3h.5a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-.5a1.5 1.5 0 00-3 0v.5a1 1 0 01-1 1H6a1 1 0 01-1-1v-3a1 1 0 00-1-1h-.5a1.5 1.5 0 010-3H4a1 1 0 001-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z" />
                  </svg>
                ),
              },
              {
                title: "Tư vấn tổng thể",
                description: "Tư vấn toàn diện về quy hoạch, thiết kế và thi công dự án",
                icon: (
                  <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                    <path
                      fillRule="evenodd"
                      d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
              },
            ].map((service, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  {service.icon}
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">{service.title}</h3>
                <p className="text-sm text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Bạn cần tư vấn thiết kế dự án?"
        description="Liên hệ với chúng tôi để được tư vấn miễn phí và nhận thiết kế sơ bộ cho dự án của bạn."
        buttons={[
          { label: "Liên hệ tư vấn", href: "/lien-he", variant: "primary" },
          { label: "Xem tất cả dự án", href: "/du-an", variant: "secondary" },
        ]}
        gradient="from-orange-600 to-orange-700"
        background="white"
      />
    </main>
  );
}
