import { CompanyInfo } from "@/types/global";

export const companyInfo: CompanyInfo = {
  name: "Công ty Xây dựng Nguyễn Duy",
  slogan: "Xây dựng uy tín - Chất lượng hàng đầu",
  hotline: "0987 654 321",
  email: "info@nguyenduy.com.vn",
  address: "123 Đường ABC, Phường XYZ, Quận 1, TP.HCM",
  googleMapsUrl: "https://maps.google.com/...",
  socialLinks: {
    facebook: "https://facebook.com/nguyenduy",
    zalo: "https://zalo.me/0987654321",
    linkedin: "https://linkedin.com/company/nguyenduy",
  },
};

export const companyStatistics = [
  {
    id: "projects-completed",
    label: "Dự án hoàn thành",
    value: 150,
    suffix: "+",
    icon: "building",
  },
  {
    id: "years-experience",
    label: "Năm kinh nghiệm",
    value: 15,
    suffix: "+",
    icon: "calendar",
  },
  {
    id: "satisfied-clients",
    label: "Khách hàng hài lòng",
    value: 98,
    suffix: "%",
    icon: "users",
  },
  {
    id: "team-members",
    label: "Thành viên đội ngũ",
    value: 50,
    suffix: "+",
    icon: "user-check",
  },
];

export const whyChooseUs = [
  {
    id: "experience",
    title: "Kinh nghiệm dày dặn",
    description: "Hơn 15 năm kinh nghiệm trong lĩnh vực xây dựng và thiết kế",
    icon: "award",
  },
  {
    id: "quality",
    title: "Chất lượng đảm bảo",
    description: "Sử dụng vật liệu cao cấp và công nghệ hiện đại",
    icon: "shield-check",
  },
  {
    id: "team",
    title: "Đội ngũ chuyên nghiệp",
    description: "Kỹ sư, kiến trúc sư và công nhân lành nghề",
    icon: "users",
  },
  {
    id: "support",
    title: "Hỗ trợ 24/7",
    description: "Tư vấn và hỗ trợ khách hàng mọi lúc, mọi nơi",
    icon: "clock",
  },
  {
    id: "warranty",
    title: "Bảo hành dài hạn",
    description: "Cam kết bảo hành và hỗ trợ sau thi công",
    icon: "wrench",
  },
  {
    id: "price",
    title: "Giá cả cạnh tranh",
    description: "Chi phí hợp lý với chất lượng tốt nhất",
    icon: "dollar-sign",
  },
];
