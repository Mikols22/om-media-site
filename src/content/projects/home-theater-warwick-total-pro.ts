import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/home-theater-warwick-total-pro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/home-theater-warwick-total-pro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/home-theater-warwick-total-pro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "home-theater-warwick-total-pro",
  title: "A Home Theater Build — Warwick",
  description:
    "A Total Pro Contracting basement theatre in Warwick, from bare framing through marble tile to tiered seats under blue light.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-11-07",
      source: { system: "hdphotohub", siteId: 1200930 },
    },
  ],

  locality: "Warwick, PA",

  industries: ["commercial"],
  services: ["Construction progress photography", "Interior photography"],

  credits: [
    {
      name: "Luke Kleiger",
      role: "General Contractor",
      company: "Total Pro Contracting",
    },
  ],

  intro: [
    "This set follows a basement from studs to screening room. The early frames are the crew framing and cutting; the middle is the floor, large-format marble-look tile laid by hand around the tiered platform; and the end is the finished room in teal panelling with brass sconces and two rows of recliners.",
    "The finished theatre is lit only by its LED strips and sconces, so it is shot with that light leading, to show it the way it will actually be used — with the lights down and the screen on.",
  ],

  images: [
    image("main", "01-framing.jpg", "Cutting lumber for the framing"),
    image("main", "02-ceiling-framing.jpg", "Framing the ceiling around the ductwork"),
    image("main", "03-framed.jpg", "The basement fully framed"),
    image("main", "04-tile-cutting.jpg", "Cutting large-format tile"),
    image("main", "05-tile-setting.jpg", "Setting tile around the platform"),
    image("main", "06-tile-floor.jpg", "The tile floor laid"),
    image("main", "07-theater.jpg", "The finished theatre and its recliners"),
    image("main", "08-theater-screen.jpg", "The tiered seats facing the screen"),
    image("main", "09-sconces.jpg", "Brass sconces on teal panelling"),
    image("main", "10-snack-bar.jpg", "The snack bar with drinks fridges and popcorn cart"),
  ],
};
