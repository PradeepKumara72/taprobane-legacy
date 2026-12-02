export interface StoryItem {
  id: string;
  regionId:
    | "north"
    | "central"
    | "east"
    | "kandy"
    | "highlands"
    | "west"
    | "sinharaja"
    | "galle"
    | "south";
  title: string;
  subtitle: string;
  category: string;
  tag: string;
  duration: string;
  summary: string;
  description: string;
  narrativeParagraphs?: string[];
  highlights?: string[];
  thumbnail: string;
  videoUrl: string;
  isVideoLocal?: boolean;
  galleryImages: string[];
  metrics: {
    duration: string;
    filmedWith: string;
    resolution: string;
  };
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "wildlife" | "heritage";
  location: string;
  src: string;
  description: string;
}

export type RegionStoryId =
  | "north"
  | "central"
  | "east"
  | "kandy"
  | "highlands"
  | "west"
  | "sinharaja"
  | "galle"
  | "south";

export interface RegionMetadataItem {
  label: string;
  value: string;
}

export interface RegionStoryItem {
  id: RegionStoryId;
  name: string;
  region: string;
  tagline: string;
  videoUrl: string;
  thumbnail: string;
  galleryImages?: string[];
  summary: string;
  fullNarrative: string;
  narrativeParagraphs?: string[];
  metadata?: RegionMetadataItem[];
  highlights: string[];
}

