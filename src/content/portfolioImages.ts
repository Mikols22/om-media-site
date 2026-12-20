import { getAssetUrl } from "@/lib/assets";

// Image lists per category, rendered by the shared IndustryPage template
// (/portfolio/[slug], /hospitality, /golf) and used for /work and ContactFlow.
export const portfolioImages: Record<string, string[]> = {
  "real-estate": Array.from(
    { length: 27 },
    (_, i) =>
      `/images/portfolio/real-estate/real-estate-${String(i + 1).padStart(2, "0")}.jpg`,
  ),
  // B2-hosted (Galleries/interior-design/) — see INTERIOR_DESIGN_FILES below
  // for the file list and per-image alt text. Replaces the single
  // outside-interiors-1.jpg placeholder this category ran on.
  "interior-design": [],
  // B2-hosted (Galleries/architecture/) — replaces the old single
  // placeholder image entirely.
  architecture: Array.from({ length: 22 }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return getAssetUrl(
      `Galleries/architecture/architecture-${num}.jpg`,
      `/images/portfolio/architecture/architecture-${num}.jpg`,
    );
  }),
  lifestyle: ["/images/lifestyle-place-holder.jpg"],
  commercial: ["/images/silverstein-properties.jpg"],
  events: [],
  // Project photos already on B2 — see COMMUNITIES_FILES below.
  "communities-multi-family": [],
  // B2-hosted (Galleries/hospitality/) — see HOSPITALITY_FILES below for the
  // file list and per-image alt text (portfolioImageAlts.hospitality).
  hospitality: [],
  // B2-hosted (Galleries/food-and-bev/) — see FOOD_AND_BEV_FILES below for
  // the file list and per-image alt text (portfolioImageAlts["food-and-bev"]).
  "food-and-bev": [],
  // B2-hosted (Galleries/golf-courses/) — see GOLF_FILES below for the file
  // list and per-image alt text (portfolioImageAlts["golf-courses"]).
  "golf-courses": [],
  headshots: Array.from(
    { length: 15 },
    (_, i) => `/images/portfolio/headshots/larken-${String(i + 1).padStart(2, "0")}.jpg`,
  ),
};

