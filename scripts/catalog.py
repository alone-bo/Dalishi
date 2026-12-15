# -*- coding: utf-8 -*-
"""BaoTian catalogue source of truth.

All product names, swatch positions and descriptions below are derived from the
client's company profile PDF (宝田公司简介2026.pdf):
  * pages 2-4 (spread image p2_x10) -> material swatches
  * pages 5-6 (spread image p5_x53) -> application cases and factory photos
Swatch coordinates are in pixels of the embedded 4762x2154 spread images.
"""
import os, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# ---------------------------------------------------------------------------
# Categories
# ---------------------------------------------------------------------------
CATEGORIES = [
    {
        "slug": "granite", "name": "Granite", "zh": "天然花岗岩石",
        "tagline": "Architectural strength for interiors, facades and landscape",
        "short": "Natural granite selected for flooring, wall cladding, facades, paving and landscape work.",
        "description": "BaoTian supplies imported and domestic granite in a broad spectrum of blacks, greys, whites, reds, blues and browns. Selected for interior and exterior flooring, wall cladding, high-rise curtain walls, paving and landscape stonework, each block is chosen for consistent colour and figure before custom processing.",
    },
    {
        "slug": "marble", "name": "Marble", "zh": "大理石",
        "tagline": "Quiet elegance for refined interior spaces",
        "subcategories": [
            {"slug": "black-white", "name": "Black & White Stone", "zh": "黑白色石"},
            {"slug": "beige-grey", "name": "Beige & Grey Stone", "zh": "米黄灰石"},
        ],
        "short": "Marble in black, white, beige and grey tones for interiors, feature walls and custom stonework.",
        "description": "From dramatic black-and-white veining to warm beige and cool grey tones, BaoTian's marble selection covers flooring, wall decoration, reception counters, dining tables, washbasins, bathrooms and feature walls. The range is grouped into Black & White Stone and Beige & Grey Stone for easier specification.",
    },
    {
        "slug": "luxury", "name": "Luxury Stone & Sintered Slab", "zh": "奢石 · 山水画 · 岩板",
        "tagline": "Statement materials for signature spaces",
        "short": "Luxury stone, landscape-pattern stone and sintered slabs for statement interiors and hospitality projects.",
        "description": "BaoTian's luxury range brings together dramatic exotic stones, painterly landscape-pattern materials and large-format sintered slabs. These are statement surfaces for hotel lobbies, villas, reception walls, dining tables and feature walls where the stone itself becomes the centrepiece.",
    },
    {
        "slug": "craft", "name": "Mosaic, Waterjet & Quartz", "zh": "水刀拼花 · 马赛克 · 石英石",
        "tagline": "Precision-crafted stone elements, finished to order",
        "subcategories": [
            {"slug": "waterjet", "name": "Waterjet Medallion", "zh": "水刀拼花"},
            {"slug": "mosaic", "name": "Mosaic", "zh": "马赛克"},
            {"slug": "finished", "name": "Finished Stone Products", "zh": "成品壁炉"},
            {"slug": "quartz", "name": "Quartz Stone", "zh": "石英石"},
        ],
        "short": "Waterjet medallions, mosaic tiles, finished stone fireplaces and quartz surfaces.",
        "description": "Beyond slabs and tiles, BaoTian's processing line delivers waterjet-cut medallions, mosaic assemblies, finished carved fireplaces and quartz surfaces. These made-to-order elements complement the granite and marble range for complete interior schemes.",
    },
]

# ---------------------------------------------------------------------------
# Swatch geometry helpers (pixel boxes inside the embedded spread images)
# ---------------------------------------------------------------------------
def granite_rect(i):
    return ("rect", 138 + 189.5 * i, 294, 180, 158)

def granite_ellipse(row, col):
    return ("ellipse", 138 + 223.4 * col, 527 + 198 * row, 194, 140)

def bw_rect(i):
    return ("rect", 182 + 413 * i, 1341, 403, 131)

def bw_circle(row, col):
    return ("circle", 267 + 211 * col, 1683 + 225 * row, 174)

def beige_rect(i):
    return ("rect", 1720 + 334 * i, 294, 319, 180)

def beige_circle(row, col):
    if row < 2:
        return ("circle", 1807 + [0, 195, 389, 580, 771, 960, 1151][col], 629 + 242 * row, 174)
    return ("circle", 1903 + [0, 189, 377, 569, 762, 955][col], 1113, 174)

def lux_tall(i):
    return ("rect", 3308 + 334 * i, 294, 319, 569)

def lux_wide(i):
    return ("rect", 3306 + 448 * i, 955, 427, 242)

def lux_circle(row, col):
    if row < 2:
        return ("circle", 3394 + [0, 192, 385, 577, 768, 960, 1150][col], 1374 + 264 * row, 172)
    return ("circle", 3489 + [0, 191, 383, 574, 767, 958][col], 1898, 168)

