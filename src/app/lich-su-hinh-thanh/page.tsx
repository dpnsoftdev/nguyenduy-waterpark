import { Metadata } from "next";
import { Calendar, Award, Rocket, Users } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";

export const metadata: Metadata = generateSEOMetadata({
  title: "Lịch sử hình thành Công ty Xây dựng Nguyễn Duy",
  description:
    "Khám phá lịch sử phát triển của Công ty Xây dựng Nguyễn Duy từ những bước đầu tiên cho đến trở thành công ty hàng đầu với 150+ dự án hoàn thành.",
  keywords: ["lịch sử công ty", "nguyễn duy", "phát triển", "thành tựu", "dự án"],
  canonical: "https://nguyenduy.com.vn/lich-su-hinh-thanh",
});

interface TimelineEvent {
  id: string;
  year: number;
  title: string;
  description: string;
  icon: "rocket" | "users" | "award" | "calendar";
  milestone?: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    id: "founding",
    year: 2009,
    title: "Thành lập công ty",
    description:
      "Công ty Xây dựng Nguyễn Duy được thành lập với đội ngũ nhỏ gồm 5 người, tập trung vào các dự án xây dựng dân dụng.",
    icon: "rocket",
    milestone: "Khởi đầu",
  },
  {
    id: "expansion1",
    year: 2011,
    title: "Mở rộng quy mô",
    description:
      "Mở văn phòng chi nhánh tại TP.HCM, tăng đội ngũ lên 15 người. Bắt đầu tiếp nhận các dự án thiết kế cảnh quan.",
    icon: "users",
    milestone: "15 nhân viên",
  },
  {
    id: "recognition1",
    year: 2013,
    title: "Giải thưởng đầu tiên",
    description:
      "Nhận giải thưởng 'Công ty Xây dựng Uy Tín Hàng Đầu' từ Hiệp hội Xây dựng Việt Nam.",
    icon: "award",
    milestone: "Công nhận",
  },
  {
    id: "waterpark",
    year: 2015,
    title: "Chuyên môn hóa công viên nước",
    description:
      "Triển khai dự án công viên nước đầu tiên tại Phu Quoc. Đầu tư vào công nghệ và nhân lực chuyên biệt.",
    icon: "calendar",
    milestone: "Phát triển mới",
  },
  {
    id: "growth",
    year: 2017,
    title: "Phát triển nhanh chóng",
    description:
      "Đạt cột mốc 50 dự án hoàn thành. Đội ngũ phát triển lên 30 người. Mở văn phòng tại Đà Nẵng và Hà Nội.",
    icon: "rocket",
    milestone: "50+ dự án",
  },
  {
    id: "international",
    year: 2019,
    title: "Tiêu chuẩn quốc tế",
    description:
      "Đạt chứng chỉ ISO 9001:2015. Triển khai các dự án eco resort và hồ bơi sinh thái theo tiêu chuẩn quốc tế.",
    icon: "award",
    milestone: "Chứng chỉ ISO",
  },
  {
    id: "landmark",
    year: 2021,
    title: "Dự án biểu tượng",
    description:
      "Hoàn thành dự án Waterpark Saigon và Eco Resort Dalat. Các dự án này được công nhận trên các tạp chí quốc tế.",
    icon: "calendar",
    milestone: "Công nhân quốc tế",
  },
  {
    id: "current",
    year: 2024,
    title: "Hiện tại",
    description:
      "Đạt cột mốc 150+ dự án hoàn thành. Đội ngũ phát triển lên 50+ người. Đang triển khai các dự án lớn tại các tỉnh.",
    icon: "rocket",
    milestone: "150+ dự án",
  },
];

const iconMap = {
  rocket: Rocket,
  users: Users,
  award: Award,
  calendar: Calendar,
};

