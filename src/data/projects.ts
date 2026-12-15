/**
 * Reference applications extracted from the "Selected Cases" (部分案例展示)
 * pages of BaoTian's company profile. The PDF does not name the projects or
 * locations, so each entry is presented honestly as an application reference
 * with a descriptive title — never as a named completed contract.
 */

export type ProjectCategory =
  | "dining-living"
  | "kitchen-bath"
  | "lobby-wall"
  | "stairs-floors"
  | "facade"
  | "paving-landscape";

export type CaseStudy = {
  slug: string;
  title: string;
  category: ProjectCategory;
  stoneType: string;
  description: string;
  details: { label: string; value: string }[];
  image: string;
  alt: string;
  secondaryImage?: string;
  secondaryAlt?: string;
  featured?: boolean;
};

export const projectCategories: { slug: ProjectCategory | "all"; name: string }[] = [
  { slug: "all", name: "All Applications" },
  { slug: "dining-living", name: "Dining & Living" },
  { slug: "kitchen-bath", name: "Kitchen & Bath" },
  { slug: "lobby-wall", name: "Lobby, Wall & Floor" },
  { slug: "stairs-floors", name: "Stairs & Decorative Floors" },
  { slug: "facade", name: "Facades & Entrances" },
  { slug: "paving-landscape", name: "Paving & Landscape" },
];

const P = "/assets/images/projects/";