export const REGION_STORIES: Record<RegionStoryId, RegionStoryItem> = {
  north: {
    id: "north",
    name: "Jaffna Peninsula",
    region: "Northern Province",
    tagline: "Where palmyrah horizons meet a living island heritage.",
    videoUrl: "/videos/regions/jaffna.mp4",
    thumbnail: "/images/gallery/heritage/Kandyan_dancer_2.jpg",
    galleryImages: [
      "/images/regions/jaffna/1.jpg",
      "/images/regions/jaffna/2.jpg",
      "/images/regions/jaffna/3.jpg",
      "/images/regions/jaffna/4.jpg",
      "/images/regions/jaffna/5.jpg",
    ],
    summary:
      "Trace the northern peninsula's distinctive Tamil heritage, coastal landscapes, and enduring traditions.",
    fullNarrative:
      "At Sri Lanka's northern edge, the Jaffna Peninsula opens onto a landscape shaped by the sea, seasonal lagoons, and resilient communities.",
    narrativeParagraphs: [
      "At the northernmost crown of Sri Lanka, where the turquoise waters of the Palk Strait meet sun-drenched coral limestone plains, lies the Jaffna Peninsula—a realm of extraordinary cultural resilience, ancient maritime history, and luminous coastal beauty. Framed by towering palmyrah palms and windswept causeways linking scattered islands, Jaffna offers travelers an intimate encounter with a heritage distinctly shaped by centuries of Dravidian tradition and Indian Ocean exchange.",
      "Jaffna’s strategic position along ancient sea routes attracted successive waves of merchants, scholars, and colonial powers. Standing guard over the lagoon is the monumental Jaffna Fort, originally constructed by the Portuguese in 1618 and later expanded by the Dutch into one of Asia’s finest star-shaped coastal bastions. Nearby, the reconstructed Jaffna Public Library stands as a serene white architectural symbol of intellectual devotion and cultural revival.",
      "Spiritual life beats at the heart of the peninsula, anchored by the golden gopuram of Nallur Kandaswamy Kovil. During the annual twenty-five-day Nallur Festival, the streets resonate with sacred nadaswaram melodies, rhythmic thavil drums, and vibrant processions. Equally captivating is Nagadeepa Purana Viharaya on Nainativu Island, a revered Buddhist pilgrimage site tied to ancient chronicles of island harmony.",
      "Beyond its monuments, Jaffna’s identity is deeply rooted in its dry-zone ecology and culinary mastery. Here, the versatile palmyrah palm sustains rural livelihoods—yielding sweet toddy, jaggery, woven crafts, and timber—while coastal fishermen navigate shallow lagoons rich in blue swimmer crabs and prawns, inspiring world-renowned northern delicacies like Jaffna crab curry and odiyal kool.",
      "For the discerning traveler, exploring Jaffna is a journey into unhurried authenticity. Whether cycling past quiet Dutch-era coral-stone homes, witnessing flamingos gather across seasonal salt flats, or conversing with local artisans, the northern peninsula reveals a timeless, sun-washed chapter of Taprobane.",
    ],
    metadata: [
      {
        label: "Region",
        value: "Jaffna Peninsula & Delft/Nainativu Islands, Northern Province",
      },
      {
        label: "Cultural Keystone",
        value: "Ancient Tamil Heritage, Palmyrah Ecology & Maritime Fortifications",
      },
      {
        label: "Historical Milestone",
        value: "Kingdom of Jaffna (13th Century) & 17th-Century Star Fortress",
      },
      {
        label: "Signature Experience",
        value: "Island causeway exploration, Nallur temple rituals & lagoon gastronomy",
      },
    ],
    highlights: ["Jaffna Fort", "Nallur Kandaswamy Kovil", "Palmyrah heritage", "Delft Island"],
  },
  central: {
    id: "central",
    name: "Sigiriya Rock Fortress",
    region: "Central Cultural Triangle",
    tagline: "An ancient sky palace rising above gardens and jungle.",
    videoUrl: "https://res.cloudinary.com/t3ktne8a/video/upload/v1796216520/sigiriya.mp4",
    thumbnail: "/images/gallery/heritage/Tea_plucker_1.jpg",
    galleryImages: [
      "/images/regions/sigiriya/1.jpg",
      "/images/regions/sigiriya/2.jpg",
      "/images/regions/sigiriya/3.jpg",
      "/images/regions/sigiriya/4.jpg",
      "/images/regions/sigiriya/5.jpg",
    ],
    summary:
      "Explore a fifth-century rock citadel and the ingenious water gardens of Sri Lanka's cultural heartland.",
    fullNarrative:
      "Rising above the dry-zone plains, Sigiriya is both a dramatic natural landmark and an extraordinary work of human design.",
    narrativeParagraphs: [
      "Rising abruptly nearly 200 meters above the emerald canopy of Sri Lanka’s central dry-zone plains, the monolithic magma plug of Sigiriya—the Lion Rock—is one of the ancient world’s most audacious feats of urban planning, hydraulic engineering, and royal artistry. Recognized as a UNESCO World Heritage Site, this fifth-century citadel stands as the beating heart of the island’s famed Cultural Triangle.",
      "Between 477 and 495 AD, King Kashyapa I transformed this inaccessible granite outcrop into an impregnable fortified capital and celestial palace. Visitors enter through symmetrical water gardens, boulder gardens, and terraced courts fed by an ingenious subterranean hydraulic network of cisterns, conduits, and pressure-driven fountains that still function during monsoon rains over fifteen centuries later.",
      "Midway up the sheer western cliff face, a sheltered rock pocket preserves the world-renowned Sigiriya Frescoes—luminous fifth-century paintings of celestial maidens rendered in natural mineral pigments. Just beyond lies the Mirror Wall, polished so finely with egg white, honey, and lime plaster that it once reflected the king’s stride, now inscribed with poetic verses left by ancient visitors dating back to the eighth century.",
      "At the northern plateau, colossal sculpted lion paws guard the final staircase leading to the summit palace complex. From the top, sweeping 360-degree vistas unfold across unbroken jungle, distant mountain ranges, and the ancient man-made reservoirs (wewas) of Minneriya and Kaudulla, which sustained Sri Lanka’s advanced hydraulic civilization.",
      "Today, Sigiriya invites travelers to step directly into the living tapestry of royal Taprobane. Whether ascending at dawn as golden mist parts over Pidurangala Rock or exploring surrounding village tank ecosystems, the Lion Rock remains an unforgettable monument to human imagination in harmony with nature.",
    ],
    metadata: [
      {
        label: "Region",
        value: "Matale District, Central Cultural Triangle (Elevation: ~349m)",
      },
      {
        label: "Architectural Marvel",
        value: "5th-Century Sky Citadel, Hydraulic Water Gardens & Frescoes",
      },
      {
        label: "Historical Milestone",
        value: "Royal Capital of King Kashyapa I (477–495 AD); UNESCO World Heritage",
      },
      {
        label: "Signature Experience",
        value: "Sunrise summit ascent, Mirror Wall epigraphy & Pidurangala panorama",
      },
    ],
    highlights: ["Sigiriya Rock Fortress", "Water Gardens", "Ancient irrigation", "Frescoes & Mirror Wall"],
  },
  east: {
    id: "east",
    name: "Trincomalee Bay",
    region: "Eastern Coast",
    tagline: "A deep natural harbor framed by reefs and sacred shores.",
    videoUrl: "/videos/regions/trincomalee.mp4",
    thumbnail: "/images/gallery/heritage/Fisherman_1.jpg",
    galleryImages: [
      "/images/regions/trincomalee/1.jpg",
      "/images/regions/trincomalee/2.jpg",
      "/images/regions/trincomalee/3.jpg",
      "/images/regions/trincomalee/4.jpg",
      "/images/regions/trincomalee/5.jpg",
    ],
    summary:
      "Discover the eastern coast's harbor, marine habitats, and layered history of seafaring and pilgrimage.",
    fullNarrative:
      "Trincomalee curves around one of the Indian Ocean's great natural deep-water harbors, a sheltering coast that has drawn sailors and traders for centuries.",
    narrativeParagraphs: [
      "Curving gracefully around one of the world’s finest natural deep-water harbors on Sri Lanka’s sun-kissed eastern seaboard, Trincomalee—historically known as Gokanna—has served for over two millennia as a sacred pilgrimage headland and a coveted maritime crossroads of the Indian Ocean. Here, sheltered turquoise bays meet dramatic rocky promontories and powder-soft white beaches.",
      "Crowning the sheer precipice of Swami Rock, which plunges nearly 130 meters directly into the sea, stands the ancient Thirukoneswaram Kovil. Revered as one of the Pancha Ishwarams dedicated to Lord Shiva, this cliffside sanctuary has drawn devotees and seafarers since antiquity, offering breathtaking views across the harbor where the deep submarine canyon brings marine giants close to shore.",
      "Trincomalee’s coastal waters are a paradise for marine biodiversity. Just off the coast of Nilaveli lies Pigeon Island Marine National Park, ringed by vibrant shallow coral gardens teeming with blacktip reef sharks, hawksbill turtles, and hundreds of reef fish species. Further offshore in the deep canyon, seasonal migrations bring blue whales, sperm whales, and pods of spinner dolphins gliding through calm azure seas.",
      "Along the shoreline, centuries of global maritime history remain visible within Fort Frederick, built in 1624 using stones from ancient temples and subsequently held by Portuguese, Dutch, French, and British forces. Today, spotted deer roam freely beneath banyan trees inside the fort grounds while local outrigger fishermen haul silver catches along Uppuveli and Nilaveli beaches.",
      "From May to October, when the southwest monsoon sweeps the west coast, Trincomalee basks in tranquil sunshine and glass-clear waters, offering travelers an idyllic blend of sacred heritage, reef exploration, and coastal serenity.",
    ],
    metadata: [
      {
        label: "Region",
        value: "Trincomalee District, Eastern Province (Gokanna Bay)",
      },
      {
        label: "Marine & Sacred Core",
        value: "Swami Rock Cliff Temple, Deep Submarine Canyon & Coral Reefs",
      },
      {
        label: "Historical Milestone",
        value: "Ancient Maritime Port & Fort Frederick (Constructed 1624)",
      },
      {
        label: "Signature Experience",
        value: "Pigeon Island reef snorkeling, whale watching & cliffside sunset rituals",
      },
    ],
    highlights: ["Koneswaram Temple", "Trincomalee Harbor", "Pigeon Island reefs", "Nilaveli Coast"],
  },
  kandy: {
    id: "kandy",
    name: "Kandy Cultural Citadel",
    region: "Central Hill Capital",
    tagline: "The last royal capital, sacred relics, and living Kandyan arts.",
    videoUrl: "/videos/regions/kandy.mp4",
    thumbnail: "/images/gallery/heritage/Kandyan_dancer_2.jpg",
    galleryImages: [
      "/images/regions/kandy/1.jpg",
      "/images/regions/kandy/2.jpg",
      "/images/regions/kandy/3.jpg",
      "/images/regions/kandy/4.jpg",
      "/images/regions/kandy/5.jpg",
    ],
    summary:
      "Immerse yourself in the sacred traditions, royal lakefront, and classical performing arts of Sri Lanka’s last kingdom.",
    fullNarrative:
      "Nestled in a misty amphitheater of emerald hills beside the Mahaweli River, Kandy stood as the fiercely independent last royal capital of Sri Lanka until 1815.",
    narrativeParagraphs: [
      "Nestled within a lush valley ring of mist-draped mountains and bisected by the winding Mahaweli River, Kandy—known historically as Senkadagalapura—stands as the sacred cultural capital of Sri Lanka. As the final stronghold of the island’s sovereign monarchy until 1815, this UNESCO World Heritage city preserved indigenous royal traditions, temple architecture, and performing arts against centuries of coastal colonial encroachment.",
      "At the spiritual heart of the city rests the Sri Dalada Maligawa, the Temple of the Sacred Tooth Relic, overlooking the tranquil waters of Kandy Lake. Adorned with intricate woodcarvings, gilded roofs, and fragrant frangipani blossoms, the temple resonates thrice daily with the hypnotic cadence of traditional hewisi drumming and ceremonial offerings.",
      "Each July or August, Kandy becomes the stage for the world-renowned Esala Perahera—one of Asia’s oldest and grandest Buddhist pageants. Illuminated by flickering coconut-shell torches, hundreds of whip-crackers, fire-dancers, classical Ves performers in shimmering silver regalia, and majestically caparisoned tuskers parade through the historic streets in timeless devotion.",
      "Beyond its sacred precincts, Kandy’s emerald hills nurture botanical treasures at the Royal Botanic Gardens of Peradeniya, home to giant Javan fig trees, swaying avenues of royal palms, and over four thousand tropical plant species, alongside the serene Udawattakele Forest Reserve rising behind the royal palace.",
      "For travelers seeking the living soul of Taprobane, Kandy offers an unforgettable convergence of royal history, sacred ritual, artisanal brass and lacquer craft, and highland hospitality.",
    ],
    metadata: [
      {
        label: "Region",
        value: "Kandy District, Central Province (Elevation: ~500m)",
      },
      {
        label: "Sacred & Cultural Core",
        value: "Temple of the Sacred Tooth Relic, Esala Perahera & Classical Ves Dance",
      },
      {
        label: "Historical Milestone",
        value: "Last Royal Capital of the Kandyan Kingdom (1592–1815); UNESCO Site",
      },
      {
        label: "Signature Experience",
        value: "Dawn temple Puja ceremony, Kandy Lake walk & Peradeniya botanical tour",
      },
    ],
    highlights: ["Temple of the Tooth", "Esala Perahera", "Peradeniya Gardens", "Ves Ritual Dance"],
  },
  highlands: {
    id: "highlands",
    name: "Nuwara Eliya Highlands",
    region: "Central Tea Highlands",
    tagline: "Mist-shrouded peaks and the Champagne of Ceylon Teas.",
    videoUrl: "https://res.cloudinary.com/t3ktne8a/video/upload/v1796216433/ceylon_tea.mp4",
    thumbnail: "/images/gallery/heritage/Tea_plucker_1.jpg",
    galleryImages: [
      "/images/regions/highlands/1.jpg",
      "/images/regions/highlands/2.jpg",
      "/images/regions/highlands/3.jpg",
      "/images/regions/highlands/4.jpg",
      "/images/regions/highlands/5.jpg",
    ],
    summary:
      "Ascend over 1,800 meters into Sri Lanka’s emerald tea country, cloud forests, and 19th-century estate heritage.",
    fullNarrative:
      "Perched over 1,800 meters above sea level in Sri Lanka’s central highlands, Nuwara Eliya is the crown jewel of the island’s world-renowned tea industry.",
    narrativeParagraphs: [
      "Perched over 1,800 meters (6,000 feet) above sea level in Sri Lanka’s central highlands, Nuwara Eliya is the crown jewel of the island’s world-renowned tea industry. Often celebrated by connoisseurs as the 'Champagne of Ceylon Teas,' this mist-shrouded region owes its extraordinary character to a unique convergence of history, microclimate, and human craftsmanship.",
      "The story of Ceylon Tea began in 1867, when Scottish planter James Taylor established Sri Lanka’s first commercial tea plantation on 19 acres at the Loolecondera Estate. Following the devastating coffee leaf rust (Hemileia vastatrix) that wiped out the island’s coffee industry in the 1870s, planters turned to Camellia sinensis, transforming the rugged mountain slopes into manicured carpets of emerald green.",
      "Nuwara Eliya’s high-grown terroir provides the ideal conditions for cultivating tea of unmatched delicacy. Cool mountain temperatures, drifting morning mists, and seasonal monsoon rains slow the growth of the tea bushes, concentrating complex aromatic compounds within the leaves. When brewed, these leaves yield a luminous golden-amber liquor prized globally for its brisk, floral fragrance and refined flavor profile.",
      "At the heart of this enduring legacy is the Malaiyaha Tamil community. For generations, skilled women tea pluckers have traversed the steep, dew-laden ridges at dawn, hand-picking only the tenderest 'two leaves and a bud' into traditional woven baskets. This meticulous selective harvesting, paired with time-honored withering, rolling, and oxidation techniques inside historic 19th-century colonial-era factories, preserves the artisanal integrity of every batch.",
      "Today, certified under the prestigious Sri Lankan Lion Logo—a global guarantee of 100% pure Sri Lankan origin and quality—Ceylon Tea stands as both an economic pillar and a living cultural heritage, sustained through regenerative agriculture and harmony with the island's mountain ecosystems.",
    ],
    metadata: [
      {
        label: "Region",
        value: "Nuwara Eliya District, Central Province (Elevation: >1,800m)",
      },
      {
        label: "Botanical Species",
        value: "Camellia sinensis (High-Grown Orthodox Single-Origin)",
      },
      {
        label: "Historical Milestone",
        value: "Commercial inception in 1867 by James Taylor at Loolecondera",
      },
      {
        label: "Signature Profile",
        value: "Luminous golden liquor with a delicate, crisp floral aroma",
      },
    ],
    highlights: ["High-Grown Ceylon Tea", "Horton Plains", "19th-Century Estates", "Two Leaves & A Bud"],
  },
  west: {
    id: "west",
    name: "Colombo & Coast",
    region: "Western Heritage",
    tagline: "The island's maritime gateway, always in motion.",
    videoUrl: "/videos/regions/colombo.mp4",
    thumbnail: "/images/gallery/heritage/Fisherman_1.jpg",
    galleryImages: [
      "/images/regions/colombo/1.jpg",
      "/images/regions/colombo/2.jpg",
      "/images/regions/colombo/3.jpg",
      "/images/regions/colombo/4.jpg",
      "/images/regions/colombo/5.jpg",
    ],
    summary:
      "Follow Colombo's evolution from historic port city to modern capital along a vibrant western shoreline.",
    fullNarrative:
      "Colombo's story begins with its harbor: a meeting point for Indian Ocean trade long before the city became Sri Lanka's commercial capital.",
    narrativeParagraphs: [
      "Where the Kelani River meets the rhythmic surf of the Indian Ocean, Colombo rises as Sri Lanka’s vibrant commercial capital and historic maritime gateway. Long before modern skyscrapers pierced its tropical skyline, Arab, Persian, Chinese, and Roman traders anchored in its sheltered bay, drawn by the island’s legendary cinnamon, gemstones, pearls, and elephants.",
      "Four centuries of European maritime rivalry left an extraordinary architectural palimpsest across Colombo Fort and Pettah. Grand neoclassical colonnades, Dutch-period warehouses, and Victorian clock towers stand side by side with the candy-striped Jami Ul-Alfar Red Mosque, ancient Hindu kovils, and tranquil Buddhist sanctuaries like Gangaramaya Temple on Beira Lake.",
      "Along the western oceanfront, Galle Face Green stretches as a breezy coastal promenade where Colombo’s multicultural spirit comes alive at dusk—families flying kites, street vendors sizzling spiced prawn wade, and golden sunsets melting into the horizon beside the historic Galle Face Hotel, welcoming travelers since 1864.",
      "Beyond the bustling metropolis, the western coastline unfolds southward through golden beaches, lagoon estuaries, and architectural masterpieces inspired by Sri Lanka’s renowned tropical modernist movement, pioneered by Geoffrey Bawa—where indoor spaces dissolve seamlessly into lush courtyard gardens and ocean breezes.",
      "Today, Colombo serves as both an energetic cultural overture to Sri Lanka and a destination in its own right, inviting travelers to savor world-class contemporary dining, curated art galleries, heritage walks, and warm island hospitality.",
    ],
    metadata: [
      {
        label: "Region",
        value: "Colombo & Western Coastal Belt, Western Province",
      },
      {
        label: "Urban & Cultural Core",
        value: "Historic Spice Port, Colonial Architecture & Tropical Modernism",
      },
      {
        label: "Historical Milestone",
        value: "Ancient Indian Ocean Entrepôt; Maritime Capital since 16th Century",
      },
      {
        label: "Signature Experience",
        value: "Heritage Fort walking tours, Galle Face sunset & Geoffrey Bawa estates",
      },
    ],
    highlights: ["Colombo Fort", "Galle Face Green", "Historic port heritage", "Gangaramaya Temple"],
  },
  sinharaja: {
    id: "sinharaja",
    name: "Sinharaja Rainforest",
    region: "Sabaragamuwa Wet-Zone",
    tagline: "Ancient Gondwana canopy and primeval endemic life.",
    videoUrl: "https://res.cloudinary.com/t3ktne8a/video/upload/v1796216677/sinharaja_2.mp4",
    thumbnail: "/images/gallery/wildlife/Bird_2.jpg",
    galleryImages: [
      "/images/regions/sinharaja/1.jpg",
      "/images/regions/sinharaja/2.jpg",
      "/images/regions/sinharaja/3.jpg",
      "/images/regions/sinharaja/4.jpg",
      "/images/regions/sinharaja/5.jpg",
    ],
    summary:
      "Step beneath Sri Lanka’s last remaining primary tropical rainforest—a UNESCO Biosphere Reserve alive with endemic wonders.",
    fullNarrative:
      "Beneath the dense, living canopy of Sri Lanka’s last remaining virgin tropical rainforest lies a biodiversity sanctuary untouched for millennia.",
    narrativeParagraphs: [
      "Shrouded in perpetual emerald mist along the southwestern wet zone of Sri Lanka, the Sinharaja Forest Reserve—literally translated as the 'Kingdom of the Lion'—is the island’s last viable expanse of primary tropical lowland rainforest. Designated a UNESCO Biosphere Reserve and World Heritage Site, this ancient ecosystem preserves living botanical lineages dating back to the prehistoric supercontinent of Gondwana.",
      "Towering dipterocarp giants soar over 45 meters into the sky, forming a multi-tiered cathedral of foliage draped in epiphytic orchids, giant lianas, and luminous mosses. Crystal-clear mountain streams cascade over mossy boulders, feeding the headwaters of the Gin and Kalu rivers while sustaining a microclimate of extraordinary humidity and biological richness.",
      "Sinharaja is an unrivaled sanctuary for endemism: over 60% of its trees and more than half of Sri Lanka’s endemic mammals, butterflies, amphibians, and reptiles thrive within its borders. Above the forest floor, the air echoes with the melodic calls of the vibrant Sri Lanka Blue Magpie, red-faced malkoha, and green-billed coucal moving in extraordinary mixed-species foraging flocks.",
      "Along secluded mossy trails, keen-eyed naturalists encounter purple-faced leaf monkeys leaping through the high canopy, kangaroo lizards camouflaged on tree trunks, and the elusive rainforest leopard prowling silently through the undergrowth.",
      "Walking beneath Sinharaja’s primeval canopy is an immersive sensory awakening—a rare privilege to witness Earth’s evolutionary artistry untouched by time, guided by local conservationists dedicated to protecting this living emerald ark.",
    ],
    metadata: [
      {
        label: "Region",
        value: "Sabaragamuwa & Southern Provinces (Elevation: 300m–1,170m)",
      },
      {
        label: "Biodiversity Core",
        value: "Primary Gondwana Rainforest; >60% Endemic Flora & Mixed Bird Flocks",
      },
      {
        label: "Conservation Milestone",
        value: "UNESCO Biosphere Reserve (1978) & World Heritage Site (1988)",
      },
      {
        label: "Signature Experience",
        value: "Guided canopy treks, endemic avian tracking & waterfall stream trails",
      },
    ],
    highlights: ["UNESCO Virgin Canopy", "Sri Lanka Blue Magpie", "Gondwana Flora", "Mixed Bird Flocks"],
  },
  galle: {
    id: "galle",
    name: "Galle Dutch Fort",
    region: "Southern Maritime Heritage",
    tagline: "Coral ramparts, cobblestone lanes, and Indian Ocean horizons.",
    videoUrl: "/videos/regions/galle.mp4",
    thumbnail: "/images/gallery/heritage/Fisherman_1.jpg",
    galleryImages: [
      "/images/regions/galle/1.jpg",
      "/images/regions/galle/2.jpg",
      "/images/regions/galle/3.jpg",
      "/images/regions/galle/4.jpg",
      "/images/regions/galle/5.jpg",
    ],
    summary:
      "Wander the living 17th-century fortified peninsula where European maritime architecture meets southern Sri Lankan warmth.",
    fullNarrative:
      "Jutting dramatically into the Indian Ocean on Sri Lanka’s southern coast, Galle Dutch Fort is the finest surviving fortified city built by Europeans in South and Southeast Asia.",
    narrativeParagraphs: [
      "Jutting dramatically into the sapphire expanse of the Indian Ocean along Sri Lanka’s sun-drenched southern coast, Galle Dutch Fort stands as the finest surviving fortified city built by Europeans in South and Southeast Asia. Recognized as a UNESCO World Heritage Site, this living walled peninsula weaves together over four centuries of global maritime exchange, tropical architecture, and vibrant coastal life.",
      "Known to ancient Arab, Greek, and Chinese mariners as a bustling spice and gemstone port—and identified by scholars with the biblical port of Tarshish—Galle was first fortified by the Portuguese in 1588 before being extensively rebuilt in coral and granite by the Dutch East India Company (VOC) from 1649 onward.",
      "Inside its massive sea-facing bastions—Utrecht, Flag Rock, and Triton—a grid of quiet cobblestone lanes reveals red-tiled Dutch villas with pillared verandas, centuries-old churches, the iconic white Galle Lighthouse framed by swaying palms, and an ingenious 17th-century subterranean brick sewer system flushed twice daily by the ocean tides.",
      "Just beyond the ramparts along the southern reef coast of Ahangama and Weligama, traditional stilt fishermen (Ritipanna) balance gracefully upon weathered wooden poles planted in the surf at dawn, continuing a poetic coastal livelihood passed down through generations.",
      "Today, Galle Fort thrives as an enchanting haven of boutique heritage mansions, artisan ateliers, gem galleries, and oceanfront cafes—inviting travelers to stroll the ramparts at sunset as waves crash against ancient coral stone.",
    ],
    metadata: [
      {
        label: "Region",
        value: "Galle Peninsula & Southern Reef Coast, Southern Province",
      },
      {
        label: "Architectural Core",
        value: "17th-Century Dutch Coral-Granite Ramparts, Lighthouse & VOC Villas",
      },
      {
        label: "Historical Milestone",
        value: "Portuguese Fort (1588), Dutch Citadel (1649) & UNESCO World Heritage",
      },
      {
        label: "Signature Experience",
        value: "Sunset rampart promenade, heritage mansion stays & stilt fishing coast",
      },
    ],
    highlights: ["Galle Fort Ramparts", "Galle Lighthouse", "Dutch Colonial Villas", "Ritipanna Stilt Fishers"],
  },
  south: {
    id: "south",
    name: "Yala National Park",
    region: "Southern Wilderness",
    tagline: "A mosaic of dry forest, lagoons, and wild coastline.",
    videoUrl: "/videos/regions/yala.mp4",
    thumbnail: "/images/gallery/wildlife/Leopard_resting_2.jpg",
    galleryImages: [
      "/images/regions/yala/1.jpg",
      "/images/regions/yala/2.jpg",
      "/images/regions/yala/3.jpg",
      "/images/regions/yala/4.jpg",
      "/images/regions/yala/5.jpg",
    ],
    summary:
      "Enter a protected southern landscape where wildlife, seasonal wetlands, and the Indian Ocean converge.",
    fullNarrative:
      "Yala's protected landscapes extend from thorn scrub and dry monsoon forest to freshwater tanks, lagoons, and an exposed Indian Ocean shore.",
    narrativeParagraphs: [
      "Stretching across nearly 979 square kilometers along Sri Lanka’s southeastern coast where dry monsoon forest meets the roaring Indian Ocean, Yala National Park is the island’s premier wildlife sanctuary. Renowned globally for harboring one of the highest densities of wild leopards on Earth, this ancient wilderness owes its extraordinary biodiversity to a dramatic convergence of coastal lagoons, granite outcrops, thorn scrub, and historic man-made reservoirs.",
      "The heritage of Yala reaches back over two millennia to the ancient Ruhuna Kingdom. Long before its designation as a wildlife reserve in 1900 and its elevation to a National Park in 1938, these lands sustained thriving agrarian civilizations. Scattered deep within the forest canopy lie the moss-covered ruins of Sithulpawwa and Magul Maha Viharaya, alongside intricate stone-lined irrigation tanks (wewas) that still quench the thirst of wildlife during the parched dry season.",
      "Yala’s diverse habitats create an unrivaled theater of natural life. From February to July, receding waters concentrate herds of Asian elephants, sloth bears, spotted deer, and mugger crocodiles around shrinking watering holes. Above the open grasslands and brackish estuaries, over 215 resident and migratory bird species—including painted storks, black-necked storks, and crested serpent eagles—soar across the golden coastal light.",
      "At the apex of this ecosystem rules Panthera pardus kotiya, the endemic Sri Lankan leopard. Free from competition with larger predators like tigers or lions, Yala’s leopards have evolved into confident, diurnal hunters frequently observed resting atop sun-warmed gneiss boulders or striding silently along dusty jungle tracks at dawn and dusk.",
      "Today, Yala stands as both a flagship of Sri Lankan conservation and an unforgettable pilgrimage for discerning travelers. Guided by seasoned naturalists who read the subtle alarm calls of langurs and peacocks, every expedition into Yala offers an intimate, unscripted encounter with the raw majesty of untamed Taprobane.",
    ],
    metadata: [
      {
        label: "Region",
        value: "Hambantota & Monaragala Districts, Southern & Uva Provinces (979 km²)",
      },
      {
        label: "Keystone Species",
        value: "Panthera pardus kotiya (Endemic Sri Lankan Leopard) & Elephas maximus",
      },
      {
        label: "Historical Milestone",
        value: "Designated Wildlife Sanctuary in 1900; National Park in 1938 (Ancient Ruhuna)",
      },
      {
        label: "Signature Experience",
        value: "Dawn & dusk granite outcrop leopard tracking and coastal lagoon safaris",
      },
    ],
    highlights: ["Sri Lankan leopard", "Patanangala coastline", "Seasonal lagoons", "Sithulpawwa ruins"],
  },
};