// Hospitality filenames are irregular (real camera exports + descriptive
// names, not a sequential pattern) and need real per-image alt text rather
// than a generic "base string + index" — see portfolioImageAlts below and
// PortfolioGallery's alt prop, which accepts a per-image array for exactly
// this case. Of the 47 files actually in the bucket, 3 are excluded here:
// the three Fairmount images exist twice (once as .webp, once as a
// " copy.jpg" duplicate) — kept the .webp versions, smaller and without the
// stray "copy" in the name.
const HOSPITALITY_FILES: { file: string; alt: string }[] = [
  { file: "DJI_20240422115219_0003_D.jpg", alt: "Aerial drone photography of a hotel or resort property 1" },
  { file: "DJI_20240422115712_0013_D.jpg", alt: "Aerial drone photography of a hotel or resort property 2" },
  { file: "DJI_20240422120420_0027_D-Edit.jpg", alt: "Aerial drone photography of a hotel or resort property 3" },
  { file: "DJI_20240817064956_0321_D.jpg", alt: "Aerial drone photography of a hotel or resort property 4" },
  { file: "DJI_20240817074811_0334_D-2.jpg", alt: "Aerial drone photography of a hotel or resort property 5" },
  { file: "DJI_20240822082637_0447_D 2.jpg", alt: "Aerial drone photography of a hotel or resort property 6" },
  { file: "DJI_20240822121830_0261_D.jpg", alt: "Aerial drone photography of a hotel or resort property 7" },
  { file: "DJI_20240822191532_0303_D.jpg", alt: "Aerial drone photography of a hotel or resort property 8" },
  { file: "DSC00979.jpg", alt: "Hotel and resort interior photography by OM Media 1" },
  { file: "DSC00982.jpg", alt: "Hotel and resort interior photography by OM Media 2" },
  { file: "DSC00990.jpg", alt: "Hotel and resort interior photography by OM Media 3" },
  { file: "DSC01255.jpg", alt: "Hotel and resort interior photography by OM Media 4" },
  { file: "DSC01447.jpg", alt: "Hotel and resort interior photography by OM Media 5" },
  { file: "DSC01518.jpg", alt: "Hotel and resort interior photography by OM Media 6" },
  { file: "DSC01585-Edit.jpg", alt: "Hotel and resort interior photography by OM Media 7" },
  { file: "DSC01605.jpg", alt: "Hotel and resort interior photography by OM Media 8" },
  { file: "DSC01645.jpg", alt: "Hotel and resort interior photography by OM Media 9" },
  { file: "DSC01974.jpg", alt: "Hotel and resort interior photography by OM Media 10" },
  { file: "DSC02048.jpg", alt: "Hotel and resort interior photography by OM Media 11" },
  { file: "DSC02276.jpg", alt: "Hotel and resort interior photography by OM Media 12" },
  { file: "DSC02444.jpg", alt: "Hotel and resort interior photography by OM Media 13" },
  { file: "DSC02537.jpg", alt: "Hotel and resort interior photography by OM Media 14" },
  { file: "DSC02683.jpg", alt: "Hotel and resort interior photography by OM Media 15" },
  { file: "DSC02745.jpg", alt: "Hotel and resort interior photography by OM Media 16" },
  { file: "DSC02823.jpg", alt: "Hotel and resort interior photography by OM Media 17" },
  { file: "breckenridge-2.jpg", alt: "Mountain resort exterior in Breckenridge, Colorado" },
  { file: "breckenridge.jpg", alt: "Resort lodging in Breckenridge, Colorado at dusk" },
  { file: "city.jpg", alt: "Downtown hotel exterior in an urban setting" },
  { file: "conf 5.jpg", alt: "Hotel conference and event space set for a meeting" },
  { file: "costa-rica-1.jpg", alt: "Resort grounds and tropical landscaping in Costa Rica" },
  { file: "costa-rica-2.jpg", alt: "Open-air resort architecture in Costa Rica" },
  { file: "costa-rica-3.jpg", alt: "Poolside amenity area at a Costa Rica resort" },
  { file: "costa-rica-4.JPEG", alt: "Coastal resort setting in Costa Rica" },
  { file: "fairmount-country-club-bar-2.webp", alt: "Clubhouse bar at Fairmount Country Club" },
  { file: "fairmount-country-club-bar.webp", alt: "Bar and lounge seating at Fairmount Country Club" },
  {
    file: "fairmount-country-club-dining-room.webp",
    alt: "Fairmount Country Club dining room",
  },
  { file: "hilton-tempo-bar.jpg", alt: "Bar interior at the Hilton Tempo" },
  { file: "hilton-tempo-rooftop.jpg", alt: "Rooftop terrace at the Hilton Tempo" },
  { file: "lunch.jpg", alt: "Plated lunch service photographed for a hospitality client" },
  { file: "mason-cottage-bar.jpg", alt: "Bar at The Mason Cottage boutique inn" },
  { file: "mason-cottage-lobby.jpg", alt: "Lobby and sitting room at The Mason Cottage" },
  { file: "mason-cottage-tub.jpg", alt: "Guest bathroom with a soaking tub at The Mason Cottage" },
  { file: "mirival-bourbon.jpg", alt: "Bourbon service detail at Mirival Resort" },
  { file: "mirival-resort-lexus.jpg", alt: "Resort entrance and arrival experience at Mirival Resort" },
];