# ---------------------------------------------------------------------------
# Product rows
# (name, chinese, slug, subcategory, color, colorFamily, texture, shortDescription, crop, featured)
# ---------------------------------------------------------------------------
GRANITE = [
    ("Angola Black", "安哥拉黑", "angola-black-granite", None, "Black", "black", "Fine, even grain", "Deep black granite with a fine silver-grey speckle that reads calm and architectural at scale.", granite_rect(0), True),
    ("Fuding Black", "福鼎黑", "fuding-black-granite", None, "Charcoal black", "black", "Dense fine grain", "A dense charcoal-black granite with restrained tonal movement and a tight, uniform grain.", granite_rect(1), False),
    ("Black Galaxy", "黑金沙", "black-galaxy-granite", None, "Black with gold", "black", "Golden starlight speckle", "Black granite scattered with copper-gold flecks that catch the light like a night sky.", granite_rect(2), True),
    ("Blue Eyes", "蓝眼睛", "blue-eyes-granite", None, "Blue-grey", "grey", "Pearl-flecked grain", "Cool blue-grey granite with pearl-like flecks and a quiet, dimensional shimmer.", granite_rect(3), False),
    ("India Red", "印度红", "india-red-granite", None, "Brick red", "red", "Salt-and-pepper grain", "A confident brick-red granite with dark mineral flecks — a classic for bold facades and paving.", granite_rect(4), True),
    ("Bahamas Blue", "巴哈马蓝", "bahamas-blue-granite", None, "Slate blue", "blue", "Waved layered grain", "Slate-blue granite with flowing dark waves that give walls and floors a sense of movement.", granite_rect(5), False),
    ("Gaojiao Red", "高蛟红", "gaojiao-red-granite", None, "Red-brown", "red", "Bold speckled grain", "Warm red-brown granite with black and cream flecks for exterior and landscape applications.", granite_rect(6), False),
    ("Huancai Red", "幻彩红", "huancai-red-granite", None, "Salmon red", "red", "Swirled iridescent grain", "Salmon-red granite with shimmering layered veins that shift in tone across the surface.", granite_ellipse(0, 0), False),
    ("Langtaosha", "浪淘沙", "langtaosha-granite", None, "Silver grey", "grey", "Flowing wave pattern", "Silver-grey granite with wave-like bands, as expressive as its name — 'waves washing the sand'.", granite_ellipse(0, 1), False),
    ("England Brown", "英国棕", "england-brown-granite", None, "Coffee brown", "brown", "Dense speckled grain", "Deep coffee-brown granite with fine crystals, a dependable choice for flooring and cladding.", granite_ellipse(0, 2), False),
    ("White Rose", "白玫瑰", "white-rose-granite", None, "Ivory", "white", "Rose-grey flecks", "Ivory-white granite flecked with rose and grey minerals, bright with a gentle warmth.", granite_ellipse(0, 3), False),
    ("Hailanbao", "海蓝宝", "hailanbao-granite", None, "Blue-grey", "grey", "Fine linear grain", "Slate blue-grey granite with fine linear striations for contemporary facades and floors.", granite_ellipse(0, 4), False),
    ("Huangjinma", "黄金麻", "huangjinma-granite", None, "Golden beige", "beige", "Coarse crystalline grain", "Golden-beige granite with cream and grey crystals, warm and tactile for exterior stonework.", granite_ellipse(0, 5), True),
    ("Qicai Brown", "七彩啡", "qicai-brown-granite", None, "Dark brown", "brown", "Multi-tone speckle", "Dark brown granite with multi-tone mineral flecks that add depth to paving and wall cladding.", granite_ellipse(1, 0), False),
    ("Sesame White", "芝麻白", "sesame-white-granite", None, "Off-white", "white", "Salt-and-pepper grain", "Off-white granite with black and grey 'sesame' flecks — a versatile, widely specified natural stone.", granite_ellipse(1, 1), True),
    ("Baishimao", "白世贸", "baishimao-granite", None, "Cream white", "white", "Fine crystalline speckle", "Soft cream-white granite with silver-grey flecks and a fresh, luminous surface.", granite_ellipse(1, 2), False),
    ("Heibai Gen", "黑白根", "heibai-gen-granite", None, "Black with white veins", "black", "White lightning veins", "Black granite cut by sharp white veins — a graphic material for floors, walls and stairs.", granite_ellipse(1, 3), False),
    ("Huangjinzuan", "黄金钻", "huangjinzuan-granite", None, "Golden brown", "gold", "Crystalline grain", "Golden-brown granite with light and dark crystal flecks that warm up interior and exterior schemes.", granite_ellipse(1, 4), False),
    ("Wulian Red", "五莲红", "wulian-red-granite", None, "Dusty rose", "red", "Fine speckled grain", "Dusty rose-red granite with grey-white flecks, suited to paving, plinths and facades.", granite_ellipse(1, 5), False),
    ("Sesame Black", "芝麻黑", "sesame-black-granite", None, "Medium grey", "grey", "Salt-and-pepper grain", "Medium-grey granite with dense black-and-white speckle for durable floors and landscape stone.", granite_ellipse(2, 0), False),
    ("Deheilan", "德黑兰", "deheilan-granite", None, "Blue-grey", "grey", "Swirled medium grain", "Blue-grey granite with a swirling crystalline figure that adds motion to large surfaces.", granite_ellipse(2, 1), False),
    ("Heijinhua", "黑金花", "heijinhua-granite", None, "Black with gold", "black", "Brecciated gold veining", "Black granite with bold gold and rust breccia — a dramatic statement for feature surfaces.", granite_ellipse(2, 2), True),
    ("Blue Star", "蓝星", "blue-star-granite", None, "Teal blue", "blue", "Coarse crystalline grain", "Deep teal-blue granite with pale crystalline flecks, distinctive in cladding and counters.", granite_ellipse(2, 3), False),
    ("Xiahong", "虾红", "xiahong-granite", None, "Coral pink", "pink", "Speckled medium grain", "Soft coral-pink granite with burgundy flecks, bringing warmth to paving and exterior walls.", granite_ellipse(2, 4), False),
    ("Sesame Grey", "芝麻灰", "sesame-grey-granite", None, "Light grey", "grey", "Fine even grain", "Light-grey granite with subtle white and charcoal speckle — quiet, durable and easy to pair.", granite_ellipse(2, 5), False),
]

