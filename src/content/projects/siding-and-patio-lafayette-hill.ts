import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/siding-and-patio-lafayette-hill";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/siding-and-patio-lafayette-hill/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/siding-and-patio-lafayette-hill.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtvpn01jj3mnpv3cox33i. */
export const project: Project = {
  slug: "siding-and-patio-lafayette-hill",
  title: "Siding & Covered Patio — Total Pro Contracting",
  description:
    "New siding, limewashed stone and a covered patio going on in Lafayette Hill — photographed while the crew were still on the ladders.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-08-10",
      source: { system: "crm", projectId: "cmnnbtvpn01jj3mnpv3cox33i" },
    },
  ],

  locality: "Lafayette Hill, PA",

  industries: ["commercial"],
  services: ["Construction photography", "Exterior photography", "Detail photography"],

  credits: [
    {
      name: "Total Pro Contracting",
      role: "General Contractor",
    },
  ],

  intro: [
    "Shot mid-job rather than after. One frame has the old and new finishes meeting on the same elevation, which is the single most persuasive picture a siding contractor can own.",
    "The crew are in several of these on purpose, including one mounting an outdoor television on the finished wall.",
    "The limewashed stone at the entrance is the other half of the job and gets its own close frame.",
  ],

  images: [
    image("main", "01-finished-patio.jpg", "The finished covered patio against the new siding"),
    image("main", "02-patio-crew.jpg", "The patio with the crew still working on it"),
    image("main", "03-mid-job.jpg", "The elevation mid-job, old and new finishes meeting"),
    image("main", "04-patio-construction.jpg", "The covered patio under construction"),
    image("main", "05-mounting-tv.jpg", "A crew member mounting an outdoor television"),
    image("main", "06-garage-elevation.jpg", "Working on the garage elevation"),
    image("main", "07-limewashed-entrance.jpg", "The limewashed stone entrance with its new door"),
    image("main", "08-stone-detail.jpg", "Close detail of the limewashed stone"),
    image("main", "09-siding-sky.jpg", "The new siding running up against the sky"),
    image("main", "10-light-fitting.jpg", "An exterior light fitting on the finished siding"),
  ],
};
