import { NavigationItem } from "@/types/global";

export const mainNavigation: NavigationItem[] = [
  {
    label: "Giới thiệu",
    href: "/gioi-thieu",
    children: [
      {
        label: "Lịch sử hình thành",
        href: "/lich-su-hinh-thanh",
      },
      {
        label: "Hồ sơ năng lực",
        href: "/ho-so-nang-luc",
      },
      {
        label: "Dịch vụ",
        href: "/dich-vu",
      },
      {
        label: "Tin tức",
        href: "/tin-tuc",
      },
      {
        label: "Liên hệ",
        href: "/lien-he",
      },
    ],
  },
  {
    label: "Dự án",
    href: "/du-an",
    children: [
      {
        label: "Đã hoàn thiện",
        href: "/du-an/da-hoan-thien",
      },
      {
        label: "Đang thi công",
        href: "/du-an/dang-thi-cong",
      },
      {
        label: "Đang tư vấn thiết kế",
        href: "/du-an/dang-tu-van-thiet-ke",
      },
    ],
  },
  {
    label: "Eco Resort",
    href: "/eco-resort",
    children: [
      {
        label: "Cảnh quan sân vườn",
        href: "/eco-resort/canh-quan-san-vuon",
      },
      {
        label: "Công viên cây xanh",
        href: "/eco-resort/cong-vien-cay-xanh",
      },
      {
        label: "Khu du lịch sinh thái",
        href: "/eco-resort/khu-du-lich-sinh-thai",
      },
    ],
  },
  {
    label: "Công viên nước",
    href: "/cong-vien-nuoc",
    children: [
      {
        label: "Hồ tạo sóng",
        href: "/cong-vien-nuoc/ho-tao-song",
      },
      {
        label: "Máng trượt đa làn",
        href: "/cong-vien-nuoc/mang-truot-da-lan",
      },
      {
        label: "Nhà liên hoàn",
        href: "/cong-vien-nuoc/nha-lien-hoan",
      },
      {
        label: "Sông lười",
        href: "/cong-vien-nuoc/song-luoi",
      },
    ],
  },
  {
    label: "Hồ và Núi",
    href: "/ho-va-nui",
    children: [
      {
        label: "Núi nhân tạo",
        href: "/ho-va-nui/nui-nhan-tao",
      },
      {
        label: "Hồ bơi sinh thái",
        href: "/ho-va-nui/ho-boi-sinh-thai",
      },
    ],
  },
];

export const footerNavigation = {
  company: [
    {
      label: "Giới thiệu công ty",
      href: "/gioi-thieu",
    },
    {
      label: "Lịch sử hình thành",
      href: "/lich-su-hinh-thanh",
    },
    {
      label: "Hồ sơ năng lực",
      href: "/ho-so-nang-luc",
    },
    {
      label: "Tin tức",
      href: "/tin-tuc",
    },
  ],
  services: [
    {
      label: "Thi công xây dựng",
      href: "/dich-vu",
    },
    {
      label: "Eco Resort",
      href: "/eco-resort",
    },
    {
      label: "Cảnh quan sân vườn",
      href: "/eco-resort/canh-quan-san-vuon",
    },
    {
      label: "Công viên cây xanh",
      href: "/eco-resort/cong-vien-cay-xanh",
    },
    {
      label: "Khu du lịch sinh thái",
      href: "/eco-resort/khu-du-lich-sinh-thai",
    },
    {
      label: "Công viên nước",
      href: "/cong-vien-nuoc",
    },
  ],
  projects: [
    {
      label: "Dự án đã hoàn thiện",
      href: "/du-an/da-hoan-thien",
    },
    {
      label: "Dự án đang thi công",
      href: "/du-an/dang-thi-cong",
    },
    {
      label: "Tư vấn thiết kế",
      href: "/du-an/dang-tu-van-thiet-ke",
    },
  ],
  support: [
    {
      label: "Liên hệ tư vấn",
      href: "/lien-he",
    },
    {
      label: "Hỗ trợ kỹ thuật",
      href: "/lien-he",
    },
    {
      label: "Báo giá dự án",
      href: "/lien-he",
    },
  ],
};