MARBLE_BW_RECT = [
    ("Bulgari Black", "宝格丽黑", "bulgari-black-marble", "black-white", "Black", "black", "High-contrast veined", "Dramatic black marble with white and silver veining — a signature stone for lobbies, tables and feature walls.", bw_rect(0), True),
    ("Bulgari Gold", "宝格丽金", "bulgari-gold-marble", "black-white", "Warm white", "beige", "Flowing gold-grey veins", "Warm white marble with grey and gold-brown veining, richly detailed for feature interiors.", bw_rect(1), True),
    ("Fish Belly White", "鱼肚白", "fish-belly-white-marble", "black-white", "White", "white", "Soft grey veining", "Bright white marble with soft, drifting grey veins — the archetypal luxury interior marble.", bw_rect(2), True),
]
MARBLE_BW_CIRCLES = [
    ("Napoleon Black", "拿破仑黑", "napoleon-black-marble", "black-white", "Black with white", "black", "High-contrast veining", "Black marble lit by electric white and blue-grey veining, full of movement.", bw_circle(0, 0), False),
    ("Snow White", "雪花白", "snow-white-marble", "black-white", "White", "white", "Feather-light veining", "Clean white marble with delicate feathered grey veins for bright, serene interiors.", bw_circle(0, 1), False),
    ("Bulgari White", "宝格丽白", "bulgari-white-marble", "black-white", "Milky white", "white", "Sweeping diagonal veins", "Milky white marble with sweeping grey-green veins that draw the eye across the surface.", bw_circle(0, 2), False),
    ("Da Hua Bai", "大花白", "da-hua-bai-marble", "black-white", "White", "white", "Bold flowing veins", "White marble with generous grey and charcoal veining — expressive and generous in scale.", bw_circle(0, 3), False),
    ("French Black & White", "法国黑白花", "french-black-white-marble", "black-white", "Black with white", "black", "Shattered pattern", "Black marble with crisp shattered white veining for graphic floors and walls.", bw_circle(0, 4), False),
    ("Jazz White", "爵士白", "jazz-white-marble", "black-white", "Cool white", "white", "Soft diagonal veining", "Cool white marble with soft violet-grey diagonal veins, ideal for bathrooms and wall cladding.", bw_circle(0, 5), True),
    ("Kata Gold", "卡塔金", "kata-gold-marble", "black-white", "Cream", "beige", "Layered flowing bands", "Cream marble with soft grey and golden bands flowing in parallel layers.", bw_circle(1, 0), False),
    ("Venus", "维纳斯", "venus-marble", "black-white", "Warm ivory", "beige", "Quiet fine veining", "Warm ivory marble with subtle amber veining — soft, calm and easy to live with.", bw_circle(1, 1), False),
    ("Panda White", "熊猫白", "panda-white-marble", "black-white", "White with black", "white", "Ink-black patches", "White marble with bold ink-black patches for a contemporary, gallery-like statement.", bw_circle(1, 2), False),
    ("Italian Black Gold", "意大利黑金花", "italian-black-gold-marble", "black-white", "Black with gold", "black", "Shattered veining", "Black marble with white-gold and silver veining that feels opulent without effort.", bw_circle(1, 3), False),
    ("Fish Belly Gold", "鱼肚金", "fish-belly-gold-marble", "black-white", "Warm white", "beige", "Golden flowing veins", "Warm white marble crossed by gold and grey veins, luxurious for walls, tables and vanities.", bw_circle(1, 4), True),
    ("Fish Belly Star White", "鱼肚星白", "fish-belly-star-white-marble", "black-white", "White", "white", "Starred diagonal veining", "White marble with star-like grey veins running on the diagonal, refined and luminous.", bw_circle(1, 5), False),
]

