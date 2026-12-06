export interface DemoHeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  bullets: string[];
  image: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
}

export interface DemoService {
  id: string;
  slug: string;
  name: string;
  shortTitle: string;
  shortDesc: string;
  description: string;
  image: string;
  tolerance: string;
  workRange: string;
  leadTime: string;
  materials: string[];
  equipment: string[];
  applications: string[];
  workflowSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
}

export interface DemoCategory {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  tag: string;
  image: string;
}

export interface DemoProduct {
  id: string;
  sku: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  material: string;
  tolerance: string;
  leadTime: string;
  surfaceFinish: string;
  priceDisplay: string;
  featured: boolean;
  ribbon?: string;
  image: string;
  shortSpec: string;
  description: string;
  specs: { label: string; value: string }[];
  applications: string[];
}

export interface DemoWorkshopTile {
  id: string;
  title: string;
  machineSpec: string;
  category: string;
  image: string;
}

export interface DemoWhyPillar {
  id: string;
  title: string;
  description: string;
  metric: string;
  iconKey: "precision" | "schedule" | "pricing";
}

export interface DemoFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DemoEquipmentRow {
  stt: number;
  machineType: string;
  brandOrigin: string;
  specs: string;
  quantity: string;
  status: string;
}

export interface DemoNewsArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
  relatedServiceSlug: string;
}

export interface DemoPartner {
  id: string;
  name: string;
  sector: string;
  code: string;
  accent: string;
}

export const DEMO_BRAND = {
  companyFullName: "CÔNG TY CỔ PHẦN CƠ KHÍ CHÍNH XÁC BẾN THÀNH",
  companyShortName: "CƠ KHÍ BẾN THÀNH",
  tagline: "CHÍNH XÁC • BỀN BỈ • ĐÚNG TIẾN ĐỘ",
  mst: "0316892451",
  hqAddress: "248 Lý Thường Kiệt, P.14, Q.10, TP. Hồ Chí Minh",
  factoryAddress: "Lô C4-7, Đường Số 8, KCN Vĩnh Lộc, H. Bình Chánh, TP. Hồ Chí Minh",
  hotlineDisplay: "0902.887.387",
  hotlineHref: "tel:0902887387",
  zaloDisplay: "0902.887.387",
  email: "sales@cokhibenthanhdemo.vn",
  websiteDisplay: "cokhibenthanhdemo.vn",
  workingHours: "T2 – T7: 07:30 – 17:00",
  isoCert: "ISO 9001:2015",
  establishedYear: "2011",
  experienceYears: "15+",
  factoryArea: "4.800 m²",
  staffCount: "65+ Kỹ sư & KTV",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Khu+Cong+Nghiep+Vinh+Loc+Binh+Chanh+TP+HCM",
};

export const DEMO_HERO_SLIDES: DemoHeroSlide[] = [
  {
    id: "slide-cnc",
    badge: "ISO 9001:2015 • GIA CÔNG CHÍNH XÁC",
    title: "GIA CÔNG CƠ KHÍ CHÍNH XÁC CNC 3 – 4 – 5 TRỤC",
    subtitle: "Đáp ứng đơn chiếc, lô thử nghiệm R&D đến sản xuất hàng loạt chuẩn xuất khẩu.",
    bullets: [
      "Dung sai đạt chuẩn ±0.005mm trên hệ thống Phay & Tiện CNC Nhật Bản",
      "Gia công đa vật liệu: Thép hợp kim, Inox SUS304/316, Nhôm A6061, Đồng, Nhựa POM",
      "Kiểm soát chất lượng 100% bằng máy đo 3D CMM & Panme Mitutoyo",
      "Phản hồi báo giá kỹ thuật theo bản vẽ CAD/STEP trong vòng 2 giờ",
    ],
    image: "/demo/hero-cnc.svg",
    ctaPrimaryLabel: "XEM SẢN PHẨM",
    ctaPrimaryHref: "/demo/san-pham",
  },
  {
    id: "slide-laser",
    badge: "CÔNG NGHỆ FIBER LASER 6KW",
    title: "CẮT LASER FIBER CNC KHỔ LỚN 1500×3000MM",
    subtitle: "Mạch cắt mịn đẹp không ba via, tối ưu phôi tự động giúp tiết kiệm chi phí.",
    bullets: [
      "Cắt thép đen đến 25mm, Inox 16mm, Nhôm & Đồng thau độ dày đến 12mm",
      "Phần mềm Nesting tự động giảm 18% hao hụt vật tư cho đơn hàng lớn",
      "Nhận bản vẽ DXF, DWG, SolidWorks – Gia công nhanh trong 24 giờ",
      "Cung cấp đầy đủ chứng nhận CO/CQ vật liệu đầu vào theo yêu cầu",
    ],
    image: "/demo/hero-laser.svg",
    ctaPrimaryLabel: "XEM SẢN PHẨM",
    ctaPrimaryHref: "/demo/san-pham?category=kim-loai-tam",
  },
  {
    id: "slide-sheetmetal",
    badge: "GIẢI PHÁP KIM LOẠI TẤM TRỌN GÓI",
    title: "CHẤN DẬP CNC & HÀN KẾT CẤU CÔNG NGHIỆP",
    subtitle: "Đồng bộ từ cắt phôi, chấn góc, hàn TIG/MIG đến hoàn thiện sơn tĩnh điện.",
    bullets: [
      "Máy chấn thủy lực Amada 160 tấn – Độ lặp lại góc chấn chuẩn ±0.3°",
      "Gia công vỏ tủ điện IP65, khung máy thực phẩm, vỏ máy tự động hóa",
      "Dây chuyền xử lý bề mặt: Sơn tĩnh điện, Xi mạ kẽm, Anodizing nhôm",
      "Giao hàng tận nơi tại các KCN TP.HCM, Bình Dương, Đồng Nai, Long An",
    ],
    image: "/demo/hero-sheetmetal.svg",
    ctaPrimaryLabel: "XEM SẢN PHẨM",
    ctaPrimaryHref: "/demo/san-pham?category=ket-cau-thep-nhe",
  },
];

