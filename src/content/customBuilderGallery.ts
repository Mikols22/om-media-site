import type { MosaicTile } from "@/content/mosaic";
import { projectImage as project } from "@/content/mosaic";

// The mosaic on /services/custom-home-builders — luxury custom builders only.
// Finished estates, interiors and builds in progress, spread across builders
// so no two neighbouring tiles share one. Production builders and developers
// belong on /services/developers. Every tile links to its project page.
// Keep the count a multiple of six (ImageMosaic: one large, five small).

const ZAVETA = "Zaveta Custom Homes";
const FAIRHAVEN = "Fairhaven Custom Homes";

export const customBuilderMosaic: MosaicTile[] = [
  // Block one
  { title: ZAVETA, place: "Nazareth, PA", href: "/work/french-chateau-nazareth-zaveta", src: project("french-chateau-nazareth-zaveta", "01-estate-aerial.jpg"), alt: "Aerial of a French château estate and formal grounds built by Zaveta Custom Homes in Nazareth, PA" },
  { title: FAIRHAVEN, place: "Princeton, NJ", href: "/work/a-white-farmhouse-princeton", src: project("a-white-farmhouse-princeton", "01-photo-01.jpg"), alt: "A white farmhouse by Fairhaven Custom Homes in Princeton, NJ" },
  { title: "Worthington & Shagen", place: "Hatfield, PA", href: "/work/black-farmhouse-hatfield", src: project("black-farmhouse-hatfield", "01-photo-01.jpg", "crm-2026-08"), alt: "A black modern farmhouse by Worthington & Shagen in Hatfield, PA under a blue sky" },
  { title: "D.L. Miner Construction", place: "Ocean View, NJ", href: "/work/lakeside-house-ocean-view", src: project("lakeside-house-ocean-view", "01-photo-01.jpg"), alt: "A D.L. Miner lakeside house in Ocean View, NJ at sunset" },
  { title: ZAVETA, place: "Washington Crossing, PA", href: "/work/new-build-washington-crossing", src: project("new-build-washington-crossing", "02-aerial-mid-build.jpg"), alt: "Aerial of a Zaveta Custom Homes new build mid-construction in Washington Crossing, PA" },
  { title: "McLaughlin Construction", place: "Ocean City, NJ", href: "/work/beach-house-ocean-city", src: project("beach-house-ocean-city", "01-kitchen.jpg"), alt: "Kitchen and open stair in a McLaughlin Construction beach house in Ocean City, NJ" },

  // Block two
  { title: "Gemmi Construction", place: "Ottsville, PA", href: "/work/house-and-gardens-ottsville-gemmi", src: project("house-and-gardens-ottsville-gemmi", "02-pond.jpg"), alt: "Aerial of a house, pond and gardens by Gemmi Construction in Ottsville, PA" },
  { title: "A New House", place: "Haverford, PA", href: "/work/new-house-haverford", src: project("new-house-haverford", "01-twilight-front.jpg"), alt: "A new brick house in Haverford, PA at twilight" },
  { title: "Janiczek Homes", place: "Glen Mills, PA", href: "/work/a-new-house-glen-mills", src: project("a-new-house-glen-mills", "03-photo-03.jpg"), alt: "Kitchen with a long island and coffered ceiling in a Janiczek Homes new house in Glen Mills, PA" },
  { title: "McLaughlin Construction", place: "Stone Harbor, NJ", href: "/work/bayfront-house-stone-harbor-mclaughlin", src: project("bayfront-house-stone-harbor-mclaughlin", "03-pool-overhead.jpg"), alt: "Overhead of the pool at a McLaughlin Construction bayfront house in Stone Harbor, NJ" },
  { title: FAIRHAVEN, place: "Ottsville, PA", href: "/work/modern-farmhouse-ottsville", src: project("modern-farmhouse-ottsville", "01-exterior.jpg"), alt: "A modern farmhouse by Fairhaven Custom Homes in Ottsville, PA" },
  { title: ZAVETA, place: "Princeton, NJ", href: "/work/new-build-princeton-zaveta", src: project("new-build-princeton-zaveta", "01-aerial.jpg"), alt: "Aerial of a Zaveta Custom Homes new house in Princeton, NJ" },

  // Block three
  { title: "Gemmi Construction", place: "New Hope, PA", href: "/work/pavilion-pool-and-house-new-hope-gemmi", src: project("pavilion-pool-and-house-new-hope-gemmi", "01-pavilion-and-pool.jpg"), alt: "Pool and pavilion at a Gemmi Construction house in New Hope, PA" },
  { title: "Leeds Builders", place: "Margate City, NJ", href: "/work/shore-house-margate", src: project("shore-house-margate", "01-photo-01.jpg"), alt: "A new Leeds Builders shore house in Margate City, NJ" },
  { title: ZAVETA, place: "Yardley, PA", href: "/work/house-in-frame-yardley", src: project("house-in-frame-yardley", "04-great-room.jpg"), alt: "The great room of a Zaveta Custom Homes house in frame in Yardley, PA" },
  { title: FAIRHAVEN, place: "Perkasie, PA", href: "/work/new-farmhouse-perkasie-fairhaven", src: project("new-farmhouse-perkasie-fairhaven", "03-photo-03.jpg"), alt: "Living room in a new Fairhaven Custom Homes farmhouse in Perkasie, PA" },
  { title: "D.L. Miner Construction", place: "Stone Harbor, NJ", href: "/work/bayfront-house-stone-harbor-dl-miner", src: project("bayfront-house-stone-harbor-dl-miner", "03-pool.jpg"), alt: "Pool overlooking the bay at a D.L. Miner house in Stone Harbor, NJ" },
  { title: "A New House", place: "Rehoboth Beach, DE", href: "/work/new-house-rehoboth-beach", src: project("new-house-rehoboth-beach", "04-kitchen.jpg"), alt: "Kitchen with pendant lights and a wood island in a new house in Rehoboth Beach, DE" },
];