MARBLE_BG_RECT = [
    ("Shanna", "莎安娜", "shanna-marble", "beige-grey", "Pale cream", "beige", "Soft cloudy texture", "Pale cream beige marble with soft tonal clouds, a gentle backdrop for classic and modern interiors.", beige_rect(0), False),
    ("California Beige", "加州米黄", "california-beige-marble", "beige-grey", "Honey beige", "beige", "Linear flowing veins", "Honey-beige marble with flowing linear veins that bring warmth to floors, stairs and walls.", beige_rect(1), True),
    ("Hermes Grey", "爱马仕灰", "hermes-grey-marble", "beige-grey", "Cool grey", "grey", "Fine linear veining", "Cool grey marble with fine white linear veining — tailored, architectural and easy to specify.", beige_rect(2), True),
    ("Fanxing Grey", "梵星灰", "fanxing-grey-marble", "beige-grey", "Deep warm grey", "grey", "Quiet even texture", "Deep warm-grey marble with subtle tonal movement for calm floors and wall cladding.", beige_rect(3), False),
]
MARBLE_BG_CIRCLES = [
    ("French Limestone (Berlioz)", "法国莱姆石（柏辽兹）", "french-limestone-berlioz", "beige-grey", "Cream", "beige", "Fine fossil-like grain", "Soft cream limestone with a fine granular texture, warm and understated for floors and walls.", beige_circle(0, 0), False),
    ("Luowei Stone", "罗威石", "luowei-stone", "beige-grey", "Pale blue-grey", "grey", "Soft cloudy grain", "Pale blue-grey stone with a delicate cloudy texture for serene wall and floor schemes.", beige_circle(0, 1), False),
    ("Portugal Beige", "葡萄牙米黄", "portugal-beige-marble", "beige-grey", "Golden cream", "beige", "Fine even grain", "Light golden-cream marble with a fine, even grain — a warm neutral for large areas.", beige_circle(0, 2), False),
    ("Turkey Grey", "土耳其灰", "turkey-grey-marble", "beige-grey", "Warm grey", "grey", "Clouded veining", "Warm grey marble with soft white veined clouds, elegant for flooring and wall panels.", beige_circle(0, 3), True),
    ("Venice Brown", "威尼斯棕", "venice-brown-marble", "beige-grey", "Rich brown", "brown", "Dramatic swirl", "Rich brown marble with dramatic swirling veins, a strong accent for feature walls and tables.", beige_circle(0, 4), False),
    ("Vienna Grey", "维也纳灰", "vienna-grey-marble", "beige-grey", "Charcoal grey", "grey", "Crystalline veined", "Charcoal-grey marble with white crystalline veins for depth and contrast in contemporary spaces.", beige_circle(0, 5), False),
    ("Xin Lian Ka Fo Dong", "新连卡佛洞", "xin-lian-ka-fo-dong-marble", "beige-grey", "Light grey", "grey", "Fine linear banding", "Light-grey stone with fine horizontal banding, ideal for linear wall cladding and flooring.", beige_circle(0, 6), False),
    ("Athens Wood Grain", "雅典木纹", "athens-wood-grain-marble", "beige-grey", "Grey", "grey", "Wood-grain striations", "Grey marble with linear, wood-like striations — a calm alternative to timber tones in stone.", beige_circle(1, 0), False),
    ("Italian Grey", "意大利灰", "italian-grey-marble", "beige-grey", "Warm grey", "grey", "Veined layered texture", "Warm-grey marble with fine white veining and layered tonal depth.", beige_circle(1, 1), False),
    ("Yunduola Grey", "云多拉灰", "yunduola-grey-marble", "beige-grey", "Medium grey", "grey", "Clouded movement", "Medium-grey marble with soft cloudy movement, versatile for floors, walls and vanities.", beige_circle(1, 2), True),
    ("Ottoman", "奥特曼", "ottoman-marble", "beige-grey", "Pale beige", "beige", "Soft even clouds", "Pale beige marble with soft, warm clouds for bright and welcoming interiors.", beige_circle(1, 3), False),
    ("Aoliao Grey", "澳利澳灰", "aoliao-grey-marble", "beige-grey", "Light grey", "grey", "Speckled breccia", "Light-grey marble with fine speckled breccia, adding texture without heaviness.", beige_circle(1, 4), False),
    ("Bulgari Blue", "宝格丽蓝", "bulgari-blue-marble", "beige-grey", "Blue-grey", "blue", "Dramatic white veining", "Blue-grey marble with bold white veining — a cool, dramatic statement stone.", beige_circle(1, 5), False),
    ("French Brown Sand", "法国棕砂", "french-brown-sand-marble", "beige-grey", "Sandy brown", "brown", "Fine granular texture", "Sandy-brown marble with a fine freckled grain, warm and earthy for floors and cladding.", beige_circle(1, 6), False),
    ("Castle Grey", "古堡灰", "castle-grey-marble", "beige-grey", "Cool grey", "grey", "Webbed veining", "Cool grey marble with fine white web-like veins for refined floors and wall panels.", beige_circle(2, 0), False),
    ("Cinderella Grey", "灰姑娘", "cinderella-grey-marble", "beige-grey", "Soft neutral grey", "grey", "Smooth quiet texture", "Soft neutral-grey marble with quiet tonal variation — a graceful base for any palette.", beige_circle(2, 1), False),
    ("Pasi Gao Gold", "帕斯高金", "pasi-gao-gold-marble", "beige-grey", "Golden ochre", "gold", "Bold brown veining", "Golden-ochre marble with bold brown veining, glowing and generous for feature surfaces.", beige_circle(2, 2), False),
    ("Light Coffee Web", "浅啡网", "light-coffee-web-marble", "beige-grey", "Light coffee", "brown", "Webbed veining", "Light coffee-brown marble with cream web-like veins — a warm classic for floors and stairs.", beige_circle(2, 3), True),
    ("Cyprus Grey", "塞浦路斯灰", "cyprus-grey-marble", "beige-grey", "Taupe grey", "grey", "Layered soft grain", "Warm taupe-grey marble with soft layered movement, calm and contemporary.", beige_circle(2, 4), False),
    ("Crystal Wood Grain", "水晶木纹", "crystal-wood-grain-marble", "beige-grey", "Pale grey", "grey", "Linear crystal banding", "Pale-grey marble with crystal-like linear bands, crisp and quietly decorative.", beige_circle(2, 5), False),
]