export const DEMO_SERVICES: DemoService[] = [
  {
    id: "svc-cnc",
    slug: "cnc",
    name: "Gia công CNC chính xác",
    shortTitle: "Gia công CNC",
    shortDesc:
      "Phay CNC 3–5 trục và Tiện CNC trục dài độ chính xác cao, chuyên chi tiết máy, đồ gá và khuôn mẫu.",
    description:
      "Dây chuyền phay và tiện CNC tốc độ cao nhập khẩu từ Nhật Bản cho phép gia công các biên dạng 3D phức tạp, chi tiết đồng trục và cụm lắp ghép yêu cầu dung sai khắt khe. Đội ngũ kỹ sư CAM tối ưu hóa đường chạy dao giúp giảm thời gian chu kỳ và giữ bề mặt bóng mịn.",
    image: "/demo/service-cnc.svg",
    tolerance: "±0.005 mm",
    workRange: "Phay 1200×650×600 mm • Tiện Ø420×1000 mm",
    leadTime: "3 – 7 ngày làm việc",
    materials: [
      "Thép hợp kim: S45C, SCM440, SKD11, SKD61",
      "Thép không gỉ: SUS304, SUS316L, SUS420J2",
      "Nhôm hàng không & công nghiệp: A6061-T6, A5052, A7075",
      "Kim loại màu & nhựa kỹ thuật: Đồng thau C3604, POM, MC Nylon, PEEK",
    ],
    equipment: [
      "Trung tâm phay CNC 5 trục Mazak Variaxis",
      "Máy phay đứng CNC Fanuc Robodrill & Mori Seiki",
      "Máy tiện CNC cấp phôi tự động Okuma LB3000",
    ],
    applications: [
      "Trục truyền động, puly, mặt bích và ống lót công nghiệp",
      "Đồ gá kiểm tra (Jig CMM), đồ gá hàn và khuôn dập nguội",
      "Linh kiện tự động hóa, tay gắp robot và phụ tùng thay thế OEM",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Tiếp nhận bản vẽ CAD/STEP",
        detail: "Nhận file 2D/3D (STEP, IGES, DWG, PDF) hoặc đo mẫu thực tế bằng thước & máy scan.",
      },
      {
        step: "02",
        title: "Phân tích DFM & Báo giá",
        detail: "Kỹ sư rà soát dung sai hình học, đề xuất phương án tối ưu chi phí và gửi báo giá trong 2h.",
      },
      {
        step: "03",
        title: "Lập trình CAM & Chuẩn bị phôi",
        detail: "Kiểm tra chứng chỉ CO/CQ phôi, mô phỏng đường dao chống va chạm trên Mastercam/NX.",
      },
      {
        step: "04",
        title: "Gia công CNC & Xử lý bề mặt",
        detail: "Thực hiện phay/tiện chính xác, nhiệt luyện thấm nitơ, mạ niken hoặc anodize theo yêu cầu.",
      },
      {
        step: "05",
        title: "Đo kiểm QC & Bàn giao",
        detail: "Đo kiểm 100% kích thước then chốt, lập biên bản QC và đóng gói chống gỉ giao tận nơi.",
      },
    ],
  },
  {
    id: "svc-laser",
    slug: "laser-fiber",
    name: "Gia công cắt Laser Fiber",
    shortTitle: "Cắt Laser Fiber",
    shortDesc:
      "Cắt Laser Fiber CNC công suất 6kW khổ 1500×3000mm với tốc độ cao, mạch cắt sắc nét không cần gia công lại.",
    description:
      "Hệ thống máy cắt Laser Fiber nguồn IPG công suất 6kW xử lý mượt mà thép tấm dày, Inox bề mặt gương và hợp kim nhôm phản quang cao. Khả năng cắt khí Nitơ áp suất cao đảm bảo cạnh cắt trắng sáng, không bị oxy hóa, sẵn sàng cho bước chấn gấp và hàn trực tiếp.",
    image: "/demo/service-laser.svg",
    tolerance: "±0.03 mm",
    workRange: "Khổ bàn cắt 1500×3000 mm • Tải trọng bàn 1.200 kg",
    leadTime: "24 – 72 giờ làm việc",
    materials: [
      "Thép tấm SS400, Q235, CT3: độ dày 0.5 mm – 25 mm",
      "Inox SUS304 / SUS201 / SUS316: độ dày 0.4 mm – 16 mm",
      "Thép mạ kẽm, tôn ZAM: độ dày 0.5 mm – 6 mm",
      "Nhôm tấm A5052/A1050 & Đồng thau: độ dày 0.5 mm – 12 mm",
    ],
    equipment: [
      "Máy cắt Laser Fiber CNC 6kW bàn chuyển đổi tự động",
      "Hệ thống cấp khí Nitơ/Oxy tinh khiết áp suất cao",
      "Phần mềm tối ưu sắp xếp phôi CypNest / SigmaNEST",
    ],
    applications: [
      "Bản mã kết cấu thép, mặt bích, chi tiết tấm đột lỗ",
      "Vỏ tủ điện công nghiệp, bảng điều khiển và khay cáp",
      "Hoa văn vách ngăn kỹ thuật, lưới lọc công nghiệp và vỏ máy",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Kiểm tra file DXF / DWG",
        detail: "Làm sạch đường nét trùng lặp, kiểm tra hệ số giãn nở và đường kính lỗ nhỏ nhất.",
      },
      {
        step: "02",
        title: "Nesting tối ưu vật tư",
        detail: "Sắp xếp chi tiết thông minh trên khổ tôn chuẩn nhằm tiết kiệm tối đa phôi thừa.",
      },
      {
        step: "03",
        title: "Cắt Laser Fiber tốc độ cao",
        detail: "Thiết lập tiêu cự tự động và khí cắt phù hợp cho từng độ dày vật liệu.",
      },
      {
        step: "04",
        title: "Làm sạch ba via & Đánh số mã",
        detail: "Kiểm tra cạnh cắt, tẩy xỉ nhẹ nếu dùng khí Oxy và phân loại theo từng cụm lắp.",
      },
      {
        step: "05",
        title: "Chuyển tiếp chấn / Giao hàng",
        detail: "Bọc màng PE chống trầy cho Inox/Nhôm hoặc chuyển thẳng sang tổ chấn CNC.",
      },
    ],
  },
  {
    id: "svc-sheetmetal",
    slug: "chan-dap-han",
    name: "Gia công chấn dập & hàn kết cấu",
    shortTitle: "Chấn dập & Hàn",
    shortDesc:
      "Chấn gấp CNC thủy lực 160 tấn, đột dập và hàn TIG/MIG/Laser hoàn thiện tủ máy, khung băng tải và kết cấu thép.",
    description:
      "Kết hợp giữa máy chấn CNC đa trục Amada và đội ngũ thợ hàn bậc 5G/6G, chúng tôi sản xuất hoàn chỉnh các kết cấu vỏ máy, khung băng tải, bồn chứa công nghiệp và tủ bảng điện. Mối hàn được kiểm tra độ ngấu, mài phẳng thẩm mỹ và xử lý sơn tĩnh điện khép kín.",
    image: "/demo/service-sheetmetal.svg",
    tolerance: "±0.2 mm • Góc chấn ±0.3°",
    workRange: "Chiều dài chấn đến 3.200 mm • Lực chấn 160 tấn",
    leadTime: "4 – 10 ngày làm việc",
    materials: [
      "Tôn đen cán nguội SPCC, thép tấm SS400",
      "Inox 304/316 đạt chuẩn vệ sinh an toàn thực phẩm & dược phẩm",
      "Thép hình hộp, V, U, I cho khung giá đỡ và sàn thao tác",
      "Nhôm định hình & tấm hợp kim nhôm A5052",
    ],
    equipment: [
      "Máy chấn CNC Amada HFE 160 tấn – 8 trục điều khiển",
      "Máy hàn TIG xung, hàn MIG/MAG và hàn Laser cầm tay",
      "Hệ thống cân chỉnh thước đo góc laser & dưỡng kiểm chuyên dụng",
    ],
    applications: [
      "Vỏ tủ điện công nghiệp, tủ mạng, trạm kiosk tự động",
      "Khung bệ máy CNC, khung băng tải thực phẩm & kho vận",
      "Máng xả liệu, phễu cấp liệu Inox và kết cấu nhà xưởng nhẹ",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Trải phẳng 3D & Tính hệ số K",
        detail: "Chuyển mô hình kim loại tấm 3D sang bản vẽ khai triển chính xác theo dao cối chấn.",
      },
      {
        step: "02",
        title: "Định hình chấn gấp CNC",
        detail: "Chấn theo trình tự mô phỏng tránh cấn va đập với độ chính xác góc cao.",
      },
      {
        step: "03",
        title: "Gá lắp & Hàn TIG/MIG/Laser",
        detail: "Sử dụng đồ gá định vị hạn chế biến dạng nhiệt, đảm bảo kích thước phủ bì chuẩn.",
      },
      {
        step: "04",
        title: "Xử lý mối hàn & Sơn phủ",
        detail: "Mài tinh, tẩy mối hàn Inox hoặc xử lý phosphat sơn tĩnh điện ngoài trời.",
      },
      {
        step: "05",
        title: "Nghiệm thu tổng thể & Lắp đặt",
        detail: "Kiểm tra độ kín, độ vuông góc khung và bàn giao lắp đặt tại công trình.",
      },
    ],
  },
];

