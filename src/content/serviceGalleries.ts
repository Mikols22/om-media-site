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

export type ServiceGalleryImage = { src: string; alt: string };

export const serviceGalleries: Record<string, ServiceGalleryImage[]> = {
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
  "social-media-management": [
    { src: realEstate(3), alt: "Listing interior shot for social" },
    { src: hospitality("hilton-tempo-rooftop.jpg"), alt: "Rooftop bar at golden hour" },
    { src: realEstate(21), alt: "Twilight exterior for a listing launch" },
  ],
};