// 1. Featured Documentaries & AI Video Stories
export const FEATURED_STORIES: StoryItem[] = [
  // Episode 1: Sinharaja Rainforest
  {
    id: "sinharaja-canopy",
    regionId: "sinharaja",
    title: "Sinharaja: The Primeval Mist",
    subtitle: "Untamed Wet-Zone Canopy & Endemic Wilds",
    category: "AI CINEMATIC DOCUMENTARY",
    tag: "EPISODE 01",
    duration: "3m 45s",
    summary:
      "A deep cinematic journey through the ancient unbroken canopy of Sinharaja, uncovering primeval giants and elusive endemic wonders.",
    description:
      "Beneath the dense, living canopy of Sri Lanka’s last remaining virgin tropical rainforest lies a biodiversity sanctuary untouched for millennia. From the calls of the Sri Lanka Blue Magpie to the silent prowl of the rainforest leopard, Sinharaja stands as a living testament to primeval Gondwana nature.",
    narrativeParagraphs: [
      "Beneath the dense, living canopy of Sri Lanka’s last remaining virgin tropical rainforest lies a biodiversity sanctuary untouched for millennia. Recognized as a UNESCO Biosphere Reserve and World Heritage Site, the Sinharaja Forest Reserve—literally translated as the 'Kingdom of the Lion'—preserves living botanical lineages dating back to the prehistoric supercontinent of Gondwana.",
      "Towering dipterocarp giants soar over 45 meters into the sky, forming a multi-tiered cathedral of foliage draped in epiphytic orchids, giant lianas, and luminous mosses. Crystal-clear mountain streams cascade over mossy boulders, feeding the headwaters of the Gin and Kalu rivers while sustaining a microclimate of extraordinary humidity and biological richness.",
      "Sinharaja is an unrivaled sanctuary for endemism: over 60% of its trees and more than half of Sri Lanka’s endemic mammals, butterflies, amphibians, and reptiles thrive within its borders. Above the forest floor, the air echoes with the melodic calls of the vibrant Sri Lanka Blue Magpie, red-faced malkoha, and green-billed coucal moving in extraordinary mixed-species foraging flocks.",
      "Along secluded mossy trails, keen-eyed naturalists encounter purple-faced leaf monkeys leaping through the high canopy, kangaroo lizards camouflaged on tree trunks, and the elusive rainforest leopard prowling silently through the undergrowth.",
      "Produced using generative AI cinematography and immersive spatial sound design, this episode invites viewers and travelers alike to step beneath Sinharaja’s primeval mist—a living emerald ark where Earth’s evolutionary artistry endures untouched by time.",
    ],
    highlights: ["UNESCO Virgin Canopy", "Sri Lanka Blue Magpie", "Gondwana Flora", "Mixed Bird Flocks"],
    thumbnail: "/images/gallery/wildlife/Bird_2.jpg",
    videoUrl: "https://res.cloudinary.com/t3ktne8a/video/upload/v1796216596/sinharaja_1.mp4",
    isVideoLocal: true,
    galleryImages: [
      "/images/regions/sinharaja/1.jpg",
      "/images/regions/sinharaja/2.jpg",
      "/images/regions/sinharaja/3.jpg",
      "/images/regions/sinharaja/4.jpg",
      "/images/regions/sinharaja/5.jpg",
    ],
    metrics: {
      duration: "3m 45s",
      filmedWith: "Generative AI + DaVinci Resolve",
      resolution: "4K UHD Master",
    },
  },

  // Episode 2: Pure Ceylon Tea
  {
    id: "ceylon-tea-legacy",
    regionId: "highlands",
    title: "Ceylon Tea: The Liquid Gold",
    subtitle: "Highland Mist, Handcrafted Terroir & Heritage",
    category: "CULTURAL DOCUMENTARY",
    tag: "EPISODE 02",
    duration: "4m 15s",
    summary:
      "Discover the art behind the world’s finest orthodox black tea, hand-plucked amidst the cool emerald hills and mist-laden estates.",
    description:
      "Revered across the globe as the benchmark of premium orthodox tea, Pure Ceylon Tea owes its unmatched character to the mist-covered peaks and microclimates of Sri Lanka’s central massif. Each two leaves and a bud are harvested with generational mastery, producing a golden liquor celebrated worldwide for its unparalleled aroma, bright citrus briskness, and ethical single-origin purity.",
    narrativeParagraphs: [
      "Perched over 1,800 meters (6,000 feet) above sea level in Sri Lanka’s central highlands, Nuwara Eliya is the crown jewel of the island’s world-renowned tea industry. Often celebrated by connoisseurs as the 'Champagne of Ceylon Teas,' this mist-shrouded region owes its extraordinary character to a unique convergence of history, microclimate, and human craftsmanship.",
      "The story of Ceylon Tea began in 1867, when Scottish planter James Taylor established Sri Lanka’s first commercial tea plantation on 19 acres at the Loolecondera Estate. Following the devastating coffee leaf rust (Hemileia vastatrix) that wiped out the island’s coffee industry in the 1870s, planters turned to Camellia sinensis, transforming the rugged mountain slopes into manicured carpets of emerald green.",
      "Nuwara Eliya’s high-grown terroir provides the ideal conditions for cultivating tea of unmatched delicacy. Cool mountain temperatures, drifting morning mists, and seasonal monsoon rains slow the growth of the tea bushes, concentrating complex aromatic compounds within the leaves. When brewed, these leaves yield a luminous golden-amber liquor prized globally for its brisk, floral fragrance and refined flavor profile.",
      "At the heart of this enduring legacy is the Malaiyaha Tamil community. For generations, skilled women tea pluckers have traversed the steep, dew-laden ridges at dawn, hand-picking only the tenderest 'two leaves and a bud' into traditional woven baskets. This meticulous selective harvesting, paired with time-honored withering, rolling, and oxidation techniques inside historic 19th-century colonial-era factories, preserves the artisanal integrity of every batch.",
      "Today, certified under the prestigious Sri Lankan Lion Logo—a global guarantee of 100% pure Sri Lankan origin and quality—Ceylon Tea stands as both an economic pillar and a living cultural heritage, sustained through regenerative agriculture and harmony with the island's mountain ecosystems.",
    ],
    highlights: ["High-Grown Ceylon Tea", "1867 James Taylor Legacy", "Two Leaves & A Bud", "Lion Logo Certified"],
    thumbnail: "/images/gallery/heritage/Tea_plucker_1.jpg",
    videoUrl: "https://res.cloudinary.com/t3ktne8a/video/upload/v1796216433/ceylon_tea.mp4",
    isVideoLocal: true,
    galleryImages: [
      "/images/regions/highlands/1.jpg",
      "/images/regions/highlands/2.jpg",
      "/images/regions/highlands/3.jpg",
      "/images/regions/highlands/4.jpg",
      "/images/regions/highlands/5.jpg",
    ],
    metrics: {
      duration: "4m 15s",
      filmedWith: "Veo 3 AI + ElevenLabs Voice",
      resolution: "4K UHD Master",
    },
  },

  // Episode 3: True Ceylon Cinnamon & Sacred Spices
  {
    id: "ceylon-spices-legacy",
    regionId: "galle",
    title: "Ceylon Cinnamon: The Golden Bark",
    subtitle: "The Maritime Silk Route & Sacred Spices",
    category: "HERITAGE DOCUMENTARY",
    tag: "EPISODE 03",
    duration: "3m 30s",
    summary:
      "The ancient aromatic odyssey of True Cinnamon (Cinnamomum verum) and island spices that captivated global maritime explorers.",
    description:
      "Prized by ancient Egyptian pharaohs, Roman emperors, and European seafaring empires, True Ceylon Cinnamon (Cinnamomum zeylanicum) is indigenous exclusively to the fertile coastal lowlands and riverine valleys of Sri Lanka. Handcrafted into delicate, fragrant quills alongside cardamom, cloves, and black pepper, these island spices continue to shape the world’s most coveted gastronomic and medicinal legacies.",
    narrativeParagraphs: [
      "Prized by ancient Egyptian pharaohs, Roman emperors, and European seafaring empires, True Ceylon Cinnamon (Cinnamomum verum) is indigenous exclusively to the fertile coastal lowlands and riverine valleys of southern and western Sri Lanka. For over three millennia, the quest for this delicate, sweet-scented inner bark shaped global maritime trade routes and drew explorers across the Indian Ocean to the shores of ancient Taprobane.",
      "Unlike common cassia bark produced elsewhere in the world, authentic Ceylon Cinnamon is paper-thin, ultra-low in coumarin, and celebrated by master chefs and herbalists for its complex citrus-floral sweetness and warm, subtle spice.",
      "The transformation of wild cinnamon shoots into golden quills remains an unbroken artisanal craft passed down across generations in southern coastal villages near Galle and Matara. At dawn, master cinnamon peelers harvest slender stems, gently rub the bark with brass rods to loosen the outer layer, and hand-roll multiple paper-thin inner strips into tight, cigar-like quills cured in shaded lofts.",
      "Alongside cinnamon, Sri Lanka’s shaded spice gardens nurture emerald pods of green cardamom, sun-dried cloves, aromatic nutmeg, and bold black pepper—forming a living botanical heritage where sustainable agroforestry thrives in harmony with tropical biodiversity.",
      "Through cinematic visual storytelling, this episode celebrates the craftsmanship, maritime history, and sensory richness of Sri Lanka’s spice legacy—inviting travelers to walk the coastal cinnamon estates and historic port of Galle where this golden trade changed world history.",
    ],
    highlights: ["Cinnamomum verum", "Artisanal Quill Peeling", "Maritime Silk Route", "Southern Spice Estates"],
    thumbnail: "/images/gallery/heritage/Fisherman_1.jpg",
    videoUrl: "/videos/ceylon_spices.mp4",
    isVideoLocal: true,
    galleryImages: [
      "/images/regions/galle/1.jpg",
      "/images/regions/galle/2.jpg",
      "/images/regions/galle/3.jpg",
      "/images/regions/galle/4.jpg",
      "/images/regions/galle/5.jpg",
    ],
    metrics: {
      duration: "3m 30s",
      filmedWith: "Generative AI + Soundscapes",
      resolution: "4K UHD Master",
    },
  },
];