export const DEMO_CATEGORIES: DemoCategory[] = [
  {
    id: "cat-1",
    slug: "chi-tiet-may-cnc",
    name: "Chi tiết máy CNC",
    shortDesc: "Trục truyền động, mặt bích, bạc lót, cụm chi tiết phay tiện dung sai ±0.005mm.",
    tag: "Phay & Tiện CNC",
    image: "/demo/categories/cat-cnc-parts.svg",
  },
  {
    id: "cat-2",
    slug: "khuon-mau-do-ga",
    name: "Khuôn mẫu & Đồ gá",
    shortDesc: "Đồ gá kiểm tra CMM, jig hàn tự động, khuôn dập nguội & khuôn ép nhựa kỹ thuật.",
    tag: "Jig & Mold",
    image: "/demo/categories/cat-jigs-molds.svg",
  },
  {
    id: "cat-3",
    slug: "kim-loai-tam",
    name: "Gia công kim loại tấm",
    shortDesc: "Vỏ tủ điện IP65, vỏ máy cắt CNC, bảng điều khiển & bản mã cắt Laser Fiber.",
    tag: "Laser & Chấn CNC",
    image: "/demo/categories/cat-sheet-metal.svg",
  },
  {
    id: "cat-4",
    slug: "bang-tai-truyen-dong",
    name: "Băng tải & Cơ cấu truyền động",
    shortDesc: "Băng tải con lăn Inox, băng tải PVC, nhông xích & cơ cấu nâng hạ nhà máy.",
    tag: "Tự động hóa",
    image: "/demo/categories/cat-conveyor.svg",
  },
  {
    id: "cat-5",
    slug: "phu-tung-cong-nghiep",
    name: "Phụ tùng công nghiệp",
    shortDesc: "Bánh răng trụ, bánh răng côn, khớp nối trục và gối đỡ bạc đạn thay thế OEM.",
    tag: "OEM / Spare Parts",
    image: "/demo/categories/cat-spare-parts.svg",
  },
  {
    id: "cat-6",
    slug: "ket-cau-thep-nhe",
    name: "Kết cấu thép nhẹ",
    shortDesc: "Khung sàn thao tác, cầu thang kỹ thuật, giá kệ kho hàng & kèo thép mạ kẽm.",
    tag: "Kết cấu nhà xưởng",
    image: "/demo/categories/cat-steel-structure.svg",
  },
];

