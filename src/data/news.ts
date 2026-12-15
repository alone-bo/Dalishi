export type NewsCategory = "Stone Knowledge" | "Applications" | "Custom Processing" | "Company & Supply Chain";

export type NewsBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string };

export type NewsArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  date: string; // ISO date
  readTime: string;
  cover: string;
  coverAlt: string;
  coverKind: "company-profile" | "stock" | "brand-board";
  author: string;
  content: NewsBlock[];
};

export const newsCategories: NewsCategory[] = [
  "Stone Knowledge",
  "Applications",
  "Custom Processing",
  "Company & Supply Chain",
];

export const news: NewsArticle[] = [
  {
    slug: "granite-or-marble-practical-guide",
    title: "Granite or Marble? A Practical Guide for International Buyers",
    excerpt:
      "Both are natural stone, yet they behave differently in use. A clear look at how granite and marble compare across applications, appearance and specification.",
    category: "Stone Knowledge",
    date: "2026-11-18",
    readTime: "5 min read",
    cover: "/assets/images/categories/marble.jpg",
    coverAlt: "Material board of marble slabs and swatches from BaoTian's range",
    coverKind: "brand-board",
    author: "BaoTian Stone Editorial",
    content: [
      {
        type: "p",
        text: "For international buyers, the first specification question is often the simplest: granite or marble? Both are quarried natural stone and both can look extraordinary, but they are formed differently, look different up close and tend to be used in different parts of a project.",
      },
      { type: "h2", text: "What sets granite apart" },
      {
        type: "p",
        text: "Granite is an igneous rock with a visibly crystalline, granular structure. That grain is what gives materials such as Angola Black, Sesame White or India Red their even, speckled appearance — and it is also why granite takes a crisp polish while remaining well suited to demanding environments.",
      },
      {
        type: "list",
        items: [
          "Typical uses: exterior facades and curtain walls, paving, landscape stonework, stair treads, wall cladding and hard-wearing flooring.",
          "Visual character: speckled, granular or waved patterns, usually more uniform across a slab than marble.",
          "Colour range in BaoTian's selection: blacks, greys, whites, reds, blues, browns and golden tones.",
        ],
      },
      { type: "h2", text: "What makes marble distinctive" },
      {
        type: "p",
        text: "Marble is a metamorphic stone whose veins and clouds are formed under pressure over geological time. That is why no two slabs of Calacatta-style white, Bulgari Black or Venice Brown look alike: the movement in the stone is the point.",
      },
      {
        type: "list",
        items: [
          "Typical uses: interior flooring, feature and background walls, reception counters, dining tables, washbasins, bathrooms and wall decoration.",
          "Visual character: veined, clouded or brecciated patterns with strong individual character.",
          "Colour range in BaoTian's selection: black-and-white marbles, beige and grey tones, plus luxury statement stones.",
        ],
      },
      { type: "h2", text: "A simple way to specify" },
      {
        type: "p",
        text: "Start with where the stone will live. For exterior facades, paving, landscape and high-traffic zones, granite is the natural starting point. For interiors where pattern and atmosphere lead the design — lobbies, living rooms, bathrooms, feature walls and tables — marble offers a depth that few materials can match.",
      },
      {
        type: "p",
        text: "Many projects use both: granite for the exterior envelope and paving, marble for the interiors. Sintered slabs and luxury stone can then be layered in as focal points. When you share your drawings and intended applications, BaoTian's team can help match materials to each area.",
      },
      {
        type: "quote",
        text: "Choose the stone for the way the space is used — then let the pattern do the talking.",
      },
      { type: "h2", text: "Next steps for buyers" },
      {
        type: "p",
        text: "Because natural stone varies from block to block, always confirm the specific material, dimensions, surface finish and technical data for your project before ordering. Send your requirements through our inquiry form and we will respond with suitable options from our imported and domestic range.",
      },
    ],
  },
  {
    slug: "inside-baotian-stone-supply-chain",
    title: "Inside BaoTian's Supply Chain: Imported & Domestic Stone, One Partner",
    excerpt:
      "Established in 2014 in Yunfu, Guangdong, BaoTian combines imported and domestic granite and marble with in-house processing and full-chain project support.",
    category: "Company & Supply Chain",
    date: "2026-12-02",
    readTime: "4 min read",
    cover: "/assets/images/categories/luxury.jpg",
    coverAlt: "Luxury stone slabs and swatches arranged on a dark material board",
    coverKind: "brand-board",
    author: "BaoTian Stone Editorial",
    content: [
      {
        type: "p",
        text: "Behind every finished facade, floor or feature wall is a chain of decisions: which material, from where, processed to what dimensions and finish, and delivered in what sequence. BaoTian's company profile describes a business built around exactly that chain — imported and domestic granite and marble, indoor and outdoor stone supply, backed by full-chain service support.",
      },
      { type: "h2", text: "Rooted in Yunfu, Guangdong" },
      {
        type: "p",
        text: "Guangdong Baotian Construction Engineering Co., Ltd. was established in 2014, with its processing factory in Yun'an District, Yunfu City, Guangdong Province. For more than ten years the company has worked across stone processing, sales and decoration.",
      },
      {
        type: "p",
        text: "That location matters. Yunfu is one of China's established stone-processing centres, and being based there gives BaoTian access to both imported blocks and domestically quarried material, alongside a local pool of fabrication skill.",
      },
      { type: "h2", text: "A deliberately broad material library" },
      {
        type: "p",
        text: "BaoTian's core range focuses on granite and marble, supported by luxury stone (奢石), landscape-pattern stone and sintered slabs (岩板). The selected materials shown in the company profile span five groups:",
      },
      {
        type: "list",
        items: [
          "Natural granite — 25 selected varieties, from Angola Black and Black Galaxy to India Red, Sesame White and Heijinhua.",
          "Black & white marble — including Bulgari Black, Bulgari Gold, Fish Belly White and Fish Belly Gold.",
          "Beige & grey stone — warm neutrals such as California Beige, Hermes Grey, Turkey Grey and Light Coffee Web.",
          "Luxury stone, landscape stone and sintered slabs — statement materials including Pandora, Amazon Green and large-format sintered slabs.",
          "Craft products — mosaics, waterjet medallions, finished fireplaces and quartz surfaces.",
        ],
      },
      { type: "h2", text: "Selected from quality origins worldwide" },
      {
        type: "p",
        text: "The company profile states that materials are selected from quality origins globally. For buyers, the practical benefit is choice: a project can pair an imported luxury stone for a lobby feature with a dependable domestic granite for paving, all specified through one supplier.",
      },
      { type: "h2", text: "From material to finished element" },
      {
        type: "p",
        text: "A mature processing line allows BaoTian to take on customised processing orders. In the profile's own imagery, that capability shows up in waterjet-cut medallions laid out on the workshop floor, mosaic patterns, and finished carved stone fireplace mantels.",
      },
      {
        type: "p",
        text: "For international buyers, the takeaway is straightforward: a single partner can cover material selection, custom processing and supply for both interior and exterior stonework. To discuss a project, contact our team with your material list or drawings.",
      },
    ],
  },
  {
    slug: "stone-applications-hotel-villa-interiors",
    title: "Stone Applications That Define Hotel & Villa Interiors",
    excerpt:
      "From book-matched feature walls to waterjet entrance medallions and complete bathroom schemes — where natural stone earns its place in hospitality and residential interiors.",
    category: "Applications",
    date: "2026-10-27",
    readTime: "6 min read",
    cover: "/assets/images/projects/case-feature-wall-bookmatch.jpg",
    coverAlt: "Book-matched marble feature wall in an arched niche with a chandelier",
    coverKind: "company-profile",
    author: "BaoTian Stone Editorial",
    content: [
      {
        type: "p",
        text: "In hotels and villas, stone does more than finish a surface. It sets the tone of arrival, frames the way guests move through a space and gives a project a material identity that paint or tile rarely matches. BaoTian's company profile describes a focus on hotel and villa stone for indoor and outdoor floors and walls — and its selected cases show what that looks like in practice.",
      },
      { type: "h2", text: "Arrival: floors and medallions" },
      {
        type: "p",
        text: "The entrance hall is where natural stone makes its first impression. A geometric black-and-white marble floor in a hotel lobby, or a circular waterjet-cut medallion set into a villa entrance floor, immediately signals craftsmanship and attention to detail.",
      },
      {
        type: "p",
        text: "For these floors, the stone must be chosen with the full layout in mind: veining direction, joint lines and how the pattern will read across a large area. Waterjet medallions are cut to order, so the design can be adapted to the entrance's exact dimensions.",
      },
      { type: "h2", text: "Feature walls and reception counters" },
      {
        type: "p",
        text: "Book-matched marble panels turn a wall into a piece of natural art. In the profile's interior cases, a veined marble panel sits within a classic arched niche, while other schemes use green luxury stone as a reception backdrop paired with a floating timber desk.",
      },
      {
        type: "list",
        items: [
          "Feature and background walls in veined marble or luxury stone",
          "Reception desks and counters built from coordinated stone",
          "Lift lobbies clad in dark, reflective marble for dramatic contrast",
          "Book-matched panels executed with careful slab selection",
        ],
      },
      { type: "h2", text: "Kitchens, bathrooms and daily life" },
      {
        type: "p",
        text: "Stone earns its keep in the rooms used every day. The company profile lists kitchens, reception counters, washbasins, bathrooms and flooring among the interior needs BaoTian supplies. In practice that means marble vanities with veined surfaces, stone bath surrounds, kitchen islands and splashbacks that pair visual impact with a practical, cleanable surface.",
      },
      { type: "h2", text: "Exterior and landscape continuity" },
      {
        type: "p",
        text: "The same design language can continue outside. Granite facades, dry-hung exterior cladding, entrance columns, staircases, driveway paving, pool terraces and garden walkways extend the material palette from the interior to the landscape — and granite is well suited to that transition.",
      },
      {
        type: "quote",
        text: "A coherent stone palette — from the entrance floor to the pool terrace — is one of the quiet signatures of a well-resolved project.",
      },
      { type: "h2", text: "Planning your stone package" },
      {
        type: "p",
        text: "Start with a room-by-room schedule of applications and materials, then confirm availability, dimensions and finishes with your supplier. BaoTian's team can review your drawings and propose granite, marble, luxury stone and crafted elements for each area.",
      },
    ],
  },
  {
    slug: "waterjet-medallions-mosaics-finished-stonework",
    title: "Waterjet Medallions, Mosaics & Finished Stonework: Adding Craft to a Project",
    excerpt:
      "When a project calls for something beyond slabs and tiles, waterjet cutting, mosaic assemblies and finished carved pieces bring precision and personality.",
    category: "Custom Processing",
    date: "2026-12-10",
    readTime: "5 min read",
    cover: "/assets/images/categories/craft.jpg",
    coverAlt: "Material board showing waterjet medallions, mosaic tiles and a finished stone fireplace",
    coverKind: "brand-board",
    author: "BaoTian Stone Editorial",
    content: [
      {
        type: "p",
        text: "Slabs and tiles do most of the work in a stone scheme, but the details are often what people remember: a medallion set into a lobby floor, a mosaic wall that shifts colour with the light, a carved fireplace that anchors a living room. BaoTian's processing range covers all three — and the company's profile lists them alongside granite, marble and luxury stone as part of its offer.",
      },
      { type: "h2", text: "Waterjet medallions and inlay" },
      {
        type: "p",
        text: "Waterjet cutting uses a high-pressure jet of water and abrasive to cut stone along complex profiles with a narrow kerf. In stonework, it is the technique behind decorative medallions and inlaid patterns that combine several coloured marbles or granites in a single design.",
      },
      {
        type: "list",
        items: [
          "Entrance and lobby floor medallions",
          "Decorative borders and hallway centrepieces",
          "Feature panels and inlaid wall compositions",
          "Custom motifs drawn to the project's dimensions",
        ],
      },
      {
        type: "p",
        text: "The profile shows rows of waterjet-cut medallions laid out on the workshop floor — evidence of the batch production capability behind this kind of decorative work.",
      },
      { type: "h2", text: "Mosaic tiles" },
      {
        type: "p",
        text: "Mosaics bring flexibility in colour and scale. The mosaic selection in BaoTian's profile includes pale neutrals, stone mixes, reds, blues, greens and metallic-effect patterns, suitable for feature walls, bathroom and pool surfaces, kitchen splashbacks and accent bands.",
      },
      { type: "h2", text: "Finished stone products: fireplaces and beyond" },
      {
        type: "p",
        text: "Some stone elements need to arrive finished rather than as raw material. The profile includes a finished carved fireplace mantel with classical mouldings — an example of the fabricated pieces BaoTian's workshop can produce. Similar custom fabrication can be discussed for project-specific stone features.",
      },
      { type: "h2", text: "Quartz surfaces" },
      {
        type: "p",
        text: "Completing the craft range, BaoTian's profile displays quartz surfaces in grey, white, warm beige, pearl and rose tones — practical choices for countertops, vanity tops and tabletops where a consistent, fine-grained surface is wanted.",
      },
      { type: "h2", text: "How to brief a custom stone element" },
      {
        type: "list",
        items: [
          "Share a dimensioned drawing, sketch or reference image of the element.",
          "Nominate the preferred materials or colour direction — we can suggest alternatives from our range.",
          "Confirm the installation location and the required surface finish.",
          "Agree quantities, packing and delivery milestones before production.",
        ],
      },
      {
        type: "p",
        text: "Because crafted elements are made to order, early involvement is valuable. Send your drawings through the inquiry form and BaoTian's team will confirm feasibility and detailing.",
      },
    ],
  },
  {
    slug: "understanding-luxury-stone-and-sintered-slab",
    title: "Luxury Stone & Sintered Slab: Choosing a Statement Surface",
    excerpt:
      "Pandora, landscape-pattern stone, Amazon Green and large-format sintered slabs — how to think about the materials that turn a wall into a centrepiece.",
    category: "Stone Knowledge",
    date: "2026-12-14",
    readTime: "4 min read",
    cover: "/assets/images/categories/luxury.jpg",
    coverAlt: "Luxury stone material board with Pandora, Amazon Green and gold-veined sintered slab",
    coverKind: "brand-board",
    author: "BaoTian Stone Editorial",
    content: [
      {
        type: "p",
        text: "Every project has a place where the material itself becomes the design. It might be a hotel reception wall, a dining table in a villa, or a tall panel beside a staircase. BaoTian's luxury range — grouped in the company profile as 奢石山水画岩板 (luxury stone, landscape-pattern stone and sintered slab) — exists for exactly those moments.",
      },
      { type: "h2", text: "Luxury stone: nature as art" },
      {
        type: "p",
        text: "Luxury stones are selected for extraordinary colour and patterning. In BaoTian's profile the range includes Pandora, a blue-grey stone with vivid golden-yellow bursts; Amazon Green, an emerald and turquoise stone with deep mottling; landscape-pattern stone that resembles a traditional ink-wash painting; and a wide selection of greens, blues, reds and pinks — from Bolivia Blue to Prada Green and Violet Red.",
      },
      {
        type: "list",
        items: [
          "Feature walls and book-matched panels",
          "Reception and bar fronts",
          "Dining and coffee table tops",
          "Statement panels beside staircases and entrances",
        ],
      },
      {
        type: "p",
        text: "Because each slab is unique, approve the actual slab before fabrication. Vein placement, colour intensity and the direction of the pattern all affect the final composition.",
      },
      { type: "h2", text: "Sintered slabs: large-format consistency" },
      {
        type: "p",
        text: "Sintered stone slabs offer a different proposition: large, consistent surfaces with dramatic veining — the profile shows both a deep blue-and-rust clouded slab and a white slab with long golden veins. They are a practical way to achieve a continuous look across a tall wall or wide surface.",
      },
      { type: "h2", text: "Pairing statement stone with quieter materials" },
      {
        type: "p",
        text: "Strong materials work best when they have space to breathe. Pairing a statement slab with a calm background — a fine-grained grey marble, a warm beige stone or a neutral plaster wall — lets the natural pattern lead. Too many competing patterns in one view can flatten the effect.",
      },
      {
        type: "quote",
        text: "Use one statement material per view. Let the rest of the palette support it.",
      },
      { type: "h2", text: "Ordering statement materials" },
      {
        type: "p",
        text: "Share the intended application, dimensions and installation location with our team. We can advise on suitable luxury stones or sintered slabs from the range and confirm the fabrication and finishing requirements for your project.",
      },
    ],
  },
];

news.sort((a, b) => (a.date < b.date ? 1 : -1));

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return news.find((n) => n.slug === slug);
}

export function getRelatedArticles(slug: string, limit = 3): NewsArticle[] {
  const current = getArticleBySlug(slug);
  if (!current) return news.slice(0, limit);
  const same = news.filter((n) => n.slug !== slug && n.category === current.category);
  const others = news.filter((n) => n.slug !== slug && n.category !== current.category);
  return [...same, ...others].slice(0, limit);
}

export function formatNewsDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
