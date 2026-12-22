import { getAssetUrl } from "@/lib/assets";

// Image bands for the /services/* pages. These reuse work already in the
// portfolio galleries rather than needing their own exports — the point is
// that a page selling photography shows photography, not that it shows
// something nobody has seen before.
//
// Keep these short (3 images). They sit between text sections as a visual
// break, not as a gallery; /work and the industry pages are where someone
// goes to browse properly.

const hospitality = (file: string) =>
  getAssetUrl(
    `Galleries/hospitality/${file}`,
    `/images/portfolio/hospitality/${file}`,
  );

const golf = (file: string) =>
  getAssetUrl(
    `Galleries/golf-courses/${file}`,
    `/images/portfolio/golf-courses/${file}`,
  );

const architecture = (n: number) => {
  const num = String(n).padStart(2, "0");
  return getAssetUrl(
    `Galleries/architecture/architecture-${num}.jpg`,
    `/images/portfolio/architecture/architecture-${num}.jpg`,
  );
};

const realEstate = (n: number) =>
  `/images/portfolio/real-estate/real-estate-${String(n).padStart(2, "0")}.jpg`;

const headshot = (n: number) =>
  `/images/portfolio/headshots/larken-${String(n).padStart(2, "0")}.jpg`;

const socialPost =
  "/images/blog/social-media-marketing-for-realtors-builders-designers-and-restaurants";

export type ServiceGalleryImage = { src: string; alt: string };

export const serviceGalleries: Record<string, ServiceGalleryImage[]> = {
  // Course, clubhouse, members — the three things a club is selling.
  "golf-course-photography": [
    { src: golf("lookaway-hole-17.jpg"), alt: "Overhead drone view of the 17th green and sand bunkers at Lookaway Golf Club" },
    { src: golf("rehoboth-clubhouse.jpg"), alt: "Aerial of the waterfront clubhouse and pool at Rehoboth Beach Country Club" },
    { src: golf("doylestown-couple-drinks.jpg"), alt: "Members with drinks in Adirondack chairs overlooking the course at Doylestown Country Club" },
  ],
  // Range across subjects — the pitch is "one shoot, many kinds of asset".
  "content-creation": [
    { src: hospitality("mirival-bourbon.jpg"), alt: "Styled cocktail photography for a resort bar" },
    { src: hospitality("mason-cottage-lobby.jpg"), alt: "Boutique hotel lobby interior" },
    { src: architecture(5), alt: "Exterior architectural photography at dusk" },
  ],
  // Portraits are the product here.
  "branding-shoots": [
    { src: headshot(2), alt: "Executive portrait on location" },
    { src: headshot(6), alt: "Team portrait with environmental background" },
    { src: headshot(11), alt: "Leadership portrait, studio lighting" },
  ],
  // Social-first: property and lifestyle frames that read well in a feed.
  // Shared with the social media marketing post rather than duplicated —
  // these are content-shoot frames across three client types, which is what
  // this page is actually selling. The previous set was listing photography,
  // correct for /work but off-topic here.
  "social-media-management": [
    {
      src: `${socialPost}/07-DSC01868.jpg`,
      alt: "OM Media shooting social content on location in Bucks County, PA",
    },
    {
      src: `${socialPost}/03-IMG_3462.jpg`,
      alt: "Construction progress content captured on site for a builder's social media",
    },
    {
      src: `${socialPost}/05-ommedia-17.jpg`,
      alt: "Food and beverage content produced for a restaurant's social channels",
    },
  ],

  // Hospitality: a drink, a room detail and an arrival — the three things a
  // guest is picturing when they book.
  "hospitality-photography": [
    { src: hospitality("DSC00979.jpg"), alt: "Moscow mule with fresh mint and lime, photographed for a hospitality bar menu" },
    { src: hospitality("mason-cottage-tub.jpg"), alt: "Clawfoot soaking tub with a bath caddy at The Mason Cottage in Cape May" },
    { src: hospitality("mirival-resort-lexus.jpg"), alt: "Arrival at Miraval Berkshires resort in Lenox, Massachusetts" },
  ],

  // Listing work. These come from the local real-estate portfolio rather than
  // B2, so the band renders even when NEXT_PUBLIC_ASSET_URL is unset — which
  // matters more here than elsewhere, because this is the page local search
  // sends people to.
  "real-estate-photography": [
    { src: realEstate(3), alt: "Interior listing photography of a living space in Bucks County, PA" },
    { src: realEstate(9), alt: "Exterior property photography of a home in Doylestown, PA" },
    { src: realEstate(14), alt: "Interior listing photography of a kitchen in Bucks County, PA" },
  ],
};
