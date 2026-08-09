import { NavigationItem } from "@/types/global";
import { ROUTES_APP } from "@/constants";

export const mainNavigation: NavigationItem[] = [
  {
    label: "Giới thiệu",
    href: ROUTES_APP.GIOI_THIEU,
    children: [
      {
        label: "Lịch sử hình thành",
        href: ROUTES_APP.LICH_SU_HINH_THANH,
      },
      {
        label: "Hồ sơ năng lực",
        href: ROUTES_APP.HO_SO_NANG_LUC,
      },
      {
        label: "Dịch vụ",
        href: ROUTES_APP.DICH_VU,
      },
      {
        label: "Tin tức",
        href: ROUTES_APP.TIN_TUC,
      },
      {
        label: "Liên hệ",
        href: ROUTES_APP.LIEN_HE,
      },
    ],
  },
  {
    label: "Dự án",
    href: ROUTES_APP.DU_AN.ROOT,
    children: [
      {
        label: "Đã hoàn thiện",
        href: ROUTES_APP.DU_AN.DA_HOAN_THIEN,
      },
      {
        label: "Đang thi công",
        href: ROUTES_APP.DU_AN.DANG_THI_CONG,
      },
      {
        label: "Đang tư vấn thiết kế",
        href: ROUTES_APP.DU_AN.DANG_TU_VAN_THIET_KE,
      },
    ],
  },
  {
    label: "Eco Resort",
    href: ROUTES_APP.ECO_RESORT.ROOT,
    children: [
      {
        label: "Cảnh quan sân vườn",
        href: ROUTES_APP.ECO_RESORT.CANH_QUAN_SAN_VUON,
      },
      {
        label: "Công viên cây xanh",
        href: ROUTES_APP.ECO_RESORT.CONG_VIEN_CAY_XANH,
      },
      {
        label: "Khu du lịch sinh thái",
        href: ROUTES_APP.ECO_RESORT.KHU_DU_LICH_SINH_THAI,
      },
    ],
  },
  {
    label: "Công viên nước",
    href: ROUTES_APP.CONG_VIEN_NUOC.ROOT,
    children: [
      {
        label: "Hồ tạo sóng",
        href: ROUTES_APP.CONG_VIEN_NUOC.HO_TAO_SONG,
      },
      {
        label: "Máng trượt đa làn",
        href: ROUTES_APP.CONG_VIEN_NUOC.MANG_TRUOT_DA_LAN,
      },
      {
        label: "Nhà liên hoàn",
        href: ROUTES_APP.CONG_VIEN_NUOC.NHA_LIEN_HOAN,
      },
      {
        label: "Sông lười",
        href: ROUTES_APP.CONG_VIEN_NUOC.SONG_LUOI,
      },
    ],
  },
  {
    label: "Hồ và Núi",
    href: ROUTES_APP.HO_VA_NUI.ROOT,
    children: [
      {
        label: "Núi nhân tạo",
        href: ROUTES_APP.HO_VA_NUI.NUI_NHAN_TAO,
      },
      {
        label: "Hồ bơi sinh thái",
        href: ROUTES_APP.HO_VA_NUI.HO_BOI_SINH_THAI,
      },
    ],
  },
];

export const footerNavigation = {
  company: [
    {
      label: "Giới thiệu công ty",
      href: ROUTES_APP.GIOI_THIEU,
    },
    {
      label: "Lịch sử hình thành",
      href: ROUTES_APP.LICH_SU_HINH_THANH,
    },
    {
      label: "Hồ sơ năng lực",
      href: ROUTES_APP.HO_SO_NANG_LUC,
    },
    {
      label: "Tin tức",
      href: ROUTES_APP.TIN_TUC,
    },
  ],
  services: [
    {
      label: "Thi công xây dựng",
      href: ROUTES_APP.DICH_VU,
    },
    {
      label: "Eco Resort",
      href: ROUTES_APP.ECO_RESORT.ROOT,
    },
    {
      label: "Cảnh quan sân vườn",
      href: ROUTES_APP.ECO_RESORT.CANH_QUAN_SAN_VUON,
    },
    {
      label: "Công viên cây xanh",
      href: ROUTES_APP.ECO_RESORT.CONG_VIEN_CAY_XANH,
    },
    {
      label: "Khu du lịch sinh thái",
      href: ROUTES_APP.ECO_RESORT.KHU_DU_LICH_SINH_THAI,
    },
    {
      label: "Công viên nước",
      href: ROUTES_APP.CONG_VIEN_NUOC.ROOT,
    },
  ],
  projects: [
    {
      label: "Dự án đã hoàn thiện",
      href: ROUTES_APP.DU_AN.DA_HOAN_THIEN,
    },
    {
      label: "Dự án đang thi công",
      href: ROUTES_APP.DU_AN.DANG_THI_CONG,
    },
    {
      label: "Tư vấn thiết kế",
      href: ROUTES_APP.DU_AN.DANG_TU_VAN_THIET_KE,
    },
  ],
  support: [
    {
      label: "Liên hệ tư vấn",
      href: ROUTES_APP.LIEN_HE,
    },
    {
      label: "Hỗ trợ kỹ thuật",
      href: ROUTES_APP.LIEN_HE,
    },
    {
      label: "Báo giá dự án",
      href: ROUTES_APP.LIEN_HE,
    },
  ],
};
