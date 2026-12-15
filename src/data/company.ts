/**
 * Verified company information extracted from the client's company profile
 * (宝田公司简介2026.pdf). Anything not present in the PDF is marked as pending
 * confirmation and rendered as such — never invented.
 */

export const company = {
  brand: "BaoTian",
  brandZh: "宝田石业",
  brandRomanised: "Guang Dong Bao Tian",
  legalNameZh: "广东宝田建设工程有限公司",
  legalNameEn: "Guangdong Baotian Construction Engineering Co., Ltd.",
  legalNameNote: "English rendering of the registered Chinese company name — pending client confirmation.",
  established: 2014,
  location: {
    city: "Yunfu City",
    district: "Yun'an District",
    province: "Guangdong Province",
    country: "China",
    full: "Yun'an District, Yunfu City, Guangdong Province, China",
    note: "Factory location as stated in the company profile. Street address to be confirmed by the client.",
  },
  tagline: "Imported & Domestic Granite and Marble · Indoor & Outdoor Stone Supply Chain",
  position: "Professional Natural Stone Supplier & Manufacturer",
  intro:
    "Guangdong Baotian Construction Engineering Co., Ltd. was established in 2014, with its processing factory located in Yun'an District, Yunfu City, Guangdong Province. For more than ten years the company has worked in stone processing, sales and decoration, centred on high-quality imported and domestic stone products and backed by full-chain service support.",
  intro2:
    "BaoTian is dedicated to supplying global customers with high-quality stone products and professional service. Its core range focuses on granite and marble alongside luxury stone and sintered slabs, selected from quality origins around the world. The materials suit a wide variety of interior and exterior settings: indoors for flooring, wall decoration, kitchens, reception counters, feature walls, washbasins and bathrooms; outdoors for paving and dry-hung exterior facade work.",
  intro3:
    "With a mature processing line, BaoTian undertakes custom processing orders and provides dependable, high-quality stone solutions for all kinds of decoration and construction projects.",
  originalZh:
    "广东宝田建设工程有限公司成立于2014年，加工厂地址位于广东省云浮市云安区，公司深耕石材加工与销售装修领域十余载，以高品质进出口石材产品为核心，提供全链条服务支持。致力于为全球客户提供高品质石材产品与专业服务，核心产品聚焦花岗岩、大理石两大主流品类及奢石、岩板，精选全球优质产地石材，产品广泛适配室内外多元装修场景：室内可满足地面铺装、墙身装饰、厨房、导台、背景墙、洗手台、卫生间浴室等定制需求，室外能适配地面铺设及外环境干挂工程的美观与实用诉求。公司拥有成熟的加工生产线，可承接定制化加工需求，为各类装修项目提供省心、优质的石材解决方案。",
} as const;

/**
 * Contact details. Only the service hotline and the district-level factory
 * location are verified from the PDF. Leave email / whatsapp as null until the
 * client supplies verified details — the UI hides or marks them as pending.
 */
export const contact = {
  phoneDisplay: "+86 185 0766 1416",
  phoneRaw: "185 0766 1416",
  phoneHref: "tel:+8618507661416",
  phoneLabel: "Service hotline",
  phoneNote: "Listed in the company profile as 服务热线 185 0766 1416.",
  email: null as string | null,
  emailDisplay: "To be confirmed",
  whatsapp: null as string | null,
  whatsappDisplay: "To be confirmed",
  wechat: null as string | null,
  hours: null as string | null,
  address: company.location,
} as const;

export const stats = [
  { value: "2014", label: "Established", note: "Guangdong, China" },
  { value: "10+", label: "Years in stone", note: "Processing, sales & decoration" },
  { value: "4", label: "Material families", note: "Granite, marble, luxury stone, craft" },
  { value: "100", label: "Selected materials", note: "Shown in our online library" },
] as const;

