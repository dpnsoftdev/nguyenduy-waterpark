// Eco Resort Data - Research-based content for sustainable tourism development
// Content based on 2026 ecological design principles and Vietnamese eco-resort trends

import { ROUTES_IMAGE } from "@/constants";

export interface EcoResortCategory {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  heroImage: string;
  description: string;
  approach: {
    title: string;
    content: string;
  };
  principles: {
    icon: string;
    title: string;
    description: string;
  }[];
  process: {
    step: number;
    title: string;
    description: string;
  }[];
  benefits: {
    title: string;
    description: string;
  }[];
  features: string[];
  gallery: {
    title: string;
    images: string[];
  };
}

// Landscape Garden Design Category
export const landscapeGardenData: EcoResortCategory = {
  id: "landscape-garden",
  title: "Cảnh Quan Sân Vườn",
  slug: "canh-quan-san-vuon",
  shortDescription:
    "Thiết kế và thi công cảnh quan sân vườn hài hòa với tự nhiên, tạo không gian nghỉ dưỡng xanh bền vững",
  heroImage: `${ROUTES_IMAGE.ECO_RESORT.CANH_QUAN_SAN_VUON}/hero.jpg`,
  description:
    "Chúng tôi chuyên thiết kế và thi công cảnh quan sân vườn cho các khu nghỉ dưỡng sinh thái, " +
    "sử dụng vật liệu tự nhiên và cây bản địa để tạo nên không gian hài hòa với môi trường xung quanh. " +
    "Phương pháp thiết kế của chúng tôi dựa trên các nguyên tắc kiến trúc sinh thái hiện đại, " +
    "tích hợp giữa kiến trúc và thiên nhiên, tối đa hóa ánh sáng tự nhiên và thông gió, " +
    "giảm thiểu nhu cầu sử dụng năng lượng điện và điều hòa không khí.",
  approach: {
    title: "Phương Pháp Thiết Kế Cảnh Quan Sinh Thái",
    content:
      "Chúng tôi áp dụng phương pháp thiết kế thích ứng và tái tạo, trong đó hai nguyên tắc cốt lõi là " +
      "Bảo tồn và Thích ứng. Thay vì mô hình tối đa hóa đất đai theo cách truyền thống, chúng tôi ưu tiên " +
      "việc giữ gìn các hệ sinh thái tự nhiên hiện có và tích hợp chúng vào thiết kế tổng thể. " +
      "Cảnh quan được thiết kế để cảm giác như các công trình được đặt trong một khung cảnh tự nhiên sẵn có, " +
      "thay vì một khu vườn được xây dựng xung quanh các tòa nhà. Chúng tôi sử dụng vật liệu địa phương, " +
      "tái tạo hoặc có thể tái chế như tre, đá và gỗ. Thiết kế tối đa hóa ánh sáng và luồng không khí tự nhiên " +
      "để giảm nhu cầu điện năng và điều hòa. Hệ thống mạng lưới sinh thái xanh-xanh lam được thiết lập để " +
      "kết nối các hệ thống sinh thái, cấu trúc đô thị và cộng đồng, hỗ trợ thích ứng khí hậu, " +
      "di chuyển bền vững và hòa nhập xã hội.",
  },
  principles: [
    {
      icon: "leaf",
      title: "Vật Liệu Bền Vững",
      description:
        "Sử dụng vật liệu địa phương, có thể tái tạo như tre, đá tự nhiên, gỗ bản địa. " +
        "Ưu tiên vật liệu tái chế và có thể tái sử dụng để giảm tác động môi trường.",
    },
    {
      icon: "trees",
      title: "Cây Xanh Bản Địa",
      description:
        "Trồng các loại cây bản địa phù hợp với khí hậu địa phương, giảm nhu cầu tưới tiêu " +
        "và chăm sóc. Tạo môi trường sống cho động vật hoang dã và bảo tồn đa dạng sinh học.",
    },
    {
      icon: "droplets",
      title: "Quản Lý Nước Thông Minh",
      description:
        "Hệ thống thu gom nước mưa, tái sử dụng nước thải đã xử lý, và hệ thống tưới tiêu thông minh. " +
        "Giảm thiểu lãng phí nước và bảo vệ nguồn nước tự nhiên.",
    },
    {
      icon: "sun",
      title: "Thiết Kế Sinh Khí Hậu",
      description:
        "Tối ưu hóa hướng và vị trí để tận dụng ánh sáng tự nhiên, gió mát, và bóng mát. " +
        "Giảm nhu cầu điều hòa không khí và chiếu sáng nhân tạo.",
    },
    {
      icon: "recycle",
      title: "Kinh Tế Tuần Hoàn",
      description:
        "Áp dụng nguyên tắc 3R: Giảm thiểu, Tái sử dụng, Tái chế. " +
        "Loại bỏ nhựa dùng một lần, thay thế bằng vật liệu tự nhiên có thể tái sử dụng.",
    },
    {
      icon: "users",
      title: "Hòa Nhập Cộng Đồng",
      description:
        "Tích hợp văn hóa địa phương, tạo việc làm cho cộng đồng, và bảo vệ bản sắc văn hóa bản địa. " +
        "Hợp tác với người dân địa phương trong quá trình phát triển.",
    },
  ],
  process: [
    {
      step: 1,
      title: "Khảo Sát & Phân Tích",
      description:
        "Đánh giá điều kiện tự nhiên, khí hậu, địa hình, thảm thực vật hiện có. " +
        "Phân tích yếu tố văn hóa địa phương và nhu cầu cộng đồng.",
    },
    {
      step: 2,
      title: "Thiết Kế Khái Niệm",
      description:
        "Phát triển ý tưởng thiết kế hài hòa với tự nhiên, tích hợp các nguyên tắc sinh thái. " +
        "Lựa chọn cây trồng bản địa và vật liệu bền vững.",
    },
    {
      step: 3,
      title: "Lập Kế Hoạch Chi Tiết",
      description:
        "Hoàn thiện bản vẽ kỹ thuật, hệ thống tưới, chiếu sáng, lối đi. " +
        "Lập kế hoạch trồng cây theo từng giai đoạn và mùa vụ.",
    },
    {
      step: 4,
      title: "Thi Công & Giám Sát",
      description:
        "Thực hiện thi công theo tiêu chuẩn sinh thái, giám sát chất lượng từng công đoạn. " +
        "Đảm bảo tối thiểu hóa tác động đến môi trường xung quanh.",
    },
    {
      step: 5,
      title: "Chăm Sóc & Bảo Trì",
      description:
        "Hướng dẫn chăm sóc cây xanh, bảo trì hệ thống. " +
        "Theo dõi sự phát triển của cảnh quan và điều chỉnh khi cần thiết.",
    },
  ],
  benefits: [
    {
      title: "Giảm Tác Động Môi Trường",
      description:
        "Sử dụng vật liệu bền vững và cây bản địa giúp giảm dấu chân carbon, tiết kiệm nước và năng lượng.",
    },
    {
      title: "Nâng Cao Trải Nghiệm Khách",
      description:
        "Không gian xanh tự nhiên tạo cảm giác thư giãn, gần gũi thiên nhiên, nâng cao sức khỏe tinh thần.",
    },
    {
      title: "Tiết Kiệm Chi Phí Dài Hạn",
      description:
        "Giảm chi phí bảo trì, tưới tiêu, và năng lượng nhờ thiết kế thông minh và cây bản địa.",
    },
    {
      title: "Bảo Tồn Đa Dạng Sinh Học",
      description:
        "Tạo môi trường sống cho động thực vật bản địa, duy trì cân bằng sinh thái địa phương.",
    },
  ],
  features: [
    "Thiết kế cảnh quan tùy chỉnh theo địa hình",
    "Sử dụng cây xanh và thảm thực vật bản địa",
    "Hệ thống tưới tiêu tự động tiết kiệm nước",
    "Lối đi bộ từ vật liệu tự nhiên thân thiện",
    "Khu vực nghỉ ngơi hòa mình vào thiên nhiên",
    "Chiếu sáng cảnh quan tiết kiệm năng lượng",
    "Tiểu cảnh nước sinh thái tự nhiên",
    "Vườn cây ăn trái và thảo mộc hữu cơ",
    "Khu vực quan sát động vật hoang dã",
  ],
  gallery: {
    title: "Thư Viện Cảnh Quan Sân Vườn",
    images: [
      `${ROUTES_IMAGE.ECO_RESORT.CANH_QUAN_SAN_VUON}/gallery-01.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.CANH_QUAN_SAN_VUON}/gallery-02.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.CANH_QUAN_SAN_VUON}/gallery-03.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.CANH_QUAN_SAN_VUON}/gallery-04.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.CANH_QUAN_SAN_VUON}/gallery-05.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.CANH_QUAN_SAN_VUON}/gallery-06.jpg`,
    ],
  },
};

