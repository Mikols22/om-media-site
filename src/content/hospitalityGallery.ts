import { getAssetUrl } from "@/lib/assets";

// The mosaic on /services/hospitality-photography: a mix of hotels, food and
// clubs, ordered so no two neighbouring tiles come from the same property
// and every block of six opens on a strong exterior or twilight frame.
//
// Every tile links to its project page. Home2 Suites and Hampton Inn photos
// are committed with their projects (public/images/projects/). The food frames in
// public/images/hospitality/tempo-louisville/ are from the Tempo by Hilton
// Louisville shoot (not in that project's gallery yet), so they link there.
//
// Keep the count a multiple of six — HospitalityMosaic lays tiles out in
// blocks of six (one large, five small).

export type MosaicTile = {
  src: string;
  alt: string;
  title: string;
  place?: string;
  href?: string;
};

const project = (slug: string, file: string) =>
  getAssetUrl(
    `Galleries/projects/${slug}/main/${file}`,
    `/images/projects/${slug}/main/${file}`,
  );

const home2 = (file: string) => `/images/projects/home2-suites-poughkeepsie/${file}`;
const tempoFood = (file: string) => `/images/hospitality/tempo-louisville/${file}`;
const hampton = (file: string) => `/images/projects/hampton-inn-haverhill/${file}`;

const HOME2 = { title: "Home2 Suites by Hilton", place: "Poughkeepsie, NY", href: "/work/home2-suites-poughkeepsie" };
const HAMPTON = { title: "Hampton Inn by Hilton", place: "Haverhill, MA", href: "/work/hampton-inn-haverhill" };
const TEMPO = { title: "Tempo by Hilton", place: "Louisville, KY", href: "/work/tempo-by-hilton-louisville" };
const SHELTER = { title: "A waterfront hotel", place: "Shelter Island, NY", href: "/work/hotel-shelter-island" };
const MIRAVAL = { title: "Miraval Berkshires", place: "Lenox, MA", href: "/work/miraval-berkshires" };

export const hospitalityMosaic: MosaicTile[] = [
  // Block one
  { ...HOME2, src: home2("01-entrance-dusk.jpg"), alt: "Home2 Suites by Hilton in Poughkeepsie, NY at dusk, the lit tower and entrance under a pastel sky" },
  { title: "Hyatt Centric Times Square", place: "New York, NY", href: "/work/hyatt-centric-times-square", src: project("hyatt-centric-times-square", "01-photo-01.jpg"), alt: "Guest room with a Times Square view at Hyatt Centric Times Square" },
  { ...TEMPO, src: tempoFood("food-toast-overhead.jpg"), alt: "Overhead of guests raising glasses over shared plates at Tempo by Hilton Louisville" },
  { ...SHELTER, src: project("hotel-shelter-island", "07-photo-07.jpg"), alt: "Aerial of a resort pool ringed with cabanas on Shelter Island" },
  { ...HAMPTON, src: hampton("01-aerial-dusk.jpg"), alt: "Hampton Inn by Hilton in Haverhill, MA from the air at dusk, the sign and porte-cochère lit" },
  { ...MIRAVAL, src: project("miraval-berkshires", "01-photo-01.jpg"), alt: "Miraval Berkshires resort at twilight" },

  // Block two
  { title: "Residence Inn by Marriott", place: "New Rochelle, NY", href: "/work/residence-inn-new-roc-city", src: project("residence-inn-new-roc-city", "01-aerial-twilight.jpg"), alt: "Residence Inn by Marriott at New Roc City at twilight, its round tower lit against a pink sky" },
  { ...TEMPO, src: tempoFood("food-steak.jpg"), alt: "Steak au poivre with crispy onions at Tempo by Hilton Louisville" },
  { title: "The Mason Cottage", place: "Cape May, NJ", href: "/work/mason-cottage-cape-may", src: project("mason-cottage-cape-may", "01-dusk.jpg"), alt: "The Mason Cottage inn in Cape May at dusk" },
  { ...HOME2, src: home2("05-patio-fire-pit.jpg"), alt: "Lit fire pit and lounge seating on the patio at Home2 Suites Poughkeepsie at night" },
  { title: "A hotel in Washington, DC", place: "Washington, DC", href: "/work/hotel-washington-dc", src: project("hotel-washington-dc", "01-photo-01.jpg"), alt: "Hotel restaurant with floor-to-ceiling glass in Washington, DC" },
  { title: "Chambers 19", place: "Doylestown, PA", href: "/work/chambers-19-doylestown", src: project("chambers-19-doylestown", "06-photo-06.jpg"), alt: "An orange cocktail being poured at Chambers 19" },

  // Block three
  { ...SHELTER, src: project("hotel-shelter-island", "08-photo-08.jpg"), alt: "Rocking chairs on a waterfront deck at sunset on Shelter Island" },
  { ...HAMPTON, src: hampton("08-king-room.jpg"), alt: "King guest room at Hampton Inn Haverhill" },
  { ...HOME2, src: home2("06-lobby-lounge.jpg"), alt: "Lobby lounge and dining area at Home2 Suites Poughkeepsie" },
  { ...MIRAVAL, src: project("miraval-berkshires", "07-photo-07.jpg"), alt: "The yurt at Miraval Berkshires set for a class" },
  { ...TEMPO, src: tempoFood("food-burger.jpg"), alt: "Cheeseburger on a wooden board at Tempo by Hilton Louisville" },
  { title: "Rehoboth Beach Country Club", place: "Rehoboth Beach, DE", href: "/work/rehoboth-beach-country-club", src: project("rehoboth-beach-country-club", "01-clubhouse-dusk.jpg"), alt: "Rehoboth Beach Country Club clubhouse on the bay at dusk" },
];