LUXURY_TALL = [
    ("Pandora", "潘多拉", "pandora-luxury-stone", "luxury-tall", "Blue-grey with gold", "multicolor", "Exploded golden pattern", "Dramatic blue-grey luxury stone broken by vivid golden-yellow mineral bursts — a true centrepiece.", lux_tall(0), True),
    ("Landscape Painting Stone", "山水画", "landscape-painting-stone", "luxury-tall", "Beige, grey & ink", "multicolor", "Painterly landscape pattern", "Stone that reads like a traditional ink-wash landscape, with mountains and mist formed by nature.", lux_tall(1), True),
    ("Blue Vein Sintered Slab", "岩板", "blue-vein-sintered-slab", "luxury-tall", "Deep blue & rust", "blue", "Clouded blue motion", "A large-format sintered slab with deep blue, charcoal and rust clouds for expansive feature surfaces.", lux_tall(2), True),
    ("Gold Vein Sintered Slab", "岩板", "gold-vein-sintered-slab", "luxury-tall", "White with gold", "white", "Long golden veins", "Bright white sintered slab traced with long golden veins — luminous and contemporary.", lux_tall(3), True),
]
LUXURY_WIDE = [
    ("Cold Jade", "冷翡翠", "cold-jade-luxury-stone", "luxury-wide", "White & green", "green", "Angular crystal breccia", "Icy white and green breccia with angular crystal fragments, cool and sculptural.", lux_wide(0), False),
    ("Amazon Green", "亚马逊绿", "amazon-green-luxury-stone", "luxury-wide", "Emerald & turquoise", "green", "Rich mottled green", "Vivid emerald and turquoise luxury stone with deep green patches — jewel-like in large panels.", lux_wide(1), True),
    ("Pandora Beige", "潘多拉", "pandora-beige-luxury-stone", "luxury-wide", "Warm beige & brown", "beige", "Bold brecciated veins", "Warm beige luxury stone with dramatic dark-brown brecciated veining, rich and grounded.", lux_wide(2), False),
]
LUXURY_CIRCLES = [
    ("Monica Pink", "莫妮卡粉", "monica-pink-luxury-stone", None, "Blush pink", "pink", "Creamy pink cloud", "Soft blush-pink stone with creamy clouds for gentle, romantic interiors.", lux_circle(0, 0), False),
    ("Smoke Pink", "烟粉", "smoke-pink-luxury-stone", None, "Dusty rose", "pink", "Layered smoky bands", "Dusty rose stone with layered cream and grey bands, soft yet full of depth.", lux_circle(0, 1), False),
    ("Italian Green", "意大利绿", "italian-green-luxury-stone", None, "Forest green", "green", "Dark veined green", "Deep forest-green stone with fine white veins, elegant for wall panels and tables.", lux_circle(0, 2), False),
    ("In the Water", "在水一方", "in-the-water-luxury-stone", None, "Brown & olive", "brown", "Flowing banded pattern", "Warm brown and olive bands flow like water across this poetic luxury stone.", lux_circle(0, 3), False),
    ("Violet Red", "紫罗红", "violet-red-luxury-stone", None, "Deep burgundy", "red", "Dramatic white veining", "Deep burgundy stone cut by sharp white veining, sumptuous in feature walls and counters.", lux_circle(0, 4), False),
    ("Emerald", "祖母绿", "emerald-luxury-stone", None, "Emerald green", "green", "Crystalline breccia", "Emerald-green breccia with crystalline fragments for a rich, gem-like surface.", lux_circle(0, 5), False),
    ("Bulgari Pink", "宝格丽粉", "bulgari-pink-luxury-stone", None, "Blush pink", "pink", "Delicate veined pink", "Blush-pink stone with wine-red and grey veining, delicate and distinctive.", lux_circle(0, 6), False),
    ("Bordeaux Red", "波尔多红", "bordeaux-red-luxury-stone", None, "Brick red", "red", "Rich red breccia", "Rich brick-red breccia with dark fragments for bold, warm feature surfaces.", lux_circle(1, 0), False),
    ("Bolivia Blue", "玻利维亚蓝", "bolivia-blue-luxury-stone", None, "Deep blue", "blue", "Golden-flecked blue", "Deep navy-blue stone scattered with golden flecks, like a starry night sky.", lux_circle(1, 1), False),
    ("Fendi White", "芬迪白", "fendi-white-luxury-stone", None, "Milky white", "white", "Creamy swirl", "Milky-white stone with soft swirls of grey and cream, luminous and refined.", lux_circle(1, 2), False),
    ("Rich Coffee", "富贵咖啡", "rich-coffee-luxury-stone", None, "Coffee brown", "brown", "Bold white veining", "Deep coffee-brown stone with fine white veining, warm and tailored.", lux_circle(1, 3), False),
    ("Golden Peacock", "金孔雀", "golden-peacock-luxury-stone", None, "White & charcoal", "multicolor", "Dramatic breccia", "White and charcoal breccia with striking black patches — graphic and confident.", lux_circle(1, 4), False),
    ("Amazon Blue", "亚马逊蓝", "amazon-blue-luxury-stone", None, "Sky blue", "blue", "Cloudy blue-white", "Soft sky-blue stone with white cloudy movement, airy and serene.", lux_circle(1, 5), False),
    ("Avocado Green", "牛油果绿", "avocado-green-luxury-stone", None, "Olive green", "green", "Luminous green veins", "Deep olive-green stone with luminous lighter veins, organic and grounding.", lux_circle(1, 6), False),
    ("Prada Green", "普拉达绿", "prada-green-luxury-stone", None, "Deep emerald", "green", "Fine networked veining", "Deep emerald-green stone with a fine white network of veins — a modern classic.", lux_circle(2, 0), False),
    ("Swarovski Crystal", "施洛华水晶", "swarovski-crystal-luxury-stone", None, "Cream beige", "beige", "Diagonal crystal veins", "Creamy-beige stone with diagonal crystal-like veins, soft with subtle sparkle.", lux_circle(2, 1), False),
    ("Panda Jade", "熊猫翡翠", "panda-jade-luxury-stone", None, "Black & white", "multicolor", "Flowing black-white bands", "Black-and-white stone with flowing, jade-like bands, sculptural and fluid.", lux_circle(2, 2), False),
    ("Snow Mountain Orchid", "雪山兰", "snow-mountain-orchid-luxury-stone", None, "Grey & green", "grey", "Crackled breccia", "Icy grey-green breccia with white fragments, cool and intricate.", lux_circle(2, 3), False),
    ("Snow Mountain Silver Fox", "雪山银狐", "snow-mountain-silver-fox-luxury-stone", None, "White & grey", "white", "Intricate branching veins", "White stone with intricate grey and burgundy branching veins, delicate as frost.", lux_circle(2, 4), False),
    ("Yasi Blue", "雅丝蓝", "yasi-blue-luxury-stone", None, "Powder blue", "blue", "Soft cloudy blue", "Soft powder-blue stone with delicate white clouds, light and tranquil.", lux_circle(2, 5), False),
]

