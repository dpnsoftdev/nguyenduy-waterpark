import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Waves, Shield, Gauge, Users, CheckCircle, Info, Clock } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import { ROUTES_IMAGE } from "@/constants";

export const metadata: Metadata = generateSEOMetadata({
  title: "Hồ Tạo Sóng - Thiết Kế & Thi Công Công Nghệ Hiện Đại | Nguyễn Duy",
  description:
    "Chuyên thiết kế và thi công hồ tạo sóng với công nghệ tiên tiến, sóng cao đến 2.5m, diện tích lớn. An toàn tuyệt đối theo tiêu chuẩn quốc tế. Tư vấn miễn phí ngay.",
  keywords: [
    "hồ tạo sóng",
    "wave pool",
    "thiết kế hồ tạo sóng",
    "thi công hồ tạo sóng",
    "công nghệ tạo sóng",
    "hệ thống tạo sóng pneumatic",
    "máy tạo sóng",
    "an toàn hồ bơi",
    "công viên nước",
    "bãi biển nhân tạo",
    "surf pool",
    "Việt Nam",
  ],
  canonical: "https://nguyenduy.com.vn/cong-vien-nuoc/ho-tao-song",
});

const wavePoolSpecs = [
  {
    category: "Kích thước & Dung tích",
    specs: [
      { label: "Diện tích tối đa", value: "2,500 m²" },
      { label: "Chiều sâu bờ nông", value: "0.3 - 0.6 m" },
      { label: "Chiều sâu bờ sâu", value: "1.8 - 2.2 m" },
      { label: "Dung tích nước", value: "1,500 - 3,000 m³" },
    ],
  },
  {
    category: "Thông số sóng",
    specs: [
      { label: "Độ cao sóng tối đa", value: "2.5 m" },
      { label: "Chu kỳ sóng", value: "8 - 12 giây" },
      { label: "Chiều dài sóng", value: "50 - 80 m" },
      { label: "Số người cùng lúc", value: "300 - 500 người" },
    ],
  },
  {
    category: "Hệ thống kỹ thuật",
    specs: [
      { label: "Công suất máy", value: "200 - 500 kW" },
      { label: "Hệ thống lọc", value: "Tuần hoàn 6h/lần" },
      { label: "Khử trùng", value: "UV + Ozone" },
      { label: "Thời gian tạo sóng", value: "10 - 15 phút/chu kỳ" },
    ],
  },
];

const waveTechnologies = [
  {
    name: "Pneumatic System",
    title: "Hệ Thống Khí Nén",
    description: "Công nghệ tạo sóng bằng khí nén, tạo ra sóng tự nhiên và đều đặn nhất",
    advantages: [
      "Sóng tự nhiên, mịn màng",
      "Điều khiển chính xác độ cao sóng",
      "Tiết kiệm năng lượng",
      "Bảo trì đơn giản",
    ],
    suitable: "Hồ tạo sóng lớn, công viên nước cao cấp",
    image: `${ROUTES_IMAGE.CONG_VIEN_NUOC.HO_TAO_SONG}/gallery-01.jpg`,
  },
  {
    name: "Paddle System",
    title: "Hệ Thống Mái Chèo",
    description: "Sử dụng mái chèo cơ học để tạo sóng, phù hợp với nhiều quy mô khác nhau",
    advantages: [
      "Linh hoạt về kích thước",
      "Chi phí đầu tư hợp lý",
      "Độ tin cậy cao",
      "Dễ dàng nâng cấp",
    ],
    suitable: "Hồ tạo sóng vừa và nhỏ, resort",
    image: `${ROUTES_IMAGE.CONG_VIEN_NUOC.HO_TAO_SONG}/gallery-02.jpg`,
  },
];

const safetyFeatures = [
  {
    title: "Hệ thống cảnh báo sớm",
    description: "Cảnh báo âm thanh và đèn báo trước khi tạo sóng 30 giây",
    icon: <Info className="h-6 w-6" />,
  },
  {
    title: "Khu vực an toàn",
    description: "Thiết kế bờ nông và bờ sâu riêng biệt, phù hợp mọi lứa tuổi",
    icon: <Users className="h-6 w-6" />,
  },
  {
    title: "Vật liệu chống trượt",
    description: "Bề mặt đáy hồ sử dụng vật liệu chống trượt, đảm bảo an toàn tối đa",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    title: "Hệ thống dừng khẩn cấp",
    description: "Có thể dừng tạo sóng ngay lập tức khi có tình huống bất thường",
    icon: <Gauge className="h-6 w-6" />,
  },
];

