import { categories, products } from "./products";

export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Projects", href: "/projects" },
  { label: "News", href: "/news" },
  { label: "Contact Us", href: "/contact" },
];

export const productMenu = categories.map((c) => ({
  slug: c.slug,
  name: c.name,
  zh: c.zh,
  tagline: c.tagline,
  image: c.image,
  href: `/products?category=${c.slug}`,
  count: products.filter((p) => p.category === c.slug).length,
  subcategories: c.subcategories ?? [],
}));

export const footerProductLinks = [
  { label: "Granite", href: "/products?category=granite" },
  { label: "Marble — Black & White", href: "/products?category=marble&sub=black-white" },
  { label: "Marble — Beige & Grey", href: "/products?category=marble&sub=beige-grey" },
  { label: "Luxury Stone & Sintered Slab", href: "/products?category=luxury" },
  { label: "Waterjet Medallions", href: "/products?category=craft&sub=waterjet" },
  { label: "Mosaic & Quartz", href: "/products?category=craft&sub=mosaic" },
];

export const footerQuickLinks = [
  { label: "About BaoTian", href: "/about" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Applications & Cases", href: "/projects" },
  { label: "News & Insights", href: "/news" },
  { label: "Contact Us", href: "/contact" },
  { label: "Get A Quote", href: "/contact?intent=quote#inquiry" },
];