export const DEMO_PRODUCTS: DemoProduct[] = [
  {
    id: "prod-01",
    sku: "BT-CNC-01",
    name: "Trục truyền động chính xác CNC SUS304",
    categorySlug: "chi-tiet-may-cnc",
    categoryName: "Chi tiết máy CNC",
    material: "Inox SUS304 / Thép S45C",
    tolerance: "±0.005 mm",
    leadTime: "3 – 5 ngày",
    surfaceFinish: "Mài tròn tinh Ra 0.4µm",
    priceDisplay: "Liên hệ báo giá",
    featured: true,
    ribbon: "Nổi bật",
    image: "/demo/products/prod-01.svg",
    shortSpec: "Ø20–Ø120mm • Tiện CNC + Mài tròn tâm",
    description:
      "Gia công trục bậc, trục then hoa và trục truyền động tốc độ cao cho dây chuyền đóng gói thực phẩm và máy công cụ. Độ đồng tâm và độ nhám bề mặt kiểm soát chặt chẽ bằng máy đo độ tròn.",
    specs: [
      { label: "Vật liệu tiêu chuẩn", value: "Inox SUS304, SUS316, Thép C45, SCM440" },
      { label: "Đường kính gia công", value: "Ø10 mm – Ø250 mm" },
      { label: "Chiều dài tối đa", value: "1.200 mm" },
      { label: "Dung sai lắp ghép", value: "ISO h6 / g6 (±0.005 mm)" },
      { label: "Xử lý nhiệt", value: "Tôi cao tần đạt 52–58 HRC (tùy chọn)" },
    ],
    applications: [
      "Trục máy đóng gói, máy chiết rót thực phẩm",
      "Trục chính truyền động động cơ servo và hộp số",
    ],
  },
  {
    id: "prod-02",
    sku: "BT-CNC-02",
    name: "Mặt bích nối ống chịu áp lực JIS 10K / DIN",
    categorySlug: "chi-tiet-may-cnc",
    categoryName: "Chi tiết máy CNC",
    material: "Inox SUS316L / Thép SS400",
    tolerance: "±0.02 mm",
    leadTime: "2 – 4 ngày",
    surfaceFinish: "Tiện mặt rãnh chống trượt",
    priceDisplay: "Liên hệ báo giá",
    featured: false,
    ribbon: "Bán chạy",
    image: "/demo/products/prod-02.svg",
    shortSpec: "DN25–DN400 • Khoan lỗ CNC chia độ chuẩn",
    description:
      "Gia công mặt bích đặc, mặt bích cổ hàn và mặt bích phi tiêu chuẩn theo bản vẽ hệ thống đường ống áp lực, nhà máy hóa chất và trạm xử lý nước thải.",
    specs: [
      { label: "Tiêu chuẩn áp dụng", value: "JIS 10K/20K, ANSI Class 150/300, DIN PN16" },
      { label: "Dải kích thước", value: "DN15 đến DN500" },
      { label: "Độ phẳng bề mặt", value: "≤ 0.03 mm" },
      { label: "Chứng từ đi kèm", value: "Chứng chỉ vật liệu CO/CQ & Biên bản QC" },
    ],
    applications: [
      "Hệ thống đường ống hơi nóng, dầu truyền nhiệt",
      "Bồn áp lực công nghiệp thực phẩm & dược phẩm",
    ],
  },
  {
    id: "prod-03",
    sku: "BT-JIG-01",
    name: "Đồ gá kiểm tra cụm linh kiện (Jig CMM)",
    categorySlug: "khuon-mau-do-ga",
    categoryName: "Khuôn mẫu & Đồ gá",
    material: "Nhôm A6061-T6 & Thép SKD11",
    tolerance: "±0.01 mm",
    leadTime: "5 – 10 ngày",
    surfaceFinish: "Anodize đen mờ chống chói",
    priceDisplay: "Theo yêu cầu",
    featured: true,
    ribbon: "Gia công theo yêu cầu",
    image: "/demo/products/prod-03.svg",
    shortSpec: "Phay CNC 5 trục • Hiệu chuẩn chứng nhận CMM",
    description:
      "Thiết kế và chế tạo đồ gá kiểm tra kích thước nhanh, đồ gá hàn và đồ gá lắp ráp cho các nhà máy điện tử, linh kiện ô tô và xe máy tại các khu công nghiệp.",
    specs: [
      { label: "Đế gá chính", value: "Nhôm tấm A6061-T6 hoặc Bakelite cách điện" },
      { label: "Chốt định vị", value: "Thép SKD11 nhiệt luyện 58–60 HRC" },
      { label: "Kẹp gá nhanh", value: "Toggle Clamp tiêu chuẩn Misumi / Kakuta" },
      { label: "Hiệu chuẩn", value: "Báo cáo đo kiểm 3D CMM đi kèm mỗi bộ Jig" },
    ],
    applications: [
      "Kiểm tra nhanh cụm nhựa/kim loại trên dây chuyền QC",
      "Định vị phôi cho robot hàn và máy lắp ráp tự động",
    ],
  },
  {
    id: "prod-04",
    sku: "BT-JIG-02",
    name: "Khuôn dập liên hoàn hợp kim SKD11",
    categorySlug: "khuon-mau-do-ga",
    categoryName: "Khuôn mẫu & Đồ gá",
    material: "Thép khuôn SKD11 / DC53",
    tolerance: "±0.005 mm",
    leadTime: "10 – 18 ngày",
    surfaceFinish: "Mài phẳng & Cắt dây EDM",
    priceDisplay: "Theo yêu cầu",
    featured: true,
    ribbon: "Nổi bật",
    image: "/demo/products/prod-04.svg",
    shortSpec: "Nhiệt luyện chân không 60 HRC • Tuổi thọ >500.000 lần dập",
    description:
      "Gia công bộ khuôn đột lỗ, khuôn uốn định hình và khuôn dập liên hoàn phục vụ sản xuất linh kiện thép tấm, pát đỡ cơ khí và phụ kiện ngành điện.",
    specs: [
      { label: "Thép chày cối", value: "SKD11 Nhật Bản / DC53 tôi chân không" },
      { label: "Độ cứng làm việc", value: "59 – 62 HRC" },
      { label: "Công nghệ gia công", value: "Phay CNC tốc độ cao + Cắt dây EDM + Mài phẳng" },
      { label: "Thử khuôn", value: "Bao gồm chạy mẫu thử 20–50 sản phẩm nghiệm thu" },
    ],
    applications: [
      "Sản xuất hàng loạt pát thép, phụ kiện tủ bảng điện",
      "Gia công chi tiết dập nguội chính xác cao",
    ],
  },
  {
    id: "prod-05",
    sku: "BT-SHT-01",
    name: "Vỏ tủ điện công nghiệp sơn tĩnh điện IP65",
    categorySlug: "kim-loai-tam",
    categoryName: "Gia công kim loại tấm",
    material: "Tôn SPCC / Inox SUS304",
    tolerance: "±0.2 mm",
    leadTime: "4 – 7 ngày",
    surfaceFinish: "Sơn tĩnh điện RAL 7035 / 7032",
    priceDisplay: "Liên hệ báo giá",
    featured: false,
    ribbon: "Bán chạy",
    image: "/demo/products/prod-05.svg",
    shortSpec: "Độ dày 1.5–2.5mm • Gioăng PU chống bụi nước IP65",
    description:
      "Gia công vỏ tủ điện phân phối, tủ điều khiển PLC và vỏ máy tự động hóa theo kích thước đặt hàng. Sử dụng công nghệ cắt Laser Fiber và chấn CNC cho mép gấp sắc nét, khít kín.",
    specs: [
      { label: "Độ dày thân vỏ", value: "1.2 mm / 1.5 mm / 2.0 mm" },
      { label: "Tấm lắp thiết bị", value: "Tôn mạ kẽm 2.0 mm hoặc cam RAL 2004" },
      { label: "Cấp bảo vệ", value: "IP54 (trong nhà) hoặc IP65 (ngoài trời)" },
      { label: "Phụ kiện đồng bộ", value: "Khóa tay nắm ABT, bản lề âm, gioăng xốp" },
    ],
    applications: [
      "Tủ điều khiển hệ thống xử lý nước & HVAC",
      "Tủ phân phối điện nhà xưởng và trạm năng lượng mặt trời",
    ],
  },
  {
    id: "prod-06",
    sku: "BT-SHT-02",
    name: "Khung vỏ máy & máng bảo vệ Inox 304",
    categorySlug: "kim-loai-tam",
    categoryName: "Gia công kim loại tấm",
    material: "Inox SUS304 bề mặt HL/2B",
    tolerance: "±0.15 mm",
    leadTime: "5 – 8 ngày",
    surfaceFinish: "Đánh xước Hairline & Tẩy mối hàn",
    priceDisplay: "Theo yêu cầu",
    featured: false,
    image: "/demo/products/prod-06.svg",
    shortSpec: "Hàn Laser/TIG thẩm mỹ • Đạt chuẩn GMP thực phẩm",
    description:
      "Sản xuất vỏ bao che máy tự động, máng trượt sản phẩm và nắp bảo vệ an toàn bằng Inox 304 cho nhà máy chế biến thủy sản, đồ uống và dược phẩm.",
    specs: [
      { label: "Vật liệu chính", value: "Inox SUS304 / SUS316 bề mặt No.4 hoặc 2B" },
      { label: "Độ dày tấm", value: "1.0 mm – 4.0 mm" },
      { label: "Công nghệ hàn", value: "Hàn Laser & TIG có khí bảo vệ mặt sau" },
      { label: "Cạnh an toàn", value: "Chấn gập mép biên an toàn cho công nhân vận hành" },
    ],
    applications: [
      "Dây chuyền đóng gói dược phẩm & thực phẩm sạch",
      "Vỏ che chắn bảo vệ máy cắt và trạm robot",
    ],
  },
  {
    id: "prod-07",
    sku: "BT-CNV-01",
    name: "Băng tải con lăn trọng lực khung Inox 304",
    categorySlug: "bang-tai-truyen-dong",
    categoryName: "Băng tải & Cơ cấu truyền động",
    material: "Khung Inox 304 / Thép sơn tĩnh điện",
    tolerance: "±0.5 mm",
    leadTime: "7 – 12 ngày",
    surfaceFinish: "Inox xước mờ / Sơn công nghiệp",
    priceDisplay: "Liên hệ báo giá",
    featured: true,
    ribbon: "Nổi bật",
    image: "/demo/products/prod-07.svg",
    shortSpec: "Con lăn Ø50–Ø60mm • Tải trọng đến 150 kg/mét",
    description:
      "Thiết kế và chế tạo hệ thống băng tải con lăn tự do, băng tải con lăn truyền động xích và băng tải PVC lắp ghép theo layout thực tế của từng kho vận và phân xưởng.",
    specs: [
      { label: "Chiều rộng mặt băng", value: "400 mm – 1.000 mm (tùy biến)" },
      { label: "Đường kính con lăn", value: "Ø38 / Ø50 / Ø60 mm, trục thép đặc Ø12–Ø15" },
      { label: "Chân tăng chỉnh", value: "Điều chỉnh chiều cao ±50 mm, bánh xe khóa" },
      { label: "Tải trọng thiết kế", value: "80 – 200 kg / mét dài" },
    ],
    applications: [
      "Dây chuyền phân loại thùng carton, kho hàng logistics",
      "Kết nối các trạm kiểm tra và đóng gói cuối dây chuyền",
    ],
  },
  {
    id: "prod-08",
    sku: "BT-SPR-01",
    name: "Bánh răng trụ truyền động mô-đun M3",
    categorySlug: "phu-tung-cong-nghiep",
    categoryName: "Phụ tùng công nghiệp",
    material: "Thép hợp kim SCM440 / 20CrMnTi",
    tolerance: "±0.01 mm (ISO Grade 6)",
    leadTime: "5 – 9 ngày",
    surfaceFinish: "Thấm carbon & Mài răng CNC",
    priceDisplay: "Gia công theo mẫu",
    featured: false,
    ribbon: "Gia công theo yêu cầu",
    image: "/demo/products/prod-08.svg",
    shortSpec: "Mô-đun M1–M8 • Phay lăn răng + Nhiệt luyện",
    description:
      "Gia công các loại bánh răng trụ răng thẳng, răng nghiêng, bánh răng côn và thanh răng thay thế cho hộp giảm tốc công nghiệp, máy ép nhựa và máy cán tôn.",
    specs: [
      { label: "Dải mô-đun răng", value: "M1.0 đến M10 (hoặc DP hệ Inch)" },
      { label: "Đường kính ngoài tối đa", value: "Ø500 mm" },
      { label: "Nhiệt luyện bề mặt răng", value: "55 – 60 HRC chống mài mòn" },
      { label: "Lỗ trục & rãnh then", value: "Xọc then chuẩn DIN 6885 hoặc theo mẫu hỏng" },
    ],
    applications: [
      "Phục hồi hộp số công nghiệp và máy công trình",
      "Truyền động máy trộn, máy nghiền và băng tải nặng",
    ],
  },
  {
    id: "prod-09",
    sku: "BT-SPR-02",
    name: "Khớp nối trục đàn hồi & Gối đỡ bạc đạn CNC",
    categorySlug: "phu-tung-cong-nghiep",
    categoryName: "Phụ tùng công nghiệp",
    material: "Thép C45 / Nhôm A7075 + Cao su PU",
    tolerance: "±0.01 mm",
    leadTime: "3 – 5 ngày",
    surfaceFinish: "Nhuộm đen chống gỉ / Anodize",
    priceDisplay: "Liên hệ báo giá",
    featured: false,
    image: "/demo/products/prod-09.svg",
    shortSpec: "Độ đồng trục cao • Giảm chấn rung động động cơ",
    description:
      "Sản xuất khớp nối ngàm, khớp nối xích và cụm gối đỡ vòng bi gia công nguyên khối bằng CNC đảm bảo độ đồng tâm trục tối ưu và tăng tuổi thọ vòng bi.",
    specs: [
      { label: "Lỗ trục gia công", value: "Ø12 mm – Ø95 mm" },
      { label: "Vòng giảm chấn", value: "Polyurethane (PU) độ cứng 92A chịu dầu" },
      { label: "Cân bằng động", value: "Đạt chuẩn G6.3 cho tốc độ đến 3.000 rpm" },
    ],
    applications: [
      "Liên kết động cơ điện, bơm thủy lực và trục khuấy",
      "Cụm trục đỡ trên máy chế biến gỗ và bao bì",
    ],
  },
  {
    id: "prod-10",
    sku: "BT-STL-01",
    name: "Khung sàn thao tác & Kết cấu thép mạ kẽm",
    categorySlug: "ket-cau-thep-nhe",
    categoryName: "Kết cấu thép nhẹ",
    material: "Thép hình U, I, H & Tấm nhám chống trượt",
    tolerance: "±1.0 mm",
    leadTime: "7 – 15 ngày",
    surfaceFinish: "Mạ kẽm nhúng nóng / Sơn Epoxy 2 thành phần",
    priceDisplay: "Liên hệ báo giá",
    featured: false,
    image: "/demo/products/prod-10.svg",
    shortSpec: "Thiết kế chịu tải 500 kg/m² • Lắp ghép bu-lông",
    description:
      "Gia công chế tạo sàn thao tác bảo trì máy, cầu thang kỹ thuật, giá đỡ đường ống và kết cấu thép tiền chế lắp ghép nhanh bằng bu-lông cường độ cao tại nhà máy.",
    specs: [
      { label: "Vật liệu thép", value: "SS400 / Q345B đạt tiêu chuẩn ASTM/JIS" },
      { label: "Mặt sàn", value: "Tấm thép gân chống trượt hoặc Sàn Grating mạ kẽm" },
      { label: "Liên kết", value: "Bản mã cắt Laser + Bu-lông cấp bền 8.8" },
      { label: "Chống ăn mòn", value: "Mạ kẽm nhúng nóng hoặc sơn Epoxy 3 lớp" },
    ],
    applications: [
      "Sàn thao tác bồn trộn, tháp giải nhiệt và hệ thống silo",
      "Kệ kho vật tư nặng và hành lang kỹ thuật nhà xưởng",
    ],
  },
];