// Food & beverage. Shot for restaurant and hospitality clients; these are
// the web-sized exports (3840px long edge) — the camera originals live in
// public/images/portfolio/food-and-bev/_originals/, which is gitignored.
// Five of the originals were 9504px wide, over Vercel's 8192px cap for
// source images, so they would have failed to optimize in production.
const FOOD_AND_BEV_FILES: { file: string; alt: string }[] = [
  { file: "food-and-bev-01.jpg", alt: "Glazed salmon fillet with sesame seeds, bok choy, and steamed rice plated for a restaurant menu" },
  { file: "food-and-bev-02.jpg", alt: "Overhead shot of guests raising drinks over a table of shared appetizers" },
  { file: "food-and-bev-03.jpg", alt: "Pappardelle with bolognese ragu and fresh parsley" },
  { file: "food-and-bev-04.jpg", alt: "Gnocchi in tomato sauce with braised meat and a rosemary sprig" },
  { file: "food-and-bev-05.jpg", alt: "Bacon cheeseburger on a brioche bun with hand-cut fries and a pickle spear" },
  { file: "food-and-bev-06.jpg", alt: "Steak with peppercorn cream sauce and a crispy onion garnish on a branded plate" },
  { file: "food-and-bev-07.jpg", alt: "Breaded fillets in a creamy tomato sauce, plated and garnished with parsley" },
  { file: "food-and-bev-08.jpg", alt: "Linguine with littleneck clams and shrimp in a white bowl" },
  { file: "food-and-bev-09.jpg", alt: "Sushi rolls plated with pickled ginger, wasabi, and a carved vegetable garnish" },
  { file: "food-and-bev-10.jpg", alt: "Roasted half chicken with grilled zucchini, squash, and asparagus in pan jus" },
  { file: "food-and-bev-11.jpg", alt: "Meatballs in marinara served in an oval dish with grilled garlic bread" },
  { file: "food-and-bev-12.jpg", alt: "Chicken in pan sauce with fresh sage, sauteed spinach, and fresh mozzarella" },
  { file: "food-and-bev-13.jpg", alt: "Filet mignon with mushroom demi-glace, roasted baby potatoes, and spinach" },
  { file: "food-and-bev-14.jpg", alt: "Frisee salad with shaved radish and cheese in a wide white bowl" },
  { file: "food-and-bev-15.jpg", alt: "Frozen cocktail garnished with star anise, photographed for a bar menu" },
];

portfolioImages["food-and-bev"] = FOOD_AND_BEV_FILES.map(({ file }) =>
  getAssetUrl(`Galleries/food-and-bev/${file}`, `/images/portfolio/food-and-bev/${file}`),
);