// Green Park Design Category
export const greenParkData: EcoResortCategory = {
  id: "green-park",
  title: "Công Viên Cây Xanh",
  slug: "cong-vien-cay-xanh",
  shortDescription:
    "Xây dựng công viên xanh đô thị, rừng thành phố, tạo hạ tầng sinh thái phục vụ cộng đồng và môi trường",
  heroImage: `${ROUTES_IMAGE.ECO_RESORT.CONG_VIEN_CAY_XANH}/hero.jpg`,
  description:
    "Công viên cây xanh đô thị đóng vai trò quan trọng trong việc nâng cao khả năng phục hồi du lịch đô thị, " +
    "cung cấp không gian giải trí, sinh thái, và quản lý khẩn cấp. Chúng tôi thiết kế các công viên rừng đô thị " +
    "với tư cách là 'kiến trúc hạ tầng xanh', kết nối các hệ thống sinh thái, cấu trúc đô thị và cộng đồng. " +
    "Các công viên được thiết kế linh hoạt để ứng phó với những thay đổi không chắc chắn trong hoàn cảnh sinh thái " +
    "tự nhiên và đô thị. Từ những năm 2010, các kiến trúc sư cảnh quan đã phát triển các chiến lược thiết kế " +
    "có khả năng phục hồi và thích ứng để đáp ứng linh hoạt với sự thay đổi.",
  approach: {
    title: "Phương Pháp Xây Dựng Không Gian Xanh Đô Thị",
    content:
      "Chúng tôi áp dụng phương pháp thiết kế sinh thái cho công viên đô thị, tái sử dụng cảnh quan hậu công nghiệp " +
      "và biến chúng thành các công viên đô thị được thiết kế nghệ thuật. Cấu trúc và chức năng của hệ thống không gian xanh " +
      "là chủ đề vĩnh cửu của kiến trúc cảnh quan, đặc biệt do đất đai hạn chế và nhu cầu phát triển phối hợp các không gian " +
      "sản xuất, sinh hoạt và sinh thái. Công viên rừng đô thị được quản lý dựa trên khái niệm giải trí, đảm bảo lợi ích " +
      "kinh tế, xã hội và sinh thái được sử dụng liên tục. Chúng tôi hình dung một thành phố được thiết kế với những đại lộ " +
      "rợp bóng cây và các khu phố xanh yên bình, với không khí trong lành và nước tinh khiết. Các cộng đồng thịnh vượng được " +
      "kết nối bởi công viên, lối đi xanh, sân vườn và suối tạo môi trường sống cho thực vật, động vật, côn trùng, chim và con người.",
  },
  principles: [
    {
      icon: "tree-pine",
      title: "Rừng Đô Thị Đa Tầng",
      description:
        "Tạo cấu trúc rừng đa tầng với cây cao, cây bụi, và thảm thực vật. " +
        "Tăng đa dạng sinh học và khả năng hấp thụ CO2, giảm nhiệt độ đô thị.",
    },
    {
      icon: "wind",
      title: "Hành Lang Gió Xanh",
      description:
        "Thiết kế hành lang xanh kết nối các khu vực, tạo luồng không khí mát. " +
        "Cải thiện chất lượng không khí và giảm ô nhiễm đô thị.",
    },
    {
      icon: "flower",
      title: "Đa Dạng Sinh Học",
      description:
        "Trồng đa dạng loài cây, tạo môi trường cho động vật hoang dã. " +
        "Xây dựng mạng lưới sinh thái kết nối các khu vực tự nhiên.",
    },
    {
      icon: "umbrella",
      title: "Quản Lý Nước Mưa",
      description:
        "Hệ thống thu gom và xử lý nước mưa tại chỗ, giảm ngập úng đô thị. " +
        "Tạo ao hồ sinh thái lọc nước tự nhiên.",
    },
    {
      icon: "heart",
      title: "Sức Khỏe Cộng Đồng",
      description:
        "Không gian xanh cải thiện sức khỏe tinh thần và thể chất của cư dân. " +
        "Tạo điểm đến du lịch đô thị, thúc đẩy kinh tế địa phương.",
    },
    {
      icon: "zap",
      title: "Thích Ứng Khí Hậu",
      description:
        "Thiết kế linh hoạt ứng phó với biến đổi khí hậu và thời tiết cực đoan. " +
        "Tạo không gian đa chức năng cho cộng đồng.",
    },
  ],
  process: [
    {
      step: 1,
      title: "Quy Hoạch Tổng Thể",
      description:
        "Đánh giá không gian đô thị, xác định vị trí công viên trong mạng lưới xanh. " +
        "Phân tích nhu cầu cộng đồng và chức năng sinh thái.",
    },
    {
      step: 2,
      title: "Thiết Kế Sinh Thái",
      description:
        "Phát triển thiết kế tích hợp hệ thống sinh thái, khu giải trí, và hạ tầng xanh. " +
        "Lựa chọn cây trồng phù hợp với khí hậu đô thị.",
    },
    {
      step: 3,
      title: "Xây Dựng Hạ Tầng",
      description:
        "Thi công lối đi, hệ thống nước, chiếu sáng, và các tiện ích công cộng. " +
        "Đảm bảo tiếp cận cho mọi đối tượng trong cộng đồng.",
    },
    {
      step: 4,
      title: "Trồng Cây & Cảnh Quan",
      description:
        "Trồng cây theo quy hoạch, tạo cấu trúc rừng đa tầng và khu vực thảm cỏ. " +
        "Xây dựng các tiểu cảnh và khu vực chức năng.",
    },
    {
      step: 5,
      title: "Vận Hành & Quản Lý",
      description:
        "Lập kế hoạch quản lý dài hạn, bảo trì cây xanh và hệ thống. " +
        "Tổ chức hoạt động cộng đồng và giáo dục môi trường.",
    },
  ],
  benefits: [
    {
      title: "Cải Thiện Chất Lượng Không Khí",
      description:
        "Cây xanh hấp thụ CO2, bụi mịn và các chất ô nhiễm, tạo không khí trong lành cho đô thị.",
    },
    {
      title: "Giảm Hiệu Ứng Đảo Nhiệt",
      description: "Mảng xanh rộng lớn giảm nhiệt độ đô thị, tạo bóng mát và không gian mát mẻ.",
    },
    {
      title: "Tăng Giá Trị Bất Động Sản",
      description:
        "Công viên xanh nâng cao giá trị khu vực xung quanh, thu hút đầu tư và phát triển.",
    },
    {
      title: "Nâng Cao Sức Khỏe Cộng Đồng",
      description:
        "Không gian xanh khuyến khích hoạt động ngoài trời, giảm stress và cải thiện sức khỏe tinh thần.",
    },
  ],
  features: [
    "Rừng đô thị với cây bản địa đa dạng",
    "Đường dạo bộ và đạp xe xanh mát",
    "Khu vui chơi trẻ em an toàn",
    "Sân thể thao ngoài trời",
    "Khu picnic và tổ chức sự kiện",
    "Ao hồ sinh thái và thác nước",
    "Khu quan sát chim và động vật hoang dã",
    "Vườn thảo mộc và cây ăn trái cộng đồng",
    "Hệ thống thu gom nước mưa tích hợp",
    "Chiếu sáng năng lượng mặt trời",
  ],
  gallery: {
    title: "Thư Viện Công Viên Xanh",
    images: [
      `${ROUTES_IMAGE.ECO_RESORT.CONG_VIEN_CAY_XANH}/gallery-01.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.CONG_VIEN_CAY_XANH}/gallery-02.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.CONG_VIEN_CAY_XANH}/gallery-03.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.CONG_VIEN_CAY_XANH}/gallery-04.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.CONG_VIEN_CAY_XANH}/gallery-05.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.CONG_VIEN_CAY_XANH}/gallery-06.jpg`,
    ],
  },
};