const constructionSteps = [
  {
    step: 1,
    title: "Khảo sát & Thiết kế",
    description: "Khảo sát địa chất, thủy văn và thiết kế hệ thống phù hợp",
    timeframe: "3-4 tuần",
    activities: [
      "Khảo sát địa chất chi tiết",
      "Thiết kế mặt bằng tổng thể",
      "Tính toán thủy lực",
      "Lựa chọn công nghệ phù hợp",
    ],
  },
  {
    step: 2,
    title: "Đào móng & Kết cấu",
    description: "Đào móng theo thiết kế và thi công kết cấu bê tông chống thấm",
    timeframe: "4-6 tuần",
    activities: [
      "Đào móng theo thiết kế",
      "Thi công cốt thép",
      "Đổ bê tông chống thấm",
      "Xử lý bề mặt chống trượt",
    ],
  },
  {
    step: 3,
    title: "Lắp đặt hệ thống",
    description: "Lắp đặt máy tạo sóng, hệ thống lọc nước và điều khiển",
    timeframe: "3-4 tuần",
    activities: [
      "Lắp đặt máy tạo sóng",
      "Hệ thống lọc nước",
      "Thiết bị điều khiển tự động",
      "Hệ thống an toàn",
    ],
  },
  {
    step: 4,
    title: "Hoàn thiện & Vận hành",
    description: "Hoàn thiện cảnh quan, kiểm tra và đào tạo vận hành",
    timeframe: "2-3 tuần",
    activities: [
      "Hoàn thiện cảnh quan",
      "Kiểm tra toàn hệ thống",
      "Đào tạo vận hành",
      "Bàn giao và bảo hành",
    ],
  },
];

const maintenanceSchedule = [
  {
    frequency: "Hàng ngày",
    tasks: [
      "Kiểm tra chất lượng nước",
      "Vệ sinh bề mặt hồ",
      "Kiểm tra hoạt động máy móc",
      "Ghi chép vận hành",
    ],
  },
  {
    frequency: "Hàng tuần",
    tasks: [
      "Vệ sinh hệ thống lọc",
      "Kiểm tra độ pH và chlorine",
      "Bảo trì thiết bị tạo sóng",
      "Kiểm tra hệ thống an toàn",
    ],
  },
  {
    frequency: "Hàng tháng",
    tasks: [
      "Thay thế vật liệu lọc",
      "Kiểm tra tổng thể hệ thống",
      "Bảo dưỡng máy móc",
      "Đánh giá hiệu suất",
    ],
  },
];