// Golf: four clubs, shot across course, clubhouse, and amenities. Ordered
// club by club rather than by filename so the full gallery reads as three
// bodies of work instead of an alphabetical shuffle. Web-sized exports
// (3840px long edge); camera originals are in the gitignored _originals/.
const GOLF_FILES: { file: string; alt: string }[] = [
  // Look Away Golf Club — aerial course coverage, hole by hole
  { file: "lookaway-hole-18.jpg", alt: "Aerial of the 18th fairway and bunkering at Look Away Golf Club at sunrise" },
  { file: "lookaway-hole-12.jpg", alt: "Elevated view of the 12th green and bunkers at Look Away Golf Club in autumn" },
  { file: "lookaway-hole-11.jpg", alt: "The 11th green framed by fall foliage at Look Away Golf Club" },
  { file: "lookaway-hole-17.jpg", alt: "Overhead drone view of the 17th green and sand bunkers at Look Away Golf Club" },
  { file: "lookaway-hole-3a.jpg", alt: "Aerial of the 3rd green complex at Look Away Golf Club in golden evening light" },
  { file: "lookaway-hole-3.jpg", alt: "Aerial of the 3rd fairway and mounding at Look Away Golf Club at dawn" },
  { file: "lookaway-hole-4.jpg", alt: "Aerial of the 4th fairway curving between tree lines at Look Away Golf Club" },
  { file: "lookaway-hole-7.jpg", alt: "Overhead drone view of the 7th green, bunker, and stream at Look Away Golf Club" },

  // Rehoboth Beach Country Club — waterfront course, clubhouse, and amenities
  { file: "rehoboth-hole-19.jpg", alt: "Sunset over the water at Rehoboth Beach Country Club" },
  { file: "rehoboth-clubhouse.jpg", alt: "Aerial of the waterfront clubhouse and pool at Rehoboth Beach Country Club" },
  { file: "rehoboth-hole-10.jpg", alt: "Aerial of the 10th hole and pond at Rehoboth Beach Country Club" },
  { file: "rehoboth-hole-3.jpg", alt: "Tree-lined 3rd fairway and bunkers at Rehoboth Beach Country Club" },
  { file: "rehoboth-putting-green.jpg", alt: "A member putting on the practice green outside the Rehoboth Beach Country Club clubhouse" },
  { file: "rehoboth-tee-box-shot.jpg", alt: "A golfer mid-swing from the tee box at Rehoboth Beach Country Club" },
  { file: "rehoboth-pro-shop.jpg", alt: "Members browsing apparel in the pro shop at Rehoboth Beach Country Club" },
  { file: "rehoboth-mens-lounge.jpg", alt: "The men's lounge and bar at Rehoboth Beach Country Club" },
  { file: "rehoboth-pickleball-courts.jpg", alt: "Pickleball courts overlooking the water at Rehoboth Beach Country Club" },
  { file: "rehoboth-pickle-ball-area.jpg", alt: "Shaded seating beside the pickleball courts at Rehoboth Beach Country Club" },

  // Doylestown Country Club — membership lifestyle: dining, bar, pro shop,
  // and the indoor simulator bays
  { file: "doylestown-clubhouse.jpg", alt: "The clubhouse at Doylestown Country Club seen across the course in autumn" },
  { file: "doylestown-bar.jpg", alt: "The vaulted clubhouse bar at Doylestown Country Club overlooking the course" },
  { file: "doylestown-couple-drinks.jpg", alt: "Members with drinks in Adirondack chairs overlooking the course at Doylestown Country Club" },
  { file: "doylestown-couple-eating.jpg", alt: "A server presenting a dish to members dining at Doylestown Country Club" },
  { file: "doylestown-couple-bar.jpg", alt: "Wine service for members at the bar at Doylestown Country Club" },
  { file: "doylestown-golf-simulator.jpg", alt: "A member mid-swing in the indoor golf simulator bay at Doylestown Country Club" },
  { file: "doylestown-couple-simulator.jpg", alt: "Members practicing together in the golf simulator at Doylestown Country Club" },
  { file: "doylestown-couple-shopping.jpg", alt: "A member being shown apparel in the pro shop at Doylestown Country Club" },

  // Fairmount Country Club — clubhouse and outdoor amenities at twilight
  { file: "fairmount-clubhouse.jpg", alt: "The clubhouse at Fairmount Country Club lit at twilight" },
  { file: "fairmount-patio-twilight.jpg", alt: "Fire table and patio seating overlooking the course at Fairmount Country Club" },
  { file: "fairmount-clubhouse-2.jpg", alt: "Clubhouse exterior and stone chimney at dusk at Fairmount Country Club" },
  { file: "fairmount-clubhouse-3.jpg", alt: "The clubhouse and circular drive at Fairmount Country Club at dusk" },
];

portfolioImages["golf-courses"] = GOLF_FILES.map(({ file }) =>
  getAssetUrl(`Galleries/golf-courses/${file}`, `/images/portfolio/golf-courses/${file}`),
);