CRAFT = [
    ("Mosaic", "马赛克", "mosaic-tiles", "mosaic", "Multi-colour", "multicolor", "Glass & stone mosaic patterns", "A wide selection of mosaic tiles — from classic neutrals to red, blue, green and metallic mixes — for floors, walls, pools and feature surfaces.", ("custom", "mosaic"), True),
    ("Waterjet Medallion", "水刀拼花", "waterjet-medallion", "waterjet", "Multi-colour", "multicolor", "Precision waterjet inlay", "Waterjet-cut stone medallions and inlay patterns for entrance floors, lobbies, halls and decorative centrepieces.", ("custom", "waterjet"), True),
    ("Finished Fireplace Mantel", "成品壁炉", "finished-fireplace-mantel", "finished", "White & cream", "white", "Carved classical detail", "Finished carved natural-stone fireplace mantels with classical mouldings — produced and finished in BaoTian's workshop.", ("custom", "fireplace"), False),
    ("Grey Crystal Quartz", "灰晶钻", "grey-crystal-quartz", "quartz", "Grey", "grey", "Fine crystal speckle", "Grey quartz surface with fine darker crystal speckle for counters, vanities and tabletops.", ("custom", "quartz-grey"), False),
    ("Rose Crystal Quartz", "玫瑰晶钻", "rose-crystal-quartz", "quartz", "Soft pink-white", "pink", "Blush crystal speckle", "Pale pink-white quartz with rosy crystal flecks for light, welcoming interiors.", ("custom", "quartz-rose"), False),
    ("White Crystal Quartz", "晶白钻", "white-crystal-quartz", "quartz", "White-grey", "white", "Cool crystal speckle", "Cool white quartz with grey crystal speckles for crisp counters and surfaces.", ("custom", "quartz-white"), False),
    ("Crystal Yellow Quartz", "水晶黄钻", "crystal-yellow-quartz", "quartz", "Warm beige", "beige", "Warm crystal speckle", "Warm beige quartz with fine darker crystal flecks, soft and inviting.", ("custom", "quartz-yellow"), False),
    ("Pearl White Quartz", "珍珠白钻", "pearl-white-quartz", "quartz", "Pearl white", "white", "Fine pearl grain", "Pearl-white quartz with a delicate, even grain for bright modern surfaces.", ("custom", "quartz-pearl"), False),
    ("Rose Gold Quartz", "玫瑰晶钻", "rose-gold-quartz", "quartz", "Warm rose beige", "beige", "Rich rose-brown speckle", "Warm rose-beige quartz with rich brown flecks for counters and statement surfaces.", ("custom", "quartz-rosegold"), False),
]