export default function WavePoolPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent">
        <div className="relative">
          <div className="absolute inset-0 -z-10">
            <Image
              src={`${ROUTES_IMAGE.CONG_VIEN_NUOC.HO_TAO_SONG}/hero.jpg`}
              alt="Hồ tạo sóng hiện đại"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/90 via-blue-800/80 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl px-8 py-16 text-center text-white">
            <div className="space-y-6">
              {/* Breadcrumb */}
              <nav className="text-sm text-blue-200">
                <Link href="/cong-vien-nuoc" className="hover:text-white">
                  Công viên nước
                </Link>
                <span className="mx-2">›</span>
                <span>Hồ tạo sóng</span>
              </nav>

              <div className="inline-flex items-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur-sm">
                <Waves className="mr-2 h-5 w-5" />
                Công nghệ tạo sóng tiên tiến
              </div>

              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
                Hồ Tạo Sóng
                <br />
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Bãi Biển Nhân Tạo
                </span>
              </h1>

              <p className="mx-auto max-w-3xl text-lg leading-relaxed text-blue-100 sm:text-xl">
                Trải nghiệm cảm giác như ở bãi biển thực sự với sóng cao đến 2.5m, được tạo ra bởi
                công nghệ hiện đại và an toàn tuyệt đối.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Wave Technologies Section */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Công nghệ tạo sóng
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Công Nghệ Tạo Sóng
                <br />
                <span className="text-blue-600">Tiên Tiến Nhất</span>
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Chúng tôi sử dụng hai công nghệ tạo sóng hàng đầu thế giới, phù hợp với từng quy mô
                và nhu cầu
              </p>
            </div>
          </div>

          <div className="space-y-12">
            {waveTechnologies.map((tech, index) => (
              <div
                key={tech.name}
                className={`flex flex-col gap-12 lg:flex-row ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="lg:w-1/2">
                  <div className="relative h-80 overflow-hidden rounded-2xl shadow-2xl">
                    <Image
                      src={tech.image}
                      alt={tech.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="rounded-lg bg-white/10 p-4 backdrop-blur-sm">
                        <h4 className="font-bold text-white">{tech.name}</h4>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center lg:w-1/2">
                  <div className="space-y-6">
                    <div>
                      <h3 className="mb-4 text-3xl font-bold text-gray-900">{tech.title}</h3>
                      <p className="text-lg leading-relaxed text-gray-600">{tech.description}</p>
                    </div>

                    <div>
                      <h4 className="mb-3 text-lg font-semibold text-gray-900">Ưu điểm:</h4>
                      <div className="grid gap-2 md:grid-cols-2">
                        {tech.advantages.map((advantage, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 flex-shrink-0 text-green-600" />
                            <span className="text-sm text-gray-700">{advantage}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg bg-blue-50 p-4">
                      <h4 className="mb-2 font-semibold text-blue-900">Phù hợp cho:</h4>
                      <p className="text-blue-800">{tech.suitable}</p>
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
                Thông Số Kỹ Thuật
                <br />
                <span className="text-green-600">Chi Tiết</span>
              </h2>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {wavePoolSpecs.map((category, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 shadow-lg"
              >
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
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
                An toàn tuyệt đối
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Hệ Thống An Toàn
                <br />
                <span className="text-red-600">Tiêu Chuẩn Quốc Tế</span>
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                An toàn là ưu tiên hàng đầu với hệ thống bảo vệ đa lớp tuân thủ các tiêu chuẩn quốc
                tế
              </p>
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

      {/* Construction Process */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-800">
                Quy trình thi công
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Quy Trình Thi Công
                <br />
                <span className="text-orange-600">Hồ Tạo Sóng</span>
              </h2>
            </div>
          </div>

          <div className="space-y-8">
            {constructionSteps.map((step, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg"
              >
                <div className="flex flex-col lg:flex-row">
                  <div className="bg-gradient-to-br from-orange-600 to-orange-700 p-8 text-white lg:w-1/3">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-bold text-orange-600">
                          {step.step}
                        </div>
                        <div className="text-sm font-semibold opacity-90">Bước {step.step}</div>
                      </div>
                      <h3 className="text-2xl font-bold">{step.title}</h3>
                      <p className="leading-relaxed opacity-90">{step.description}</p>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span className="text-sm font-medium">{step.timeframe}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 lg:w-2/3">
                    <h4 className="mb-4 text-lg font-semibold text-gray-900">
                      Hoạt động chi tiết:
                    </h4>
                    <div className="grid gap-3 md:grid-cols-2">
                      {step.activities.map((activity, idx) => (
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

      {/* Maintenance Schedule */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-800">
                Bảo trì & Vận hành
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Lịch Trình Bảo Trì
                <br />
                <span className="text-purple-600">Chuyên Nghiệp</span>
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Quy trình bảo trì định kỳ đảm bảo hệ thống hoạt động ổn định và an toàn lâu dài
              </p>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {maintenanceSchedule.map((schedule, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-xl"
              >
                <div className="mb-6">
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{schedule.frequency}</h3>
                  <div className="h-1 w-16 rounded bg-purple-600"></div>
                </div>

                <div className="space-y-3">
                  {schedule.tasks.map((task, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-purple-600" />
                      <span className="text-sm text-gray-700">{task}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Navigation to other services */}
      {/* <Section padding="xl" background="white">
        <div className="space-y-8">
          <h2 className="text-center text-3xl font-bold text-gray-900">Các Dịch Vụ Khác</h2>

          <div className="grid gap-6 md:grid-cols-3">
            <Link
              href="/cong-vien-nuoc/mang-truot-da-lan"
              className="group rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-6 transition-all hover:shadow-lg"
            >
              <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-blue-600">
                Máng Trượt Đa Làn
              </h3>
              <p className="text-sm text-gray-600">Trải nghiệm tốc độ và cảm giác mạnh</p>
            </Link>

            <Link
              href="/cong-vien-nuoc/nha-lien-hoan"
              className="group rounded-2xl bg-gradient-to-br from-green-50 to-green-100 p-6 transition-all hover:shadow-lg"
            >
              <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-green-600">
                Nhà Liên Hoàn
              </h3>
              <p className="text-sm text-gray-600">Khu vui chơi an toàn cho trẻ em</p>
            </Link>

            <Link
              href="/cong-vien-nuoc/song-luoi"
              className="group rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 p-6 transition-all hover:shadow-lg"
            >
              <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-purple-600">
                Sông Lười
              </h3>
              <p className="text-sm text-gray-600">Thư giãn trôi dạt trên dòng nước êm</p>
            </Link>
          </div>
        </div>
      </Section> */}

      {/* CTA Section */}
      <CTASection
        title="Bạn muốn có hồ tạo sóng riêng?"
        description="Liên hệ ngay để được tư vấn thiết kế hồ tạo sóng phù hợp với không gian và ngân sách của bạn."
        buttons={[
          {
            label: "Tư vấn miễn phí",
            href: "/lien-he",
            variant: "primary",
            icon: <ArrowRight className="h-4 w-4" />,
            iconDirection: "right",
          },
          {
            label: "Xem dự án mẫu",
            href: "/du-an",
            variant: "secondary",
          },
        ]}
      />
    </main>
  );
}