export default function HistoryPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <Calendar className="mr-2 h-4 w-4" />
              Lịch sử
            </div>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Lịch Sử Hình Thành{" "}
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
              Từ những bước đầu tiên vào năm 2009 đến hiện tại, chúng tôi đã trải qua hành trình
              phát triển đầy thử thách nhưng cũng toàn thành công và vinh quang.
            </p>
          </div>
        </div>
      </Section>

      {/* Timeline Section */}
      <Section padding="xl" background="muted" className="relative overflow-hidden">
        <div className="space-y-16">
          {/* Section Header */}
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Hành Trình Phát Triển
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Mỗi năm là một bước tiến quan trọng trong lịch sử phát triển của công ty
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Desktop vertical line */}
            <div className="absolute bottom-0 left-1/2 top-0 hidden w-1 -translate-x-1/2 transform bg-gradient-to-b from-blue-600 via-blue-400 to-blue-600 md:block" />

            {/* Mobile vertical line */}
            <div className="absolute bottom-0 left-6 top-0 w-1 bg-gradient-to-b from-blue-600 via-blue-400 to-blue-600 md:hidden" />

            {/* Timeline events */}
            <div className="space-y-12 md:space-y-16">
              {timelineEvents.map((event, index) => {
                const IconComponent = iconMap[event.icon];
                const isLeft = index % 2 === 0;

                return (
                  <div key={(event.id || "") + index} className="relative">
                    {/* Desktop Layout - Alternating left-right */}
                    <div className="hidden md:block">
                      <div className="flex items-center gap-8">
                        {isLeft ? (
                          <>
                            {/* Left side - Card content */}
                            <div className="flex flex-1 justify-end">
                              <div className="w-full max-w-lg transform rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                                <div className="mb-4 flex items-center space-x-3">
                                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-100">
                                    <IconComponent className="h-6 w-6 text-blue-600" />
                                  </div>
                                  <div>
                                    <div className="text-2xl font-bold text-blue-600">
                                      {event.year}
                                    </div>
                                    {event.milestone && (
                                      <div className="text-xs font-semibold uppercase text-gray-500">
                                        {event.milestone}
                                      </div>
                                    )}
                                  </div>
                                </div>

                                <h3 className="mb-3 text-xl font-bold text-gray-900">
                                  {event.title}
                                </h3>

                                <p className="leading-relaxed text-gray-600">{event.description}</p>
                              </div>
                            </div>

                            {/* Center - Timeline node */}
                            <div className="relative z-10 flex flex-col items-center">
                              <div className="h-8 w-8 rounded-full border-4 border-blue-600 bg-white shadow-lg" />
                            </div>

                            {/* Right side - Empty */}
                            <div className="flex-1" />
                          </>
                        ) : (
                          <>
                            {/* Left side - Empty */}
                            <div className="flex-1" />

                            {/* Center - Timeline node */}
                            <div className="relative z-10 flex flex-col items-center">
                              <div className="h-8 w-8 rounded-full border-4 border-blue-600 bg-white shadow-lg" />
                            </div>

                            {/* Right side - Card content */}
                            <div className="flex flex-1 justify-start">
                              <div className="w-full max-w-lg transform rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                                <div className="mb-4 flex items-center space-x-3">
                                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-100">
                                    <IconComponent className="h-6 w-6 text-blue-600" />
                                  </div>
                                  <div>
                                    <div className="text-2xl font-bold text-blue-600">
                                      {event.year}
                                    </div>
                                    {event.milestone && (
                                      <div className="text-xs font-semibold uppercase text-gray-500">
                                        {event.milestone}
                                      </div>
                                    )}
                                  </div>
                                </div>

                                <h3 className="mb-3 text-xl font-bold text-gray-900">
                                  {event.title}
                                </h3>

                                <p className="leading-relaxed text-gray-600">{event.description}</p>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Mobile Layout */}
                    <div className="pl-16 md:hidden">
                      {/* Timeline node */}
                      <div className="absolute left-0 top-0 z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-blue-600 bg-white shadow-lg">
                        <IconComponent className="h-6 w-6 text-blue-600" />
                      </div>

                      {/* Card content */}
                      <div className="rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-2xl">
                        <div className="mb-4">
                          <div className="text-2xl font-bold text-blue-600">{event.year}</div>
                          {event.milestone && (
                            <div className="mt-1 text-xs font-semibold uppercase text-gray-500">
                              {event.milestone}
                            </div>
                          )}
                        </div>

                        <h3 className="mb-3 text-xl font-bold text-gray-900">{event.title}</h3>

                        <p className="leading-relaxed text-gray-600">{event.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Section>

      {/* Key Achievements Section */}
      <Section padding="xl" background="white">
        <div className="space-y-12">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Thành tựu
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Những Thành Tựu Nổi Bật
              </h2>
            </div>
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              {
                title: "150+",
                subtitle: "Dự án hoàn thành",
                color: "blue",
              },
              {
                title: "15+",
                subtitle: "Năm kinh nghiệm",
                color: "green",
              },
              {
                title: "98%",
                subtitle: "Khách hàng hài lòng",
                color: "purple",
              },
              {
                title: "50+",
                subtitle: "Chuyên gia",
                color: "orange",
              },
            ].map((achievement, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br from-${achievement.color}-50 to-${achievement.color}-100 rounded-2xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-lg`}
              >
                <div
                  className={`text-4xl font-bold lg:text-5xl text-${achievement.color}-600 mb-2`}
                >
                  {achievement.title}
                </div>
                <p className="font-semibold text-gray-600">{achievement.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Tiếp tục hành trình với chúng tôi"
        description="Chúng tôi luôn sẵn sàng tạo những thành công mới với các đối tác. Hãy liên hệ với
              chúng tôi để biết thêm chi tiết về các dự án sắp tới."
        buttons={[
          { label: "Xem hồ sơ năng lực", href: "/ho-so-nang-luc", variant: "primary" },
          { label: "Liên hệ ngay", href: "/lien-he", variant: "secondary" },
        ]}
        gradient="from-blue-600 to-blue-700"
        background="muted"
      />
    </main>
  );
}
