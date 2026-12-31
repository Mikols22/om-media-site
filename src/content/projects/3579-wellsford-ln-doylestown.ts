import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3579-wellsford-ln-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3579-wellsford-ln-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3579-wellsford-ln-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3579-wellsford-ln-doylestown",
  title: "3579 Wellsford Ln, Doylestown",
  description:
    "Real estate photography of 3579 Wellsford Ln, a stone manor home with a free-form pool and cherry kitchen in Doylestown, PA, listed by Kurt Marhefka and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-01",
      source: { system: "hdphotohub", siteId: 308825 },
    },
  ],

  address: "3579 Wellsford Ln, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in July 2021. The photos show a stone manor on manicured grounds, a free-form pool with a stone terrace, an ornate fireplace, a cherry kitchen and a spa-like primary bath.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone manor home on manicured grounds"),
    image("main", "02-photo-02.jpg", "Aerial view of the pool terrace beside the house"),
    image("main", "03-photo-03.jpg", "Free-form pool with a stone terrace"),
    image("main", "04-photo-04.jpg", "Ornate fireplace mantel with brick surround"),
    image("main", "05-photo-05.jpg", "Kitchen with a cherry island and chandeliers"),
    image("main", "06-photo-06.jpg", "Family room with leather sofas and patterned rug"),
    image("main", "07-photo-07.jpg", "Bathroom with a glass shower and cherry vanity"),
    image("main", "08-photo-08.jpg", "Primary bath with a long cherry double vanity"),
  ],
};