export const STORIES_DATA = FEATURED_STORIES;

// 2. High-Resolution Stills Gallery Items
export const GALLERY_ITEMS: GalleryItem[] = [
  // Wildlife Gallery
  {
    id: "wildlife-01",
    title: "Endemic Avian Beauty",
    category: "wildlife",
    location: "Sinharaja Rainforest",
    src: "/images/gallery/wildlife/Bird_2.jpg",
    description: "Vibrant plumage and delicate wing details captured within the virgin canopy.",
  },
  {
    id: "wildlife-02",
    title: "The Solitary Giant",
    category: "wildlife",
    location: "Udawalawe Scrublands",
    src: "/images/gallery/wildlife/Elephant_2.jpg",
    description: "A mature bull elephant navigating the open grasslands at golden hour.",
  },
  {
    id: "wildlife-03",
    title: "The Gathering Herd",
    category: "wildlife",
    location: "Minneriya Reservoir",
    src: "/images/gallery/wildlife/Elephant_herds_2.jpg",
    description: "Gentle giants congregating along the lush shores of the ancient irrigation tank.",
  },
  {
    id: "wildlife-04",
    title: "Leopard in Repose",
    category: "wildlife",
    location: "Yala National Park",
    src: "/images/gallery/wildlife/Leopard_resting_2.jpg",
    description: "An apex predator resting atop the sun-warmed granite boulders of the southern scrub.",
  },

  // Heritage Gallery
  {
    id: "heritage-01",
    title: "Dawn Ritual of Ritipanna",
    category: "heritage",
    location: "Ahangama Reef Coast",
    src: "/images/gallery/heritage/Fisherman_1.jpg",
    description: "Traditional stilt fishermen balanced on wooden crossbars against morning ocean waves.",
  },
  {
    id: "heritage-02",
    title: "The Ves Ritual Dance",
    category: "heritage",
    location: "Kandy Cultural Citadel",
    src: "/images/gallery/heritage/Kandyan_dancer_2.jpg",
    description: "Dynamic percussion rhythm and shimmering brass regalia of classical sacred dancers.",
  },
  {
    id: "heritage-03",
    title: "Highland Tea Artisan",
    category: "heritage",
    location: "Nuwara Eliya Slopes",
    src: "/images/gallery/heritage/Tea_plucker_1.jpg",
    description: "Careful harvesting of golden pekoe leaves across emerald mist-wrapped terraces.",
  },
];