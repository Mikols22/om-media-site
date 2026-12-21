import { getAssetUrl } from "@/lib/assets";

// The mosaic on /services/hospitality-photography: a mix of hotels, food and
// clubs, ordered so no two neighbouring tiles come from the same property
// and every block of six opens on a strong exterior or twilight frame.
//
// Tiles from a published project link to it. The Home2 Suites and Hampton
// Inn sets have no project pages yet, so their files are local
// (public/images/hospitality/) and their tiles do not link. The food frames
// came with the Home2 Suites delivery but the venue isn't named, so they are
// captioned by what they are, not where.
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

const home2 = (file: string) => `/images/hospitality/home2-poughkeepsie/${file}`;
const hampton = (file: string) => `/images/hospitality/hampton-inn-haverhill/${file}`;

const HOME2 = { title: "Home2 Suites by Hilton", place: "Poughkeepsie, NY" };
const HAMPTON = { title: "Hampton Inn by Hilton", place: "Haverhill, MA" };
const TEMPO = { title: "Tempo by Hilton", place: "Louisville, KY", href: "/work/tempo-by-hilton-louisville" };
const SHELTER = { title: "A waterfront hotel", place: "Shelter Island, NY", href: "/work/hotel-shelter-island" };
const MIRAVAL = { title: "Miraval Berkshires", place: "Lenox, MA", href: "/work/miraval-berkshires" };
const FOOD = { title: "Food & beverage" };

export const hospitalityMosaic: MosaicTile[] = [
  // Block one
  { ...HOME2, src: home2("entrance-dusk.jpg"), alt: "Home2 Suites by Hilton in Poughkeepsie, NY at dusk, the lit tower and entrance under a pastel sky" },
  { ...TEMPO, src: project("tempo-by-hilton-louisville", "01-rooftop-sunset.jpg"), alt: "Rooftop terrace at Tempo by Hilton Louisville at sunset" },
  { ...FOOD, src: home2("food-toast-overhead.jpg"), alt: "Overhead of guests raising glasses over shared plates and chips" },
  { ...SHELTER, src: project("hotel-shelter-island", "07-photo-07.jpg"), alt: "Aerial of a resort pool ringed with cabanas on Shelter Island" },
  { ...HAMPTON, src: hampton("aerial-dusk.jpg"), alt: "Hampton Inn by Hilton in Haverhill, MA from the air at dusk, the sign and porte-cochère lit" },
  { ...MIRAVAL, src: project("miraval-berkshires", "01-photo-01.jpg"), alt: "Miraval Berkshires resort at twilight" },

  // Block two
  { title: "Residence Inn by Marriott", place: "New Rochelle, NY", href: "/work/residence-inn-new-roc-city", src: project("residence-inn-new-roc-city", "01-aerial-twilight.jpg"), alt: "Residence Inn by Marriott at New Roc City at twilight, its round tower lit against a pink sky" },
  { ...FOOD, src: home2("food-steak.jpg"), alt: "Steak au poivre with crispy onions on a white plate" },
  { title: "The Mason Cottage", place: "Cape May, NJ", href: "/work/mason-cottage-cape-may", src: project("mason-cottage-cape-may", "01-dusk.jpg"), alt: "The Mason Cottage inn in Cape May at dusk" },
  { ...HOME2, src: home2("patio-fire-pit.jpg"), alt: "Lit fire pit and lounge seating on the patio at Home2 Suites Poughkeepsie at night" },
  { ...TEMPO, src: project("tempo-by-hilton-louisville", "03-rooftop-bar.jpg"), alt: "Marble-topped rooftop bar at Tempo by Hilton Louisville" },
  { title: "Chambers 19", place: "Doylestown, PA", href: "/work/chambers-19-doylestown", src: project("chambers-19-doylestown", "06-photo-06.jpg"), alt: "An orange cocktail being poured at Chambers 19" },

  // Block three
  { ...SHELTER, src: project("hotel-shelter-island", "08-photo-08.jpg"), alt: "Rocking chairs on a waterfront deck at sunset on Shelter Island" },
  { ...HAMPTON, src: hampton("king-room.jpg"), alt: "King guest room at Hampton Inn Haverhill" },
  { ...HOME2, src: home2("lobby-lounge.jpg"), alt: "Lobby lounge and dining area at Home2 Suites Poughkeepsie" },
  { ...MIRAVAL, src: project("miraval-berkshires", "07-photo-07.jpg"), alt: "The yurt at Miraval Berkshires set for a class" },
  { ...FOOD, src: home2("food-burger.jpg"), alt: "Cheeseburger on a wooden board against a dark backdrop" },
  { title: "Rehoboth Beach Country Club", place: "Rehoboth Beach, DE", href: "/work/rehoboth-beach-country-club", src: project("rehoboth-beach-country-club", "01-clubhouse-dusk.jpg"), alt: "Rehoboth Beach Country Club clubhouse on the bay at dusk" },
];
