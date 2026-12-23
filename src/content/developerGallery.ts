import type { MosaicTile } from "@/content/mosaic";
import { projectImage as project } from "@/content/mosaic";

// The mosaic on /services/developers — large-scale work only: communities,
// multifamily, amenities and production-builder models. Custom home builders
// have their own page and gallery (customBuilderGallery.ts); keep them out.
//
// The Kings Meadow frames are stills from OM Media's 4K film for Ryan Homes
// (public/images/developers/kings-meadow/); there is no project page for
// that community, so those tiles don't link. Every other tile links to its
// project. Keep the count a multiple of six — ImageMosaic lays tiles out in
// blocks of six (one large, five small).

const LARKEN = "Larken Associates";
const RYAN = "Ryan Homes";
const KM = (file: string) => `/images/developers/kings-meadow/${file}`;

export const developerMosaic: MosaicTile[] = [
  // Block one
  { title: LARKEN, place: "Hillsborough Township, NJ", href: "/work/an-apartment-community-hillsborough", src: project("an-apartment-community-hillsborough", "01-photo-01.jpg"), alt: "Larken Associates apartment community in Hillsborough, NJ at twilight, the pool and clubhouse lit" },
  { title: RYAN, place: "Kings Meadow", src: KM("01-community-aerial.jpg"), alt: "Aerial over the Ryan Homes Kings Meadow community, rows of new homes and the community pool" },
  { title: LARKEN, place: "Bethlehem, PA", href: "/work/pinnacle-bethlehem-larken", src: project("pinnacle-bethlehem-larken", "01-photo-01.jpg"), alt: "Aerial of The Pinnacle mixed-use building by Larken Associates in Bethlehem, PA in autumn" },
  { title: "Mansfield Meadows", place: "Port Murray, NJ", href: "/work/mansfield-meadows-clubhouse", src: project("mansfield-meadows-clubhouse", "01-clubhouse-aerial.jpg"), alt: "Aerial of the Mansfield Meadows community clubhouse and pool in Port Murray, NJ" },
  { title: RYAN, place: "Kings Meadow", src: KM("04-model-kitchen.jpg"), alt: "Model home kitchen with a long island at Ryan Homes Kings Meadow" },
  { title: LARKEN, place: "Easton, PA", href: "/work/trailside-village-easton", src: project("trailside-village-easton", "04-photo-04.jpg", "crm-2026-07"), alt: "Pool and cabanas at Larken Associates' Trailside Village in Easton, PA" },

  // Block two
  { title: RYAN, place: "Kings Meadow", src: KM("02-entrance.jpg"), alt: "The Kings Meadow entrance monument and planting for Ryan Homes" },
  { title: LARKEN, place: "Pohatcong Township, NJ", href: "/work/an-apartment-community-pohatcong", src: project("an-apartment-community-pohatcong", "01-photo-01.jpg"), alt: "Larken Associates apartment community in Pohatcong, NJ at sunset" },
  { title: "An Apartment Community", place: "Cherry Hill, NJ", href: "/work/apartment-community-cherry-hill", src: project("apartment-community-cherry-hill", "02-aerial.jpg"), alt: "Aerial of an apartment community and its pond in Cherry Hill, NJ" },
  { title: LARKEN, place: "Bethlehem, PA", href: "/work/lofts-bethlehem-larken", src: project("lofts-bethlehem-larken", "01-photo-01.jpg"), alt: "Larken Associates' downtown lofts on a Bethlehem, PA street corner in autumn" },
  { title: RYAN, place: "Kings Meadow", src: KM("03-model-home.jpg"), alt: "A two-storey model home with a stone base and covered porch at Ryan Homes Kings Meadow" },
  { title: LARKEN, place: "Hillsborough Township, NJ", href: "/work/townhomes-hillsborough-larken", src: project("townhomes-hillsborough-larken", "04-photo-04.jpg"), alt: "Pool deck in front of a Larken Associates townhome community in Hillsborough, NJ" },

  // Block three
  { title: RYAN, place: "Kings Meadow", src: KM("05-build-out-aerial.jpg"), alt: "Aerial of townhomes under construction during the Ryan Homes Kings Meadow build-out" },
  { title: LARKEN, place: "Whitehouse Station, NJ", href: "/work/apartment-community-readington-larken", src: project("apartment-community-readington-larken", "01-aerial.jpg"), alt: "Aerial of a Larken Associates apartment community and pond in Readington, NJ" },
  { title: RYAN, place: "Williamstown, NJ", href: "/work/townhome-community-williamstown", src: project("townhome-community-williamstown", "01-photo-01.jpg"), alt: "A new Ryan Homes townhome community under construction in Williamstown, NJ" },
  { title: "New Construction Homes", place: "West Chester, PA", href: "/work/new-construction-west-chester", src: project("new-construction-west-chester", "03-photo-03.jpg"), alt: "Bright white kitchen in a new construction home in West Chester, PA" },
  { title: LARKEN, place: "Bethlehem, PA", href: "/work/lofts-bethlehem-larken", src: project("lofts-bethlehem-larken", "03-photo-03.jpg"), alt: "Lobby lounge at Larken Associates' downtown lofts in Bethlehem, PA" },
  { title: RYAN, place: "Kings Meadow", src: KM("06-townhomes.jpg"), alt: "Garage elevations of new townhomes at Ryan Homes Kings Meadow" },
];