export const caseStudies: CaseStudy[] = [
  {
    slug: "round-dining-table-black-marble",
    title: "Round Dining Table in Black Marble",
    category: "dining-living",
    stoneType: "Bulgari Black marble",
    description:
      "A round dining table top in dramatic black marble with white veining, paired with a dark pedestal base. The stone is labelled 宝格丽黑 (Bulgari Black) in BaoTian's company profile.",
    details: [
      { label: "Application", value: "Dining table top" },
      { label: "Material shown", value: "Bulgari Black marble (宝格丽黑)" },
      { label: "Setting", value: "Residential / hospitality dining" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-dining-black-marble.jpg",
    alt: "Round dining table in black marble with white veining",
    featured: true,
  },
  {
    slug: "marble-vanity-brass-fittings",
    title: "Marble Vanity with Brass Fittings",
    category: "kitchen-bath",
    stoneType: "White veined marble",
    description:
      "A wash basin and vanity surround in white marble with bold grey veining, finished with brass tapware and a mirrored wall panel.",
    details: [
      { label: "Application", value: "Washbasin surround & vanity" },
      { label: "Material shown", value: "White veined marble" },
      { label: "Setting", value: "Bathroom / powder room" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-bath-marble-gold.jpg",
    alt: "White marble vanity with brass tapware and grey veining",
  },
  {
    slug: "soft-white-marble-bathroom",
    title: "Soft White Marble Bathroom",
    category: "kitchen-bath",
    stoneType: "White marble",
    description:
      "A calm bathroom scheme in white marble with lighter veining — a freestanding bath, stone-clad walls and a floating vanity.",
    details: [
      { label: "Application", value: "Bathroom walls & vanity" },
      { label: "Material shown", value: "White marble" },
      { label: "Setting", value: "Residential / hotel bathroom" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-bathroom-marble.jpg",
    alt: "Bright bathroom with freestanding bath and white marble surfaces",
  },
  {
    slug: "kitchen-black-marble-island",
    title: "Kitchen with Black Marble Island",
    category: "kitchen-bath",
    stoneType: "Black veined marble",
    description:
      "A monolithic kitchen island in black marble with strong white veining, set against dark cabinetry and a compact stone worktop.",
    details: [
      { label: "Application", value: "Kitchen island & worktop" },
      { label: "Material shown", value: "Black veined marble" },
      { label: "Setting", value: "Residential kitchen" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-kitchen-black-marble.jpg",
    alt: "Kitchen island in black marble with white veining",
  },
  {
    slug: "open-kitchen-marble-island",
    title: "Open Kitchen with Marble Island & Wall Cladding",
    category: "kitchen-bath",
    stoneType: "Veined marble",
    description:
      "A statement island and full-height wall cladding in richly veined marble connect the kitchen with the living area.",
    details: [
      { label: "Application", value: "Island, splashback & wall cladding" },
      { label: "Material shown", value: "Veined marble" },
      { label: "Setting", value: "Open-plan kitchen / dining" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-kitchen-marble-island.jpg",
    alt: "Open kitchen with a marble island and matching wall cladding",
  },
  {
    slug: "entrance-floor-stone-medallion",
    title: "Entrance Floor with Stone Medallion",
    category: "stairs-floors",
    stoneType: "Waterjet medallion & marble",
    description:
      "A circular waterjet-cut medallion set into a polished stone floor, framed by a decorative border and paired with a stone-inlaid console.",
    details: [
      { label: "Application", value: "Decorative entrance flooring" },
      { label: "Material shown", value: "Waterjet-cut medallion in multi-tone marble" },
      { label: "Setting", value: "Villa / hotel entrance hall" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-medallion-floor.jpg",
    alt: "Circular waterjet stone medallion inlaid into an entrance floor",
    featured: true,
  },
  {
    slug: "hotel-lobby-geometric-stone-floor",
    title: "Hotel Lobby with Geometric Stone Floor",
    category: "lobby-wall",
    stoneType: "Black & white marble",
    description:
      "Large-format black-and-white geometric marble flooring anchors a double-height lobby, with a faceted ceiling and central console.",
    details: [
      { label: "Application", value: "Lobby feature flooring" },
      { label: "Material shown", value: "Black & white marble" },
      { label: "Setting", value: "Hotel lobby" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-lobby-geometric-floor.jpg",
    alt: "Hotel lobby with geometric black and white marble floor",
    featured: true,
  },
  {
    slug: "dark-marble-lift-lobby",
    title: "Lift Lobby in Dark Veined Marble",
    category: "lobby-wall",
    stoneType: "Black marble",
    description:
      "Dark polished marble with white veining wraps the walls and floor of a lift lobby, creating a dramatic, reflective corridor.",
    details: [
      { label: "Application", value: "Lift lobby walls & flooring" },
      { label: "Material shown", value: "Dark veined marble" },
      { label: "Setting", value: "Hotel / commercial building" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-lobby-dark-marble.jpg",
    alt: "Lift lobby lined with dark marble walls and polished dark flooring",
  },
  {
    slug: "green-luxury-stone-reception-wall",
    title: "Reception Feature Wall in Green Luxury Stone",
    category: "lobby-wall",
    stoneType: "Green luxury stone",
    description:
      "A reception wall in vivid green luxury stone with a sculpted frame and a floating timber desk — a strong, natural focal point.",
    details: [
      { label: "Application", value: "Reception feature wall" },
      { label: "Material shown", value: "Green luxury stone" },
      { label: "Setting", value: "Reception / lobby" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-reception-green-stone.jpg",
    alt: "Reception desk framed by a green luxury stone feature wall",
  },
  {
    slug: "book-matched-marble-feature-wall",
    title: "Book-Matched Marble Feature Wall",
    category: "lobby-wall",
    stoneType: "Veined marble",
    description:
      "A book-matched marble panel sits within a classic arched niche beneath a sculptural chandelier, flanked by soft wall panelling.",
    details: [
      { label: "Application", value: "Feature wall / niche cladding" },
      { label: "Material shown", value: "Veined marble, book-matched" },
      { label: "Setting", value: "Villa / hotel lounge" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-feature-wall-bookmatch.jpg",
    alt: "Book-matched veined marble feature wall in an arched niche",
    featured: true,
  },
  {
    slug: "stone-wall-wood-metal-trim",
    title: "Stone Panel Wall with Wood & Metal Trim",
    category: "lobby-wall",
    stoneType: "Light grey stone",
    description:
      "Large stone panels combine with timber slats and slim metal inlays to create a textured feature wall for a contemporary interior.",
    details: [
      { label: "Application", value: "Feature wall cladding" },
      { label: "Material shown", value: "Light grey stone with wood & metal trim" },
      { label: "Setting", value: "Lobby / lounge" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-stone-wall-detail.jpg",
    alt: "Light grey stone wall panels with timber and metal trim",
  },
  {
    slug: "classic-living-room-marble-floor",
    title: "Classic Living Room with Patterned Marble Floor",
    category: "dining-living",
    stoneType: "Patterned marble",
    description:
      "A formal living room grounded by a patterned marble floor, with marble fireplace surround and classic wall mouldings.",
    details: [
      { label: "Application", value: "Living room flooring & fireplace" },
      { label: "Material shown", value: "Patterned marble" },
      { label: "Setting", value: "Residential / villa living room" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-living-room-classic.jpg",
    alt: "Classic living room with patterned marble flooring and marble fireplace",
  },
  {
    slug: "modern-living-room-white-stone",
    title: "Modern Living Room in White Stone",
    category: "dining-living",
    stoneType: "White marble & stone",
    description:
      "A light-filled open living space with expansive white marble flooring, stone wall panels and a built-in stone media wall.",
    details: [
      { label: "Application", value: "Living room flooring & wall cladding" },
      { label: "Material shown", value: "White marble and stone panels" },
      { label: "Setting", value: "Residential living room" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-living-room-modern.jpg",
    alt: "Modern open-plan living room with white marble floor and stone wall panels",
  },
  {
    slug: "blue-gold-luxury-stone-panel",
    title: "Blue & Gold Stone Feature Panel",
    category: "lobby-wall",
    stoneType: "Luxury stone",
    description:
      "A full-height luxury stone panel in deep blue with gold-toned mineral patterning, framed as a vertical feature beside a stone staircase.",
    details: [
      { label: "Application", value: "Vertical feature panel" },
      { label: "Material shown", value: "Blue luxury stone" },
      { label: "Setting", value: "Villa / hotel interior" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-blue-gold-slab.jpg",
    alt: "Tall blue luxury stone feature panel with gold-toned patterning",
  },
  {
    slug: "turquoise-luxury-stone-feature",
    title: "Turquoise Luxury Stone Feature Panel",
    category: "lobby-wall",
    stoneType: "Luxury stone",
    description:
      "A saturated turquoise-and-rust luxury stone slab used as a vertical feature panel, bringing colour and natural texture to the interior.",
    details: [
      { label: "Application", value: "Vertical feature panel" },
      { label: "Material shown", value: "Turquoise luxury stone" },
      { label: "Setting", value: "Villa / hotel interior" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-luxury-green-slab.jpg",
    alt: "Turquoise luxury stone slab feature panel",
  },
  {
    slug: "spiral-staircase-stone-cladding",
    title: "Spiral Staircase with Stone Cladding",
    category: "stairs-floors",
    stoneType: "Framed stone panels",
    description:
      "A sculptural spiral staircase shows the geometry achievable when stone is cut and fitted around curved architectural forms.",
    details: [
      { label: "Application", value: "Staircase cladding" },
      { label: "Material shown", value: "Framed stone panels" },
      { label: "Setting", value: "Villa / hotel interior" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-spiral-staircase.jpg",
    alt: "Spiral staircase clad in stone panels",
  },
  {
    slug: "checkerboard-floor-stone-stair",
    title: "Checkerboard Floor & Stone Staircase",
    category: "stairs-floors",
    stoneType: "Black & white marble",
    description:
      "A black-and-white checkerboard stone floor leads to a stone-clad staircase in a light-filled gallery hall.",
    details: [
      { label: "Application", value: "Hall flooring & staircase" },
      { label: "Material shown", value: "Black & white marble" },
      { label: "Setting", value: "Villa / hotel hall" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-checker-floor-stair.jpg",
    alt: "Checkerboard black and white stone floor with a stone staircase",
  },
  {
    slug: "dark-stone-staircase-curved-balustrade",
    title: "Dark Stone Staircase with Curved Balustrade",
    category: "stairs-floors",
    stoneType: "Dark stone",
    description:
      "Solid dark stone treads sweep upward beside a smooth white curved balustrade — a restrained, sculptural staircase composition.",
    details: [
      { label: "Application", value: "Interior staircase" },
      { label: "Material shown", value: "Dark stone treads" },
      { label: "Setting", value: "Villa interior" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-dark-staircase.jpg",
    alt: "Dark stone staircase beside a curved white balustrade",
  },
  {
    slug: "hotel-gallery-stone-paving",
    title: "Hotel Gallery with Stone Paving",
    category: "lobby-wall",
    stoneType: "Stone paving",
    description:
      "A generous gallery corridor finished in warm-toned stone paving with a mixed grain, paired with timber wall displays and a coffered ceiling.",
    details: [
      { label: "Application", value: "Gallery / corridor flooring" },
      { label: "Material shown", value: "Warm-toned stone paving" },
      { label: "Setting", value: "Hotel / cultural interior" },
      { label: "Reference", value: "BaoTian company profile — interior cases" },
    ],
    image: P + "case-hotel-corridor-floor.jpg",
    alt: "Hotel gallery with warm stone paving across the floor",
  },
  {
    slug: "hotel-facade-warm-tone-stone",
    title: "Hotel Facade in Warm-Tone Stone",
    category: "facade",
    stoneType: "Granite / exterior stone cladding",
    description:
      "A multi-storey hotel facade combines warm-tone stone cladding with glazed shopfronts and balcony detailing, built for exterior exposure.",
    details: [
      { label: "Application", value: "Exterior facade cladding" },
      { label: "Material shown", value: "Warm-tone exterior stone" },
      { label: "Setting", value: "Hotel / commercial building" },
      { label: "Reference", value: "BaoTian company profile — exterior cases" },
    ],
    image: P + "case-hotel-facade.jpg",
    alt: "Hotel building facade clad in warm-tone natural stone",
    featured: true,
  },
  {
    slug: "porch-carved-stone-columns",
    title: "Porch with Carved Stone Columns",
    category: "facade",
    stoneType: "Stone columns & paving",
    description:
      "A covered terrace with classical carved stone columns, stone balustrade detailing and stone paving overlooking the landscape.",
    details: [
      { label: "Application", value: "Columns, balustrade & terrace paving" },
      { label: "Material shown", value: "Light-coloured natural stone" },
      { label: "Setting", value: "Villa / resort exterior" },
      { label: "Reference", value: "BaoTian company profile — exterior cases" },
    ],
    image: P + "case-porch-columns.jpg",
    alt: "Covered terrace with carved stone columns and balustrade",
  },
  {
    slug: "exterior-granite-staircase-balustrade",
    title: "Exterior Granite Staircase & Balustrade",
    category: "facade",
    stoneType: "Granite",
    description:
      "Exterior steps and a turned stone balustrade in pale granite, demonstrating the weather-facing detailing BaoTian supplies for villas.",
    details: [
      { label: "Application", value: "Exterior steps & balustrade" },
      { label: "Material shown", value: "Pale granite" },
      { label: "Setting", value: "Villa / residential exterior" },
      { label: "Reference", value: "BaoTian company profile — exterior cases" },
    ],
    image: P + "case-granite-staircase.jpg",
    alt: "Exterior granite staircase with turned stone balustrade",
  },
  {
    slug: "granite-dry-hang-facade-detail",
    title: "Granite Dry-Hang Facade Detail",
    category: "facade",
    stoneType: "Flamed / textured granite",
    description:
      "A close view of a granite-clad pier with a textured finish — typical of the dry-hung exterior facade work BaoTian's profile highlights.",
    details: [
      { label: "Application", value: "Dry-hung exterior facade cladding" },
      { label: "Material shown", value: "Textured light-grey granite" },
      { label: "Setting", value: "Exterior facade" },
      { label: "Reference", value: "BaoTian company profile — exterior cases" },
    ],
    image: P + "case-dry-hang-facade.jpg",
    alt: "Textured granite cladding on an exterior facade pier",
  },
  {
    slug: "villa-entrance-natural-stone",
    title: "Villa Entrance with Natural Stone",
    category: "facade",
    stoneType: "Natural stone",
    description:
      "A pitched-roof entrance portico finished in natural stone, with stone steps and planters integrated into the approach.",
    details: [
      { label: "Application", value: "Entrance structure & steps" },
      { label: "Material shown", value: "Natural stone cladding and paving" },
      { label: "Setting", value: "Villa entrance" },
      { label: "Reference", value: "BaoTian company profile — exterior cases" },
    ],
    image: P + "case-villa-entrance.jpg",
    alt: "Villa entrance portico finished in natural stone",
  },
  {
    slug: "paved-driveway-warm-stone",
    title: "Paved Driveway in Warm Stone",
    category: "paving-landscape",
    stoneType: "Warm-toned paving stone",
    description:
      "A sweeping driveway in warm-toned stone paving with a contrasting curved border band, showing exterior paving at vehicular scale.",
    details: [
      { label: "Application", value: "Driveway paving" },
      { label: "Material shown", value: "Warm-toned stone with contrasting border" },
      { label: "Setting", value: "Villa / resort exterior" },
      { label: "Reference", value: "BaoTian company profile — exterior cases" },
    ],
    image: P + "case-paved-driveway.jpg",
    alt: "Sweeping driveway paved in warm-toned stone with curved border",
  },
  {
    slug: "resort-pool-stone-terrace",
    title: "Resort Pool & Stone Terrace",
    category: "paving-landscape",
    stoneType: "Stone pool coping & paving",
    description:
      "A tropical pool terrace edged with natural stone coping and paving, surrounded by planting and stone garden walls.",
    details: [
      { label: "Application", value: "Pool surround, terrace & garden walls" },
      { label: "Material shown", value: "Natural stone paving & coping" },
      { label: "Setting", value: "Resort / villa landscape" },
      { label: "Reference", value: "BaoTian company profile — exterior cases" },
    ],
    image: P + "case-resort-pool.jpg",
    alt: "Tropical resort pool surrounded by stone terrace and planting",
    featured: true,
  },
  {
    slug: "garden-walkway-grey-stone",
    title: "Garden Walkway in Grey Stone",
    category: "paving-landscape",
    stoneType: "Grey granite paving",
    description:
      "A linear garden walkway in grey stone paving with stepped joints leading through lush planting to an outdoor lounge.",
    details: [
      { label: "Application", value: "Garden walkway paving" },
      { label: "Material shown", value: "Grey granite paving" },
      { label: "Setting", value: "Resort / villa garden" },
      { label: "Reference", value: "BaoTian company profile — exterior cases" },
    ],
    image: P + "case-garden-walkway.jpg",
    alt: "Garden walkway paved in grey stone through tropical planting",
  },
];

export const featuredCases = caseStudies.filter((c) => c.featured);

export function getCaseCategoryName(slug: ProjectCategory): string {
  return projectCategories.find((c) => c.slug === slug)?.name ?? "Application";
}
