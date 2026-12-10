import { getAssetUrl } from "@/lib/assets";

// Image lists per category, rendered by the shared IndustryPage template
// (/portfolio/[slug], /hospitality, /golf) and used for /work and ContactFlow.
export const portfolioImages: Record<string, string[]> = {
  "real-estate": Array.from(
    { length: 27 },
    (_, i) =>
      `/images/portfolio/real-estate/real-estate-${String(i + 1).padStart(2, "0")}.jpg`,
  ),
  "interior-design": ["/images/outside-interiors-1.jpg"],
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
  // B2-hosted (Galleries/hospitality/) — see HOSPITALITY_FILES below for the
  // file list and per-image alt text (portfolioImageAlts.hospitality).
  hospitality: [],
  "food-and-bev": [],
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

portfolioImages.hospitality = HOSPITALITY_FILES.map(({ file }) =>
  getAssetUrl(`Galleries/hospitality/${file}`, `/images/portfolio/hospitality/${file}`),
);

// Per-image alt text for categories where "base string + index" isn't
// descriptive enough — parallel to portfolioImages[slug], same length and
// order. Categories without an entry here fall back to ALT_TEXT_OVERRIDES
// (or formatSlug) + index in src/components/IndustryPage.tsx.
export const portfolioImageAlts: Record<string, string[]> = {
  hospitality: HOSPITALITY_FILES.map(({ alt }) => alt),
};