export const advantages = [
  {
    no: "01",
    title: "A decade of stone expertise",
    body: "Established in 2014 and active for more than ten years in stone processing, sales and decoration — experience that shows in how materials are selected and finished.",
  },
  {
    no: "02",
    title: "Imported & domestic supply",
    body: "A dual supply chain of imported and domestically sourced granite and marble, with materials selected from quality origins around the world.",
  },
  {
    no: "03",
    title: "A broad material library",
    body: "Granite, marble, luxury stone, landscape-pattern stone, sintered slabs, mosaics, waterjet medallions and quartz — coordinated from one partner.",
  },
  {
    no: "04",
    title: "Full-chain service support",
    body: "From material choice and custom processing to project supply for interiors and exteriors, BaoTian supports the whole stone package.",
  },
  {
    no: "05",
    title: "Custom processing capability",
    body: "A mature processing line able to take on customised orders — from cut-to-order stonework to waterjet inlay and finished carved pieces.",
  },
  {
    no: "06",
    title: "Interior & exterior applications",
    body: "Materials for hotel and villa interiors, high-rise curtain walls, dry-hung facades, paving, staircases and landscape stonework.",
  },
] as const;

export type ApplicationArea = {
  slug: string;
  title: string;
  zh?: string;
  description: string;
  image: string;
  imageKind: "company-profile" | "stock";
};

export const applicationAreas: ApplicationArea[] = [
  {
    slug: "residential-buildings",
    title: "Residential Buildings",
    description: "Villas, apartments and private residences — flooring, wall panels, staircases, bathrooms and bespoke stone joinery.",
    image: "/assets/images/stock/villa-modern-dusk.jpg",
    imageKind: "stock",
  },
  {
    slug: "commercial-buildings",
    title: "Commercial Buildings",
    description: "Lobbies, reception halls, lift interiors and high-rise curtain walls in granite, marble and sintered slab.",
    image: "/assets/images/projects/case-hotel-facade.jpg",
    imageKind: "company-profile",
  },
  {
    slug: "hotels-hospitality",
    title: "Hotels & Hospitality",
    description: "Hotel facades, lobbies, dining rooms, suites and spas — stone schemes that balance durability with a sense of arrival.",
    image: "/assets/images/stock/hotel-resort-exterior.jpg",
    imageKind: "stock",
  },
  {
    slug: "interior-decoration",
    title: "Interior Decoration",
    description: "Feature walls, reception counters, dining tables, kitchens, washbasins and bathrooms in marble and luxury stone.",
    image: "/assets/images/projects/case-feature-wall-bookmatch.jpg",
    imageKind: "company-profile",
  },
  {
    slug: "exterior-facades",
    title: "Exterior Facades",
    description: "Dry-hung granite facades, high-rise curtain walls and entrance structures engineered for the outdoors.",
    image: "/assets/images/projects/case-porch-columns.jpg",
    imageKind: "company-profile",
  },
  {
    slug: "landscape-architecture",
    title: "Landscape Architecture",
    description: "Paving, garden walkways, pool surrounds, steps and landscape features in hard-wearing natural granite.",
    image: "/assets/images/projects/case-resort-pool.jpg",
    imageKind: "company-profile",
  },
];

export const factoryImages = [
  {
    src: "/assets/images/factory/factory-building.jpg",
    alt: "BaoTian factory building in Yun'an District, Yunfu City, Guangdong",
    title: "BaoTian company building",
    caption: "Company building, Yun'an District, Yunfu — from BaoTian's company profile.",
    width: 1200,
    height: 1500,
  },
  {
    src: "/assets/images/factory/factory-waterjet-medallions.jpg",
    alt: "Waterjet-cut stone medallions laid out on the workshop floor",
    title: "Waterjet medallion production",
    caption: "Waterjet-cut stone medallions on the production floor — from BaoTian's company profile.",
    width: 1400,
    height: 790,
  },
  {
    src: "/assets/images/factory/factory-workshop.jpg",
    alt: "BaoTian stone workshop interior with rows of stone panels laid out for processing",
    title: "Processing workshop",
    caption: "Workshop interior with stone panels laid out for processing — from BaoTian's company profile.",
    width: 1400,
    height: 1050,
  },
] as const;

/** Missing information tracked in docs/MISSING-INFORMATION.md. */
export const pendingInfo = [
  "Verified email address for inquiries",
  "Verified WhatsApp / WeChat number (hotline currently listed as a service hotline)",
  "Full street address of the factory and office",
  "Specific machine list, equipment models and production capacity figures",
  "Certifications, test reports and quality-management documentation",
  "Named completed projects with locations, years and scope",
  "Confirmation of the English legal company name",
  "Standard product dimensions, thickness options and surface finishes",
  "Official domain name and social media profiles",
] as const;
