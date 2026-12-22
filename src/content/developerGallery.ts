import type { MosaicTile } from "@/content/mosaic";
import { projectImage as project } from "@/content/mosaic";

// The mosaic on /services/builders-and-developers. Mixes the three kinds of
// developer work — finished communities and amenities, models and interiors,
// and builds in progress — across as many builders as possible, so no two
// neighbouring tiles share a client. Every tile links to its project page.
//
// Titles are the builder or community, not the project title: this page is
// sent to builders and developers, and the names are the proof.
//
// Keep the count a multiple of six — ImageMosaic lays tiles out in blocks
// of six (one large, five small).

const LARKEN = "Larken Associates";
const RYAN = "Ryan Homes";
const ZAVETA = "Zaveta Custom Homes";

export const developerMosaic: MosaicTile[] = [
  // Block one
  { title: LARKEN, place: "Hillsborough Township, NJ", href: "/work/an-apartment-community-hillsborough", src: project("an-apartment-community-hillsborough", "01-photo-01.jpg"), alt: "Larken Associates apartment community in Hillsborough, NJ at twilight, the pool and clubhouse lit" },
  { title: RYAN, place: "West Chester, PA", href: "/work/model-home-west-chester-ryan-homes", src: project("model-home-west-chester-ryan-homes", "01-photo-01.jpg"), alt: "A classic brick colonial in West Chester, PA photographed for Ryan Homes" },
  { title: ZAVETA, place: "Washington Crossing, PA", href: "/work/new-build-washington-crossing", src: project("new-build-washington-crossing", "02-aerial-mid-build.jpg"), alt: "Aerial of a Zaveta Custom Homes new build mid-construction in Washington Crossing, PA" },
  { title: "Mansfield Meadows Clubhouse", place: "Port Murray, NJ", href: "/work/mansfield-meadows-clubhouse", src: project("mansfield-meadows-clubhouse", "01-clubhouse-aerial.jpg"), alt: "Aerial of the Mansfield Meadows community clubhouse and pool in Port Murray, NJ" },
  { title: "Janiczek Homes", place: "Glen Mills, PA", href: "/work/a-new-house-glen-mills", src: project("a-new-house-glen-mills", "03-photo-03.jpg"), alt: "Kitchen with a long island and coffered ceiling in a Janiczek Homes new house in Glen Mills, PA" },
  { title: LARKEN, place: "Easton, PA", href: "/work/trailside-village-easton", src: project("trailside-village-easton", "04-photo-04.jpg", "crm-2026-07"), alt: "Pool and cabanas at Larken Associates' Trailside Village in Easton, PA" },

  // Block two
  { title: LARKEN, place: "Bethlehem, PA", href: "/work/pinnacle-bethlehem-larken", src: project("pinnacle-bethlehem-larken", "01-photo-01.jpg"), alt: "Aerial of The Pinnacle mixed-use building by Larken Associates in Bethlehem, PA in autumn" },
  { title: RYAN, place: "Williamstown, NJ", href: "/work/townhome-community-williamstown", src: project("townhome-community-williamstown", "01-photo-01.jpg"), alt: "A new Ryan Homes townhome community under construction in Williamstown, NJ" },
  { title: "McLaughlin Construction", place: "Ocean City, NJ", href: "/work/shore-builds-ocean-city", src: project("shore-builds-ocean-city", "01-photo-01.jpg"), alt: "Framing of a McLaughlin Construction shore home in Ocean City, NJ" },
  { title: "An Apartment Community", place: "Cherry Hill, NJ", href: "/work/apartment-community-cherry-hill", src: project("apartment-community-cherry-hill", "01-entrance.jpg"), alt: "Entrance and landscaped circle of an apartment community in Cherry Hill, NJ" },
  { title: "Worthington & Shagen", place: "Hatfield, PA", href: "/work/black-farmhouse-hatfield", src: project("black-farmhouse-hatfield", "01-photo-01.jpg", "crm-2026-08"), alt: "A black modern farmhouse by Worthington & Shagen in Hatfield, PA under a blue sky" },
  { title: "New Construction Homes", place: "Moorestown, NJ", href: "/work/new-construction-moorestown", src: project("new-construction-moorestown", "02-photo-02.jpg"), alt: "Open kitchen with a grey island in a new construction home in Moorestown, NJ" },

  // Block three
  { title: LARKEN, place: "Pohatcong Township, NJ", href: "/work/an-apartment-community-pohatcong", src: project("an-apartment-community-pohatcong", "01-photo-01.jpg"), alt: "Larken Associates apartment community in Pohatcong, NJ at sunset" },
  { title: ZAVETA, place: "Washington Crossing, PA", href: "/work/new-build-washington-crossing", src: project("new-build-washington-crossing", "04-finished-house.jpg"), alt: "The finished Zaveta Custom Homes new build in Washington Crossing, PA from the air" },
  { title: LARKEN, place: "Whitehouse Station, NJ", href: "/work/apartment-community-readington-larken", src: project("apartment-community-readington-larken", "02-pool-overhead.jpg"), alt: "Overhead of the pool courtyard at a Larken Associates apartment community in Readington, NJ" },
  { title: "Leeds Builders", place: "Margate City, NJ", href: "/work/shore-house-margate", src: project("shore-house-margate", "01-photo-01.jpg"), alt: "A new Leeds Builders shore house in Margate City, NJ" },
  { title: ZAVETA, place: "Yardley, PA", href: "/work/house-in-frame-yardley", src: project("house-in-frame-yardley", "04-great-room.jpg"), alt: "The great room of a Zaveta Custom Homes house in frame in Yardley, PA" },
  { title: "CRE Development", place: "New Hope, PA", href: "/work/stone-timber-house-new-hope-cre", src: project("stone-timber-house-new-hope-cre", "02-photo-02.jpg"), alt: "A new stone-and-timber house by CRE Development in New Hope, PA" },
];