export const DEMO_WORKSHOP_GALLERY: DemoWorkshopTile[] = [
  {
    id: "ws-1",
    title: "Trung tâm Phay CNC 5 trục độ chính xác cao",
    machineSpec: "Mazak Variaxis • Trục chính 12.000 rpm • ±0.005mm",
    category: "Xưởng Phay CNC",
    image: "/demo/workshop/ws-1.svg",
  },
  {
    id: "ws-2",
    title: "Hệ thống Tiện CNC cấp phôi tự động",
    machineSpec: "Okuma LB3000 • Gia công trục dài đến 1.000mm",
    category: "Xưởng Tiện CNC",
    image: "/demo/workshop/ws-2.svg",
  },
  {
    id: "ws-3",
    title: "Máy cắt Laser Fiber CNC 6kW khổ lớn",
    machineSpec: "Bàn cắt 1500×3000mm • Cắt thép đến 25mm",
    category: "Phân xưởng Laser",
    image: "/demo/workshop/ws-3.svg",
  },
  {
    id: "ws-4",
    title: "Máy chấn CNC thủy lực Amada 160 tấn",
    machineSpec: "8 trục điều khiển • Chiều dài chấn 3.200mm",
    category: "Kim loại tấm",
    image: "/demo/workshop/ws-4.svg",
  },
  {
    id: "ws-5",
    title: "Tổ hợp Hàn TIG/MIG & Hàn Laser kết cấu",
    machineSpec: "Thợ hàn bậc 5G/6G • Đồ gá định vị chính xác",
    category: "Xưởng Hàn & Kết cấu",
    image: "/demo/workshop/ws-5.svg",
  },
  {
    id: "ws-6",
    title: "Phòng đo kiểm QC & Hiệu chuẩn CMM",
    machineSpec: "CMM 3D • Panme điện tử Mitutoyo • Máy đo độ nhám",
    category: "Kiểm soát chất lượng",
    image: "/demo/workshop/ws-6.svg",
  },
  {
    id: "ws-7",
    title: "Kho phôi nguyên liệu chuẩn chứng chỉ CO/CQ",
    machineSpec: "Sẵn kho SUS304, A6061, S45C, SKD11, SS400",
    category: "Kho vật tư",
    image: "/demo/workshop/ws-7.svg",
  },
  {
    id: "ws-8",
    title: "Khu vực đóng gói pallet & Giao nhận toàn quốc",
    machineSpec: "Bọc dầu chống gỉ VCI • Giao nhanh KCN miền Nam",
    category: "Logistics & Xuất xưởng",
    image: "/demo/workshop/ws-8.svg",
  },
];

