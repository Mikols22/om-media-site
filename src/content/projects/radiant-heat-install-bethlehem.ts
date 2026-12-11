import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/radiant-heat-install-bethlehem";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/radiant-heat-install-bethlehem/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/radiant-heat-install-bethlehem.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtgcb00uu3mnpvbta5im4. */
export const project: Project = {
  slug: "radiant-heat-install-bethlehem",
  title: "Site Work & Radiant Heat — Bethlehem",
  description:
    "Excavation, hardscaping and a radiant floor going in — the parts of a build that are covered over by the time anyone photographs the house.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-07-13",
      source: { system: "crm", projectId: "cmnnbtgcb00uu3mnpvbta5im4" },
    },
  ],

  locality: "Bethlehem, PA",

  industries: ["commercial"],
  services: ["Construction photography", "Detail photography"],


  intro: [
    "A documentation shoot on an active site: excavators moving stone, trucks loading, drawings on a table, and a radiant floor heating system being laid and screeded over.",
    "Underfloor heating photographs well exactly once — after the pipes are clipped down and before the screed goes over them. Miss that morning and it is gone for the life of the building.",
    "The screed sequence is four frames because that is the part a client never sees and most needs explaining.",
  ],

  images: [
    image("main", "01-aerial-site.jpg", "Aerial of the house with the site works underway"),
    image("main", "02-excavator-loading.jpg", "An excavator loading a dump truck"),
    image("main", "03-excavator-working.jpg", "The excavator at work among the trees"),
    image("main", "04-radiant-pipes.jpg", "Radiant heating pipes clipped down across the subfloor"),
    image("main", "05-pipe-runs.jpg", "The pipe runs leading out through the doorway"),
    image("main", "06-screed-spread.jpg", "Screed being spread over the pipework"),
    image("main", "07-finishing-screed.jpg", "Finishing the screed by hand"),
    image("main", "08-drawings.jpg", "The drawings rolled out on a table"),
    image("main", "09-mixing.jpg", "Mixing on site"),
    image("main", "10-aerial-finished.jpg", "Aerial of the finished drive and landscaping"),
  ],
};