// Interior design: five projects, grouped so the gallery reads as five
// bodies of work rather than an alphabetical shuffle of rooms. Alt text
// describes the space rather than naming the design firm — the filenames
// carry project shorthand, but publishing a firm's name is Oscar's call,
// not something to infer from a folder.
const INTERIOR_DESIGN_FILES: { file: string; alt: string }[] = [
  // Shore house — light, coastal, warm woods
  { file: "outside-interiors-kitchen-2.jpg", alt: "Light oak and white kitchen with woven pendants over a long island" },
  { file: "outside-interiors-living-room-2.jpg", alt: "Vaulted great room with exposed timber trusses opening onto a marble kitchen island" },
  { file: "outside-interiors-kids-kitchen.jpg", alt: "White kitchen with a navy island, coral pendants, and a blush retro refrigerator" },
  { file: "outside-interiors-kitchen-1.jpg", alt: "Navy and white kitchen with a black island, brass stools, and glass globe pendants" },
  { file: "outside-interiors-living-room-1.jpg", alt: "Open living room in sage and cream with sliding doors to the outdoors" },
  { file: "outside-interiors-living-room-3.jpg", alt: "Living room with a white sectional and patterned green rug open to the kitchen" },
  { file: "outside-interiors-breakfast.jpg", alt: "Breakfast nook with sage green cabinetry, a round table, and a caned chair" },
  { file: "outside-interiors-bunks.jpg", alt: "Children's bunk room with built-in navy bunks, a ladder, and a graphic rug" },
  { file: "outside-interiors-bath.jpg", alt: "Wood-panelled bathroom with a drop-in tub beneath a window and dark hex tile" },
  { file: "outside-interiors-powder-room.jpg", alt: "Powder room with yellow block-print wallpaper, a round mirror, and a wood vanity" },
  { file: "outside-interiors-foyer.jpg", alt: "Entry foyer with a slatted wood screen, console table, and framed artwork" },
  { file: "outside-interiors-stairs.jpg", alt: "White staircase and shiplap landing beneath a vaulted coastal ceiling" },

  // City residences — skyline views, soft modern palette
  { file: "waverly-penthouse.jpg", alt: "Penthouse living room with floor-to-ceiling windows over the city skyline" },
  { file: "waverly-primary-bath.jpg", alt: "Primary bathroom with a freestanding tub and skyline views through the window" },
  { file: "waverly-kitchen.jpg", alt: "White kitchen with a marble backsplash and globe pendants, a figure passing through" },
  { file: "waverly-living-room-2.jpg", alt: "Living room with a plaster fireplace, round mirror, and a figure in motion" },
  { file: "waverly-living-room.jpg", alt: "Sitting room with cream armchairs framed by tall city windows" },
  { file: "waverly-dining-room.jpg", alt: "A woman arranging branches at a dining table beneath a modern chandelier" },
  { file: "waverly-dining-room-2.jpg", alt: "Dining room with olive upholstered chairs and a sputnik chandelier" },

  // Summer house — curved forms, blue and wood
  { file: "summerhouse-living-room.jpg", alt: "Double-height living room with a curved staircase and a deep sectional" },
  { file: "summerhouse-kitchen.jpg", alt: "Kitchen with warm wood cabinetry, a blue island, and caned counter stools" },
  { file: "summerhouse-kitchen-2.jpg", alt: "Marble-topped blue island beneath globe pendants in a wood kitchen" },
  { file: "summerhouse-bedroom-2.jpg", alt: "Primary bedroom with a curved upholstered headboard and wide-plank floors" },
  { file: "summerhouse-foyer.jpg", alt: "Entry with a sunburst mirror, wood panelling, and a curved stair beyond" },
  { file: "summerhouse-powder-room.jpg", alt: "Powder room with a teal trough sink, blue glass sconce, and scalloped tile" },

  // Coastal transitional — brass, blue, and pattern
  { file: "color-kitchen.jpg", alt: "White kitchen with patterned marble backsplash, brass pendants, and exposed beams" },
  { file: "color-living-room.jpg", alt: "Vaulted living room with a fireplace and pale upholstered sofas" },
  { file: "color-bath.jpg", alt: "Bathroom with a navy vanity, freestanding tub, and patterned floor tile" },
  { file: "color-shower.jpg", alt: "Walk-in shower in pale blue tile with brass fixtures and a built-in niche" },
  { file: "color-lifestyle.jpg", alt: "A woman crossing a bright living room with a mug, caught mid-stride" },
  { file: "color-lifestyle-2.jpg", alt: "Two women talking on a grey sectional beside a leather bench" },

  // Lounge — dark, layered, collected
  { file: "kate-lee-lounge-1.jpg", alt: "Dark lounge with a cognac Chesterfield sofa, graphic rug, and backlit wine wall" },
  { file: "kate-lee-lounge-2.jpg", alt: "Lounge seating in grey swivel chairs against a black patterned wall" },
];

