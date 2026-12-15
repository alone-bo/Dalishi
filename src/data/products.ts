import rawProducts from "./products.json";

export type StoneCategorySlug = "granite" | "marble" | "luxury" | "craft";

export type Product = {
  slug: string;
  name: string;
  chineseName: string;
  category: StoneCategorySlug;
  categoryName: string;
  subcategory: string | null;
  color: string;
  colorFamily: string;
  texture: string;
  shortDescription: string;
  description: string[];
  applications: string[];
  featured: boolean;
  image: string;
  gallery: string[];
  source: string;
};

export type Subcategory = { slug: string; name: string; zh: string };

export type ProductCategory = {
  slug: StoneCategorySlug;
  name: string;
  zh: string;
  tagline: string;
  short: string;
  description: string;
  image: string;
  subcategories?: Subcategory[];
};

export const categories: ProductCategory[] = [
  {
    slug: "granite",
    name: "Granite",
    zh: "天然花岗岩石",
    tagline: "Architectural strength for interiors, facades and landscape",
    short: "Natural granite selected for flooring, wall cladding, facades, paving and landscape work.",
    description:
      "BaoTian supplies imported and domestic granite in a broad spectrum of blacks, greys, whites, reds, blues and browns. Selected for interior and exterior flooring, wall cladding, high-rise curtain walls, paving and landscape stonework, each material is chosen for consistent colour and figure before custom processing.",
    image: "/assets/images/categories/granite.jpg",
  },
  {
    slug: "marble",
    name: "Marble",
    zh: "大理石",
    tagline: "Quiet elegance for refined interior spaces",
    short: "Marble in black, white, beige and grey tones for interiors, feature walls and custom stonework.",
    description:
      "From dramatic black-and-white veining to warm beige and cool grey tones, BaoTian's marble selection covers flooring, wall decoration, reception counters, dining tables, washbasins, bathrooms and feature walls. The range is grouped into Black & White Stone and Beige & Grey Stone for easier specification.",
    image: "/assets/images/categories/marble.jpg",
    subcategories: [
      { slug: "black-white", name: "Black & White Stone", zh: "黑白色石" },
      { slug: "beige-grey", name: "Beige & Grey Stone", zh: "米黄灰石" },
    ],
  },
  {
    slug: "luxury",
    name: "Luxury Stone & Sintered Slab",
    zh: "奢石 · 山水画 · 岩板",
    tagline: "Statement materials for signature spaces",
    short: "Luxury stone, landscape-pattern stone and sintered slabs for statement interiors and hospitality projects.",
    description:
      "BaoTian's luxury range brings together dramatic exotic stones, painterly landscape-pattern materials and large-format sintered slabs. These are statement surfaces for hotel lobbies, villas, reception walls, dining tables and feature walls where the stone itself becomes the centrepiece.",
    image: "/assets/images/categories/luxury.jpg",
  },
  {
    slug: "craft",
    name: "Mosaic, Waterjet & Quartz",
    zh: "水刀拼花 · 马赛克 · 石英石",
    tagline: "Precision-crafted stone elements, finished to order",
    short: "Waterjet medallions, mosaic tiles, finished stone fireplaces and quartz surfaces.",
    description:
      "Beyond slabs and tiles, BaoTian's processing line delivers waterjet-cut medallions, mosaic assemblies, finished carved fireplaces and quartz surfaces. These made-to-order elements complement the granite and marble range for complete interior schemes.",
    image: "/assets/images/categories/craft.jpg",
    subcategories: [
      { slug: "waterjet", name: "Waterjet Medallion", zh: "水刀拼花" },
      { slug: "mosaic", name: "Mosaic", zh: "马赛克" },
      { slug: "finished", name: "Finished Stone Products", zh: "成品壁炉" },
      { slug: "quartz", name: "Quartz Stone", zh: "石英石" },
    ],
  },
];

export const products: Product[] = rawProducts as Product[];

export function getCategory(slug: string): ProductCategory | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getSubcategory(categorySlug: string, subSlug: string | null | undefined): Subcategory | undefined {
  if (!subSlug) return undefined;
  return getCategory(categorySlug)?.subcategories?.find((s) => s.slug === subSlug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: StoneCategorySlug): Product[] {
  return products.filter((p) => p.category === category);
}

export function getCategoryCount(category: StoneCategorySlug): number {
  return products.filter((p) => p.category === category).length;
}

/** Curated homepage selection — eight distinct looks across all four families. */
export function getFeaturedProducts(): Product[] {
  const slugs = [
    "angola-black-granite",
    "heijinhua-granite",
    "bulgari-black-marble",
    "fish-belly-white-marble",
    "california-beige-marble",
    "pandora-luxury-stone",
    "amazon-green-luxury-stone",
    "gold-vein-sintered-slab",
  ];
  return slugs.map((s) => getProductBySlug(s)).filter((p): p is Product => Boolean(p));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameSub = products.filter(
    (p) => p.slug !== product.slug && p.category === product.category && p.subcategory === product.subcategory,
  );
  const sameCat = products.filter(
    (p) => p.slug !== product.slug && p.category === product.category && p.subcategory !== product.subcategory,
  );
  const others = products.filter((p) => p.category !== product.category);
  return [...sameSub, ...sameCat, ...others].slice(0, limit);
}

export function productMetaLine(product: Product): string {
  return `${product.categoryName} · ${product.color}`;
}