// Ecological Tourism Area Category
export const ecoTourismData: EcoResortCategory = {
  id: "eco-tourism",
  title: "Khu Du Lịch Sinh Thái",
  slug: "khu-du-lich-sinh-thai",
  shortDescription:
    "Phát triển khu du lịch sinh thái bền vững, kết hợp bảo tồn đa dạng sinh học và phát triển kinh tế cộng đồng",
  heroImage: `${ROUTES_IMAGE.ECO_RESORT.KHU_DU_LICH_SINH_THAI}/hero.jpg`,
  description:
    "Du lịch sinh thái ra đời từ những năm 1980, vào buổi bình minh của phát triển bền vững, như một cách để " +
    "chuyển doanh thu du lịch thành bảo tồn và phát triển. Du lịch tái tạo tìm cách nâng cao vốn tự nhiên, " +
    "văn hóa và xã hội của các điểm đến trong khi tạo ra lợi ích tích cực ròng cho con người và hành tinh. " +
    "Nó nhấn mạnh sự hợp tác với cộng đồng địa phương và cách tiếp cận đầy tham vọng và toàn diện đối với tính bền vững, " +
    "vượt xa việc giảm tác động tiêu cực để tạo ra những tác động tích cực. Thiết kế và phát triển bền vững các điểm đến " +
    "du lịch trong môi trường nhạy cảm phải tuân theo phương pháp tiếp cận có ý thức về môi trường đáp ứng nhu cầu nguồn lực " +
    "và dịch vụ của thế hệ hiện tại và tương lai mà không ảnh hưởng đến sức khỏe của các hệ sinh thái cung cấp chúng.",
  approach: {
    title: "Phương Pháp Phát Triển Du Lịch Sinh Thái Tái Tạo",
    content:
      "Chúng tôi áp dụng phương pháp phát triển du lịch tái tạo, vượt xa việc chỉ giảm thiểu tác động tiêu cực. " +
      "Du lịch dựa trên thiên nhiên phụ thuộc vào việc hiểu biết các giá trị tự nhiên và văn hóa của địa điểm và làm nổi bật " +
      "các yếu tố độc đáo của nó. Phát triển và hoạt động trên các khu vực nhạy cảm và dễ bị tổn thương được xác định và tránh. " +
      "Bất kỳ ràng buộc hoặc yếu tố gây căng thẳng nào đối với hệ thống đều được xác định và khi không thể tránh được, chúng được giảm thiểu. " +
      "Thiết kế bất kỳ cơ sở nào trong trải nghiệm du lịch dựa trên thiên nhiên đều hài hòa với các đặc điểm tự nhiên của địa điểm " +
      "và không làm thay đổi đáng kể tình trạng tự nhiên của đất hoặc ảnh hưởng xấu đến các nguồn tài nguyên văn hóa và giá trị của nó. " +
      "Các thực hành bền vững và sự thoải mái của du khách được tối đa hóa bằng cách xem xét các yếu tố như khía cạnh và định hướng, " +
      "quản lý chất thải và ô nhiễm, tiết kiệm năng lượng và nước. Chúng tôi làm việc với cộng đồng địa phương, trong đó một số thuộc " +
      "dân tộc thiểu số, để tạo ra sự chuyển đổi từ sinh kế phụ thuộc vào tài nguyên sang một nền kinh tế du lịch sinh thái đa dạng.",
  },
  principles: [
    {
      icon: "shield-check",
      title: "Bảo Tồn Đa Dạng Sinh Học",
      description:
        "Bảo vệ các hệ sinh thái dễ bị tổn thương, môi trường sống quý hiếm. " +
        "Tạo môi trường cho động thực vật hoang dã phát triển tự nhiên.",
    },
    {
      icon: "users-round",
      title: "Tham Gia Đa Bên",
      description:
        "Hợp tác chặt chẽ với cộng đồng địa phương, chính quyền, và các bên liên quan. " +
        "Đảm bảo lợi ích công bằng và bền vững cho tất cả các bên.",
    },
    {
      icon: "sprout",
      title: "Phát Triển Tái Tạo",
      description:
        "Vượt xa giảm thiểu tác động, tạo ra lợi ích tích cực cho môi trường. " +
        "Khôi phục và cải thiện hệ sinh thái đã bị suy thoái.",
    },
    {
      icon: "landmark",
      title: "Bảo Tồn Văn Hóa",
      description:
        "Tôn trọng và bảo vệ di sản văn hóa, bản sắc dân tộc địa phương. " +
        "Tích hợp yếu tố văn hóa vào thiết kế và hoạt động du lịch.",
    },
    {
      icon: "graduation-cap",
      title: "Giáo Dục Môi Trường",
      description:
        "Nâng cao nhận thức về bảo vệ môi trường cho du khách và cộng đồng. " +
        "Tạo cơ hội học tập về thiên nhiên và văn hóa địa phương.",
    },
    {
      icon: "trending-up",
      title: "Phát Triển Kinh Tế Cộng Đồng",
      description:
        "Tạo việc làm và thu nhập bền vững cho người dân địa phương. " +
        "Đa dạng hóa sinh kế và giảm phụ thuộc vào khai thác tài nguyên.",
    },
  ],
  process: [
    {
      step: 1,
      title: "Đánh Giá & Quy Hoạch",
      description:
        "Khảo sát hệ sinh thái, đánh giá tác động môi trường, tham vấn cộng đồng. " +
        "Xác định các khu vực nhạy cảm cần bảo vệ.",
    },
    {
      step: 2,
      title: "Thiết Kế Bền Vững",
      description:
        "Phát triển thiết kế hài hòa với tự nhiên, giảm thiểu dấu chân sinh thái. " +
        "Sử dụng năng lượng tái tạo và vật liệu địa phương.",
    },
    {
      step: 3,
      title: "Xây Dựng Có Trách Nhiệm",
      description:
        "Thi công với tác động tối thiểu đến môi trường, bảo vệ động thực vật. " +
        "Tuân thủ nghiêm ngặt các quy định bảo vệ môi trường.",
    },
    {
      step: 4,
      title: "Vận Hành Sinh Thái",
      description:
        "Quản lý chất thải, tiết kiệm nước và năng lượng, loại bỏ nhựa một lần. " +
        "Đào tạo nhân viên về thực hành bền vững.",
    },
    {
      step: 5,
      title: "Giám Sát & Cải Tiến",
      description:
        "Theo dõi tác động môi trường, thu thập phản hồi từ cộng đồng. " +
        "Cải tiến liên tục các thực hành bền vững.",
    },
  ],
  benefits: [
    {
      title: "Bảo Vệ Môi Trường Tự Nhiên",
      description:
        "Du lịch sinh thái cung cấp động lực mạnh mẽ cho bảo tồn thiên nhiên, thay thế các hình thức sử dụng đất có hại.",
    },
    {
      title: "Phát Triển Kinh Tế Bền Vững",
      description:
        "Tạo thu nhập ổn định cho cộng đồng địa phương, giảm nghèo và cải thiện mức sống.",
    },
    {
      title: "Bảo Tồn Văn Hóa Bản Địa",
      description:
        "Duy trì và phát huy các giá trị văn hóa truyền thống, tạo niềm tự hào cộng đồng.",
    },
    {
      title: "Nâng Cao Nhận Thức",
      description:
        "Giáo dục du khách về bảo vệ môi trường và văn hóa, tạo ra những đại sứ cho bảo tồn.",
    },
  ],
  features: [
    "Nhà nghỉ sinh thái từ vật liệu tự nhiên",
    "Hệ thống năng lượng tái tạo (mặt trời, gió)",
    "Hệ thống xử lý nước thải sinh học",
    "Trang trại hữu cơ cung cấp thực phẩm",
    "Hoạt động trải nghiệm thiên nhiên có hướng dẫn",
    "Chương trình giáo dục môi trường",
    "Sản phẩm thủ công cộng đồng địa phương",
    "Trekking và quan sát động vật hoang dã",
    "Trải nghiệm văn hóa bản địa",
    "Đóng góp cho quỹ bảo tồn địa phương",
  ],
  gallery: {
    title: "Thư Viện Khu Du Lịch Sinh Thái",
    images: [
      `${ROUTES_IMAGE.ECO_RESORT.KHU_DU_LICH_SINH_THAI}/gallery-01.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.KHU_DU_LICH_SINH_THAI}/gallery-02.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.KHU_DU_LICH_SINH_THAI}/gallery-03.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.KHU_DU_LICH_SINH_THAI}/gallery-04.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.KHU_DU_LICH_SINH_THAI}/gallery-05.jpg`,
      `${ROUTES_IMAGE.ECO_RESORT.KHU_DU_LICH_SINH_THAI}/gallery-06.jpg`,
    ],
  },
};