export const DEMO_WHY_PILLARS: DemoWhyPillar[] = [
  {
    id: "why-1",
    title: "Chính xác tuyệt đối chuẩn ISO 9001:2015",
    description:
      "Mọi chi tiết trước khi xuất xưởng đều được kiểm tra bằng máy đo 3D CMM và thiết bị Mitutoyo hiệu chuẩn định kỳ, cam kết đúng 100% dung sai bản vẽ kỹ thuật.",
    metric: "±0.005mm",
    iconKey: "precision",
  },
  {
    id: "why-2",
    title: "Đúng tiến độ – Chủ động năng lực sản xuất",
    description:
      "Sở hữu hơn 35 máy móc CNC & kim loại tấm khép kín tại nhà máy 4.800 m², không qua trung gian gia công ngoài nên kiểm soát chặt chẽ tiến độ giao hàng.",
    metric: "99.2% Đúng hẹn",
    iconKey: "schedule",
  },
  {
    id: "why-3",
    title: "Giá xưởng minh bạch – Hỗ trợ kỹ thuật DFM",
    description:
      "Đội ngũ kỹ sư tư vấn tối ưu kết cấu bản vẽ giúp giảm hao hụt phôi và thời gian đứng máy, mang lại đơn giá cạnh tranh cho cả đơn hàng mẫu và sản xuất loạt lớn.",
    metric: "Tiết kiệm 15–20%",
    iconKey: "pricing",
  },
];