portfolioImages["interior-design"] = INTERIOR_DESIGN_FILES.map(({ file }) =>
  getAssetUrl(`Galleries/interior-design/${file}`, `/images/portfolio/interior-design/${file}`),
);

portfolioImages.hospitality = HOSPITALITY_FILES.map(({ file }) =>
  getAssetUrl(`Galleries/hospitality/${file}`, `/images/portfolio/hospitality/${file}`),
);

// Per-image alt text for categories where "base string + index" isn't
// descriptive enough — parallel to portfolioImages[slug], same length and
// order. Categories without an entry here fall back to ALT_TEXT_OVERRIDES
// (or formatSlug) + index in src/components/IndustryPage.tsx.
// Communities & Multi-Family: a hand-picked set from the developer projects
// (Larken Associates, Ryan Homes, AVE, Christine Leigh), reusing the project
// photos already uploaded under Galleries/projects/.
const COMMUNITIES_FILES: { file: string; alt: string }[] = [
  { file: "Galleries/projects/an-apartment-community-hillsborough/main/01-photo-01.jpg", alt: "Aerial twilight view of the apartment community and lit pool, Hillsborough Township, NJ" },
  { file: "Galleries/projects/ave-malvern/main/01-photo-01.jpg", alt: "Resort-style pool and clubhouse at twilight, Malvern, PA" },
  { file: "Galleries/projects/trailside-village-easton/main/01-clubhouse-lounge.jpg", alt: "Clubhouse lounge under timber beams, Easton, PA" },
  { file: "Galleries/projects/apartments-pohatcong-larken/main/06-photo-06.jpg", alt: "Clubhouse lounge with timber beams and a sectional, Pohatcong Township, NJ" },
  { file: "Galleries/projects/townhomes-hillsborough-larken/main/04-photo-04.jpg", alt: "Pool deck surrounded by townhomes, Hillsborough Township, NJ" },
  { file: "Galleries/projects/apartments-bordentown-larken/main/05-photo-05.jpg", alt: "Courtyard with Adirondack chairs and fire pits, Bordentown, NJ" },
  { file: "Galleries/projects/an-apartment-community-pohatcong/main/01-photo-01.jpg", alt: "Aerial view of the apartment buildings at sunset, Pohatcong Township, NJ" },
  { file: "Galleries/projects/apartments-reading-larken/main/03-photo-03.jpg", alt: "Resident lounge with orange chairs and a TV wall, Reading, PA" },
  { file: "Galleries/projects/lofts-bethlehem-larken/main/05-photo-05.jpg", alt: "Overhead view of the steel and oak stair, Bethlehem, PA" },
  { file: "Galleries/projects/new-construction-west-chester/main/03-photo-03.jpg", alt: "White kitchen with an island and pendant lights, West Chester, PA" },
  { file: "Galleries/projects/mansfield-meadows-clubhouse/main/01-clubhouse-aerial.jpg", alt: "The clubhouse and pool from the air, farmland behind, Port Murray, NJ" },
  { file: "Galleries/projects/pinnacle-bethlehem-larken/main/01-photo-01.jpg", alt: "Aerial view of The Pinnacle tower and Bethlehem in autumn" },
];

portfolioImages["communities-multi-family"] = COMMUNITIES_FILES.map(({ file }) =>
  getAssetUrl(file, `/images/${file}`),
);

export const portfolioImageAlts: Record<string, string[]> = {
  "communities-multi-family": COMMUNITIES_FILES.map(({ alt }) => alt),
  hospitality: HOSPITALITY_FILES.map(({ alt }) => alt),
  "food-and-bev": FOOD_AND_BEV_FILES.map(({ alt }) => alt),
  "golf-courses": GOLF_FILES.map(({ alt }) => alt),
  "interior-design": INTERIOR_DESIGN_FILES.map(({ alt }) => alt),
};
