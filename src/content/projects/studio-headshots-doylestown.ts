import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/studio-headshots-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/studio-headshots-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/studio-headshots-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmtj48yzz000gjv04cbrsppqr. */
export const project: Project = {
  slug: "studio-headshots-doylestown",
  title: "Studio Headshots — Doylestown",
  description:
    "Studio headshots at the Doylestown studio — two sitters, two outfits each, and four backdrop treatments so one session covers every use.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "First sitter",
      date: "2026-09-02",
      source: { system: "crm", projectId: "cmtj48yzz000gjv04cbrsppqr" },
    },
    {
      id: "shoot-2",
      label: "Second sitter",
      date: "2026-08-10",
      source: { system: "crm", projectId: "cmshjarpi0002kw04ipng5vp6" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots"],
  services: ["Headshots", "Studio portraiture"],


  intro: [
    "Shot in the studio rather than on location, which is the right call when somebody needs one portrait to work everywhere: on a white website, in a dark annual report, and cropped square for LinkedIn.",
    "Each sitter is photographed against four treatments — white, navy, mid grey and charcoal — from one lighting setup. Same face, same light, four different documents.",
    "Two outfits apiece, because a jacket and an open shirt are not interchangeable and people always need both.",
  ],

  images: [
    image("main", "01-navy-suit.jpg", "Headshot in a jacket against a navy backdrop"),
    image("main", "02-charcoal-suit.jpg", "The same sitter against charcoal"),
    image("main", "03-white-suit.jpg", "Against a clean white backdrop"),
    image("main", "04-grey-suit.jpg", "Against mid grey, head and shoulders"),
    image("main", "05-suit-three-quarter.jpg", "Three-quarter turn in the jacket"),
    image("main", "06-navy-shirt.jpg", "Second outfit, patterned shirt, navy backdrop"),
    image("main", "07-charcoal-shirt.jpg", "The patterned shirt against charcoal"),
    image("main", "08-white-shirt.jpg", "The patterned shirt on white"),
    image("main", "09-navy-shirt-two.jpg", "A second frame on navy, open shirt"),
    image("main", "10-charcoal-shirt-two.jpg", "A second frame on charcoal, open shirt"),
    image("shoot-2", "01-grey-seated.jpg", "Headshot in a navy jacket against mid grey"),
    image("shoot-2", "02-grey-close.jpg", "A closer frame on the same setup"),
    image("shoot-2", "03-grey-smile.jpg", "Head and shoulders, relaxed smile"),
    image("shoot-2", "04-grey-no-jacket.jpg", "Jacket off, shirt only, same grey backdrop"),
    image("shoot-2", "05-dark-grey.jpg", "Against a darker grey treatment"),
    image("shoot-2", "06-white-three-quarter.jpg", "Three-quarter turn against white"),
    image("shoot-2", "07-white-turned.jpg", "Turned further, white backdrop"),
    image("shoot-2", "08-grey-shirt.jpg", "Shirt only, mid grey, head and shoulders"),
  ],
};