export const DEMO_FAQS: DemoFaqItem[] = [
  {
    id: "faq-1",
    question: "Công ty có nhận gia công đơn hàng số lượng ít (1–5 chi tiết mẫu) không?",
    answer:
      "Có. Chúng tôi nhận gia công từ 1 chi tiết đơn chiếc, cụm mẫu R&D cho đến các đơn hàng sản xuất hàng loạt hàng nghìn sản phẩm/tháng. Với khách hàng làm mẫu thử nghiệm, kỹ sư sẽ tư vấn phương án gia công nhanh và tối ưu chi phí nhất.",
  },
  {
    id: "faq-2",
    question: "Định dạng bản vẽ nào cần gửi khi yêu cầu báo giá gia công?",
    answer:
      "Quý khách có thể gửi file 3D (STEP, IGES, X_T, SolidWorks) kèm bản vẽ 2D ghi dung sai (PDF, DWG, DXF). Trường hợp chưa có bản vẽ hoàn chỉnh, quý khách có thể gửi mẫu vật lý hoặc phác thảo kích thước để kỹ sư chúng tôi dựng lại bản vẽ 3D miễn phí.",
  },
  {
    id: "faq-3",
    question: "Thời gian phản hồi báo giá và giao hàng tiêu chuẩn là bao lâu?",
    answer:
      "Báo giá tiêu chuẩn được gửi trong vòng 2 – 4 giờ làm việc sau khi tiếp nhận đầy đủ thông số. Thời gian giao hàng cắt Laser Fiber chỉ từ 24–72 giờ; gia công chi tiết CNC từ 3–7 ngày làm việc tùy độ phức tạp và xử lý bề mặt.",
  },
  {
    id: "faq-4",
    question: "Vật liệu gia công có đầy đủ chứng nhận CO/CQ và hóa đơn VAT không?",
    answer:
      "Tất cả đơn hàng đều xuất hóa đơn GTGT đầy đủ và đính kèm chứng nhận xuất xứ, thành phần vật liệu (CO/CQ), biên bản kiểm tra chất lượng (QC Report) cũng như chứng nhận nhiệt luyện/xi mạ khi khách hàng yêu cầu.",
  },
  {
    id: "faq-5",
    question: "Chính sách bảo hành và xử lý sai lệch kích thước như thế nào?",
    answer:
      "Chúng tôi cam kết gia công lại hoặc đổi mới miễn phí 100% trong vòng 48 giờ nếu có bất kỳ chi tiết nào nằm ngoài dung sai cho phép trên bản vẽ đã thống nhất, đồng thời hỗ trợ chi phí vận chuyển hai chiều.",
  },
  {
    id: "faq-6",
    question: "Công ty có hỗ trợ giao hàng đến các tỉnh ngoài TP.HCM không?",
    answer:
      "Chúng tôi có đội xe tải giao hàng trực tiếp hàng ngày đến các khu công nghiệp tại TP.HCM, Bình Dương, Đồng Nai, Long An, Tây Ninh, Bà Rịa - Vũng Tàu và liên kết chành xe uy tín giao hàng toàn quốc.",
  },
];

export const DEMO_EQUIPMENT_TABLE: DemoEquipmentRow[] = [
  {
    stt: 1,
    machineType: "Trung tâm Phay CNC 5 trục",
    brandOrigin: "Mazak Variaxis i-600 (Nhật Bản)",
    specs: "Hành trình 600×510×510mm • Tốc độ 12.000 rpm • ±0.005mm",
    quantity: "02 máy",
    status: "Đang vận hành",
  },
  {
    stt: 2,
    machineType: "Máy Phay đứng CNC 3–4 trục",
    brandOrigin: "Mori Seiki NV5000 & Fanuc Robodrill (Nhật)",
    specs: "Hành trình 1200×650×600mm • 24 dao tự động • ±0.008mm",
    quantity: "08 máy",
    status: "Đang vận hành",
  },
  {
    stt: 3,
    machineType: "Máy Tiện CNC độ chính xác cao",
    brandOrigin: "Okuma LB3000 & Takisawa (Nhật Bản)",
    specs: "Đường kính tiện Ø420mm • Chiều dài 1.000mm • ±0.005mm",
    quantity: "06 máy",
    status: "Đang vận hành",
  },
  {
    stt: 4,
    machineType: "Máy cắt Laser Fiber CNC 6kW",
    brandOrigin: "Bodor / Nguồn IPG Photonics (Đức)",
    specs: "Khổ cắt 1500×3000mm • Thép 25mm, Inox 16mm • ±0.03mm",
    quantity: "02 máy",
    status: "Đang vận hành",
  },
  {
    stt: 5,
    machineType: "Máy Chấn CNC thủy lực 8 trục",
    brandOrigin: "Amada HFE 160-3 (Nhật Bản)",
    specs: "Lực chấn 160 tấn • Chiều dài chấn 3.200mm • Góc ±0.3°",
    quantity: "03 máy",
    status: "Đang vận hành",
  },
  {
    stt: 6,
    machineType: "Máy Cắt dây EDM & Xung điện",
    brandOrigin: "Sodick AQ537L (Nhật Bản)",
    specs: "Độ nhám Ra 0.2µm • Dung sai biên dạng ±0.003mm",
    quantity: "03 máy",
    status: "Đang vận hành",
  },
  {
    stt: 7,
    machineType: "Tổ hợp Hàn TIG/MIG & Hàn Laser",
    brandOrigin: "Panasonic & Jasic Industrial",
    specs: "Hàn kết cấu thép, Inox thực phẩm, Nhôm tấm dày 0.8–20mm",
    quantity: "10 bộ",
    status: "Đang vận hành",
  },
  {
    stt: 8,
    machineType: "Hệ thống đo kiểm 3D CMM & QC",
    brandOrigin: "Mitutoyo Crysta-Apex S (Nhật Bản)",
    specs: "Phạm vi đo 700×1000×600mm • Độ phân giải 0.0005mm",
    quantity: "02 hệ thống",
    status: "Hiệu chuẩn Q4/2026",
  },
];

export const DEMO_ORG_CHART = {
  director: {
    title: "BAN TỔNG GIÁM ĐỐC",
    subtitle: "Điều hành chiến lược & Đảm bảo chất lượng ISO 9001",
  },
  departments: [
    {
      name: "Khối Kinh Doanh & Dự Án",
      lead: "Phòng Báo giá & CSKH B2B",
      teams: ["Tiếp nhận bản vẽ & Báo giá 2h", "Quản lý tiến độ đơn hàng FDI"],
    },
    {
      name: "Khối Kỹ Thuật & CAD/CAM",
      lead: "Phòng Nghiên cứu & DFM",
      teams: ["Thiết kế Jig / Khuôn mẫu 3D", "Lập trình gia công CNC 3-5 trục"],
    },
    {
      name: "Khối Sản Xuất Nhà Máy",
      lead: "Giám đốc Phân xưởng 4.800m²",
      teams: ["Tổ Phay & Tiện CNC", "Tổ Laser Fiber & Chấn Hàn"],
    },
    {
      name: "Khối QC / QA & Vật Tư",
      lead: "Kiểm soát chất lượng độc lập",
      teams: ["Đo kiểm CMM 100% xuất xưởng", "Kho phôi CO/CQ & Logistics"],
    },
  ],
};

