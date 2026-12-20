import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/greenwich-commons-stewartsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/greenwich-commons-stewartsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/greenwich-commons-stewartsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnxeppiu0001kw04qfp2n7b9. */
export const project: Project = {
  slug: "greenwich-commons-stewartsville",
  title: "Greenwich Commons — Stewartsville",
  description:
    "Architectural and drone photography of Greenwich Commons, an office campus in Stewartsville, NJ, for Larken Associates.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-15",
      source: { system: "crm", projectId: "cmnxeppiu0001kw04qfp2n7b9" },
    },
  ],

  locality: "Stewartsville, NJ",

  industries: ["commercial"],
  services: ["Drone photography", "Architectural photography"],


  intro: [
    "OM Media photographed Greenwich Commons in May 2026 for its leasing team.",
    "Aerials show the brick office buildings set in open countryside, and interiors cover the glass entry, directory lobby and move-in-ready suites.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Greenwich Commons office buildings and parking from above"),
    image("main", "02-photo-02.jpg", "Brick office building with landscaped parking"),
    image("main", "03-photo-03.jpg", "Front of the two-storey office building"),
    image("main", "04-photo-04.jpg", "Wide aerial of the campus and surrounding farmland"),
    image("main", "05-photo-05.jpg", "Office entrance with a shaded picnic area"),
    image("main", "06-photo-06.jpg", "Glass entry vestibule with black frames"),
    image("main", "07-photo-07.jpg", "Lobby corridor with tenant directory"),
    image("main", "08-photo-08.jpg", "Modern restroom with stone counters"),
    image("main", "09-photo-09.jpg", "Bright suite with a black-framed window"),
    image("main", "10-photo-10.jpg", "Mailbox kiosk outside the office building"),
  ],
};