ALL_RAW = (
    [(p, "granite") for p in GRANITE] +
    [(p, "marble") for p in MARBLE_BW_RECT + MARBLE_BW_CIRCLES + MARBLE_BG_RECT + MARBLE_BG_CIRCLES] +
    [(p, "luxury") for p in LUXURY_TALL + LUXURY_WIDE + LUXURY_CIRCLES] +
    [(p, "craft") for p in CRAFT]
)

CATEGORY_META = {c["slug"]: c for c in CATEGORIES}


def make_description(p, category, idx):
    name, cn, slug, sub, color, fam, texture, short, crop, featured = p
    cat = CATEGORY_META[category]
    short_l = short[0].lower() + short[1:].rstrip(".")
    if category == "granite":
        p1_options = [
            f"{name} ({cn}) is a natural granite in BaoTian's selected range: {short_l}.",
            f"Part of BaoTian's granite collection, {name} ({cn}) shows {short_l}.",
            f"{name} ({cn}) is a natural granite chosen by BaoTian for its {color.lower()} tone and {texture.lower()}.",
        ]
        p2_options = [
            "Its durable, architectural character makes it suitable for exterior facades, curtain walls, paving, landscape stonework and interior floors and walls.",
            "Typically specified for building exteriors, plaza and garden paving, wall cladding, stair treads and hard-wearing interior surfaces.",
            "A dependable choice wherever natural stone must combine visual consistency with the demands of busy interior and exterior environments.",
        ]
    elif category == "marble":
        group = "Black & White Stone" if sub == "black-white" else "Beige & Grey Stone"
        p1_options = [
            f"{name} ({cn}) is a marble in BaoTian's {group} selection, recognisable by its {texture.lower()} — {short_l}.",
            f"From the {group} range, {name} ({cn}) presents {short_l}.",
            f"{name} ({cn}) is a {group.lower()} marble with a {color.lower()} tone and {texture.lower()}, selected for refined interior work.",
        ]
        p2_options = [
            "In interiors it works beautifully for flooring, wall decoration, feature and background walls, reception and dining tables, washbasins and bathrooms.",
            "BaoTian supplies this marble for floor and wall schemes, vanity and bathroom surfaces, reception counters, tabletops and decorative wall features.",
            "A natural choice for bathrooms, kitchens, vanity tops, feature walls, staircases and statement flooring in residential and hospitality projects.",
        ]
    elif category == "luxury":
        p1_options = [
            f"{name} ({cn}) is a statement material from BaoTian's luxury stone and slab collection: {short_l}.",
            f"Part of BaoTian's luxury range, {name} ({cn}) is characterised by {short_l}.",
            f"{name} ({cn}) belongs to BaoTian's luxury stone and sintered slab selection, with {short_l}.",
        ]
        p2_options = [
            "Materials like this are chosen as focal points — for feature walls, book-matched panels, reception counters, dining tables and signature hospitality interiors.",
            "It is intended for statement applications where the stone becomes the centrepiece: lobbies, feature walls, bar and reception fronts, and custom furniture.",
            "Specified for luxury residential and hotel interiors, wall panels, feature surfaces and bespoke stone furniture.",
        ]
    else:
        p1_options = [
            f"{name} ({cn}) is a made-to-order stone element from BaoTian's processing range: {short_l}.",
            f"{name} ({cn}) belongs to BaoTian's craft collection — {short_l}.",
            f"Produced in BaoTian's processing line, {name} ({cn}) offers {short_l}.",
        ]
        p2_options = [
            "Each piece is produced to order, so patterns, sizes and material combinations can be tailored to the project's design intent.",
            "BaoTian's mature processing line supports custom requirements; share your drawings or references and our team will confirm feasibility and detailing.",
            "Made for residential, hotel and commercial interiors, it can be coordinated with our granite, marble and luxury stone ranges.",
        ]
    p1 = p1_options[idx % len(p1_options)]
    p2 = p2_options[(idx // 2) % len(p2_options)]
    p3 = "Available through BaoTian's imported and domestic stone supply chain, with custom processing support for project-specific requirements."
    return [p1, p2, p3]


def applications_for(category, sub=None, slug=None):
    if category == "granite":
        return ["Exterior facades & curtain walls", "Paving & landscape stonework", "Interior & exterior flooring", "Wall cladding", "Stair treads & countertops"]
    if category == "marble":
        return ["Interior flooring", "Feature & background walls", "Reception counters & tabletops", "Washbasins & bathroom surfaces", "Kitchen & vanity surfaces", "Staircases & wall decoration"]
    if category == "luxury":
        return ["Statement feature walls", "Book-matched wall panels", "Dining & coffee tables", "Reception & bar counters", "Hotel & villa interiors"]
    if slug == "mosaic-tiles":
        return ["Feature walls & floors", "Bathrooms & pools", "Kitchen backsplashes", "Border & accent inlays"]
    if slug == "waterjet-medallion":
        return ["Entrance & lobby floors", "Hallway centrepieces", "Decorative borders & inlays", "Feature panels"]
    if slug == "finished-fireplace-mantel":
        return ["Living rooms & lounges", "Hotel suites & lobbies", "Villa interiors", "Classic & transitional interiors"]
    return ["Countertops & kitchen worktops", "Vanity tops", "Tabletops & reception surfaces", "Wall cladding & sills"]


def build_products():
    out = []
    for idx, (p, category) in enumerate(ALL_RAW):
        name, cn, slug, sub, color, fam, texture, short, crop, featured = p
        cat = CATEGORY_META[category]
        item = {
            "slug": slug,
            "name": name,
            "chineseName": cn,
            "category": category,
            "categoryName": cat["name"],
            "subcategory": sub,
            "color": color,
            "colorFamily": fam,
            "texture": texture,
            "shortDescription": short,
            "description": make_description(p, category, idx),
            "applications": applications_for(category, sub, slug),
            "featured": bool(featured),
            "image": f"/assets/images/products/{slug}.jpg",
            "gallery": [f"/assets/images/products/{slug}.jpg"],
            "source": "BaoTian company profile (2026), selected materials display",
        }
        if slug == "mosaic-tiles":
            item["gallery"] = [f"/assets/images/products/{slug}.jpg", "/assets/images/products/mosaic-tiles-detail-1.jpg", "/assets/images/products/mosaic-tiles-detail-2.jpg"]
        if slug == "waterjet-medallion":
            item["gallery"] = [f"/assets/images/products/{slug}.jpg", "/assets/images/products/waterjet-medallion-detail-1.jpg"]
        out.append(item)
    return out


if __name__ == "__main__":
    products = build_products()
    out_path = os.path.join(ROOT, "src", "data", "products.json")
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(products, f, ensure_ascii=False, indent=2)
    counts = {c["slug"]: sum(1 for p in products if p["category"] == c["slug"]) for c in CATEGORIES}
    print("products:", len(products), "by category:", counts)
    print("featured:", [p["name"] for p in products if p["featured"]])
    print("wrote", out_path)