export const DEMO_NEWS: DemoNewsArticle[] = [
  {
    id: "news-1",
    slug: "nang-cap-he-thong-cat-laser-fiber-6kw-tai-nha-may-vinh-loc",
    title: "Đưa vào vận hành hệ thống cắt Laser Fiber 6kW thế hệ mới tại KCN Vĩnh Lộc",
    category: "Năng lực sản xuất",
    date: "18/11/2026",
    readTime: "4 phút đọc",
    image: "/demo/news/news-1.svg",
    excerpt:
      "Nhằm rút ngắn thời gian giao hàng đơn hàng kim loại tấm xuống còn 24 giờ, Cơ Khí Bến Thành chính thức bổ sung dây chuyền Laser Fiber 6kW khổ 1500×3000mm.",
    content: [
      "Trong quý IV/2026, Công ty Cổ phần Cơ khí Chính xác Bến Thành đã hoàn tất lắp đặt và hiệu chuẩn dây chuyền máy cắt Laser Fiber công suất 6kW sử dụng nguồn phát IPG và bàn chuyển đổi phôi tự động hai tầng.",
      "Với công suất nâng cấp gấp đôi so với thế hệ trước, tốc độ cắt thép tấm SS400 từ 6mm đến 16mm tăng thêm 45%, đồng thời mở rộng khả năng cắt Inox SUS304 sạch cạnh không ba via lên đến độ dày 16mm bằng khí Nitơ áp suất cao.",
      "Sự đầu tư này giúp khách hàng doanh nghiệp sản xuất vỏ tủ điện, khung máy tự động hóa và nhà thầu kết cấu thép tiết kiệm trung bình 15% – 18% chi phí phôi nhờ thuật toán sắp xếp Nesting tự động, đảm bảo tiến độ giao nhanh trong 24–48 giờ.",
    ],
    relatedServiceSlug: "laser-fiber",
  },
  {
    id: "news-2",
    slug: "tieu-chuan-dung-sai-hinh-hoc-gdt-trong-gia-cong-do-ga-cmm",
    title: "Ứng dụng chuẩn dung sai hình học GD&T và đo kiểm CMM trong chế tạo đồ gá công nghiệp",
    category: "Kỹ thuật CNC",
    date: "04/11/2026",
    readTime: "5 phút đọc",
    image: "/demo/news/news-2.svg",
    excerpt:
      "Cách kiểm soát độ song song, độ vuông góc và độ đồng tâm ±0.005mm cho đồ gá kiểm tra linh kiện ngành ô tô – điện tử.",
    content: [
      "Trong sản xuất linh kiện phụ trợ ô tô và điện tử, đồ gá kiểm tra (Inspection Jig) đóng vai trò là thước đo chuẩn cho toàn bộ dây chuyền lắp ráp. Chỉ một sai lệch nhỏ về độ phẳng hoặc vị trí chốt định vị có thể gây sai số hàng loạt.",
      "Tại phân xưởng CNC Bến Thành, toàn bộ đế gá nhôm A6061-T6 và chốt định vị SKD11 đều được phân tích theo hệ thống dung sai hình học (GD&T) ngay từ giai đoạn lập trình CAM.",
      "Sau gia công tinh và xử lý Anodize cứng bề mặt, mỗi bộ đồ gá đều trải qua quy trình đo điểm chuẩn tọa độ trên máy CMM 3D Mitutoyo trong phòng kiểm chuẩn ổn định nhiệt độ 20°C ± 1°C trước khi bàn giao kèm báo cáo nghiệm thu chi tiết.",
    ],
    relatedServiceSlug: "cnc",
  },
  {
    id: "news-3",
    slug: "hoan-thanh-ban-giao-he-thong-bang-tai-va-tu-dieu-khien-inox-fdi",
    title: "Hoàn thành bàn giao lô 120m băng tải Inox 304 và khung vỏ máy cho nhà máy thực phẩm",
    category: "Dự án tiêu biểu",
    date: "22/10/2026",
    readTime: "3 phút đọc",
    image: "/demo/news/news-3.svg",
    excerpt:
      "Dự án thiết kế, gia công chấn hàn TIG đồng bộ đạt chuẩn vệ sinh an toàn thực phẩm được nghiệm thu vượt tiến độ 5 ngày.",
    content: [
      "Dự án bao gồm 120 mét hệ thống băng tải con lăn Inox 304, 18 vỏ tủ điều khiển đạt chuẩn chống nước IP65 và hệ thống máng hứng liệu liền khối phục vụ mở rộng dây chuyền đóng gói tại Bình Dương.",
      "Toàn bộ phôi Inox tấm được cắt Laser bằng khí Nitơ để tránh cháy đen cạnh, chấn CNC chính xác và hàn TIG bảo vệ khí Argon hai mặt giúp mối hàn ngấu đều, không rỗ khí và dễ vệ sinh hóa chất.",
      "Đội ngũ kỹ thuật lắp đặt trực tiếp tại hiện trường và hoàn tất chạy thử tải liên tục 48 giờ, được chủ đầu tư đánh giá cao về độ thẩm mỹ và độ ổn định cơ khí.",
    ],
    relatedServiceSlug: "chan-dap-han",
  },
];

export const DEMO_PARTNERS: DemoPartner[] = [
  {
    id: "pt-1",
    name: "SÀI GÒN LOGISTICS",
    sector: "Kho vận & Băng tải",
    code: "SGL",
    accent: "#003388",
  },
  {
    id: "pt-2",
    name: "MINH ĐỨC AUTOMATION",
    sector: "Tự động hóa FDI",
    code: "MDA",
    accent: "#0b668f",
  },
  {
    id: "pt-3",
    name: "TÂN TẠO STEEL",
    sector: "Kết cấu & Công nghiệp",
    code: "TTS",
    accent: "#ed3833",
  },
  {
    id: "pt-4",
    name: "AN PHÚ PACKAGING",
    sector: "Dây chuyền Đóng gói",
    code: "APP",
    accent: "#003388",
  },
  {
    id: "pt-5",
    name: "ĐẠI PHÁT PRECISION",
    sector: "Phụ tùng Cơ khí",
    code: "DPP",
    accent: "#1e40af",
  },
  {
    id: "pt-6",
    name: "BÌNH DƯƠNG ENERGY",
    sector: "Tủ điện & Năng lượng",
    code: "BDE",
    accent: "#0f766e",
  },
];