// Export all categories as array
export const ecoResortCategories: EcoResortCategory[] = [
  landscapeGardenData,
  greenParkData,
  ecoTourismData,
];

// SEO Keywords for eco-resort pages
export const ecoResortSEOKeywords = {
  main: [
    "eco resort Việt Nam",
    "khu nghỉ dưỡng sinh thái",
    "thiết kế cảnh quan bền vững",
    "du lịch sinh thái",
    "công viên xanh đô thị",
  ],
  landscapeGarden: [
    "thiết kế cảnh quan sân vườn",
    "cảnh quan resort sinh thái",
    "vật liệu bền vững",
    "cây xanh bản địa",
    "kiến trúc sinh thái",
    "thiết kế sinh khí hậu",
    "sân vườn nghỉ dưỡng",
  ],
  greenPark: [
    "công viên cây xanh",
    "rừng đô thị",
    "không gian xanh đô thị",
    "hạ tầng xanh",
    "công viên sinh thái",
    "cải thiện môi trường đô thị",
    "giảm hiệu ứng đảo nhiệt",
  ],
  ecoTourism: [
    "khu du lịch sinh thái",
    "du lịch bền vững",
    "bảo tồn đa dạng sinh học",
    "du lịch tái tạo",
    "du lịch cộng đồng",
    "bảo tồn văn hóa",
    "phát triển bền vững",
  ],
};
