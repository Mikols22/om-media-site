import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-village-house-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-village-house-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-village-house-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmq6s3vk10003l504pm8b3b2q. */
export const project: Project = {
  slug: "a-village-house-newtown",
  title: "A Historic Village Home — Newtown",
  description:
    "Interior design photography of a historic 1800s home in Newtown, PA by Bare Root Design and Village Handcrafted Cabinetry — a deep green kitchen, exposed brick and restored rooms.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2026",
      date: "2026-06-09",
      source: { system: "crm", projectId: "cmq6s3vk10003l504pm8b3b2q" },
    },
    {
      id: "shoot-2",
      label: "March 2026",
      date: "2026-03-10",
      source: { system: "crm", projectId: "cmnnbtavr00lh3mnp4u6l6gwd" },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Social media reels"],

  credits: [
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Design",
    },
  ],

  intro: [
    "OM Media photographed this Newtown village home twice in 2026, for the interior designer and the cabinetmaker who restored it.",
    "A deep green island, walnut cabinetry and marble counters sit alongside original exposed brick, timber beams and the home’s historic facade.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen with a deep green island and wood floors"),
    image("main", "02-photo-02.jpg", "Walnut cabinetry beside the kitchen"),
    image("main", "03-photo-03.jpg", "Marble-topped green island with brass hardware"),
    image("main", "04-photo-04.jpg", "Green cabinet detail with brass pulls"),
    image("main", "05-photo-05.jpg", "Walnut cabinet with turned feet"),
    image("main", "06-photo-06.jpg", "Exposed brick wall with a window"),
    image("main", "07-photo-07.jpg", "Green built-ins beside a brick wall"),
    image("main", "08-photo-08.jpg", "Marble backsplash with brass wall faucet"),
    image("main", "09-photo-09.jpg", "Green island and walnut cabinetry under timber beams"),
    image("main", "10-photo-10.jpg", "Bright kitchen with white perimeter cabinets"),
    image("shoot-2", "01-photo-01.jpg", "Historic home glowing at dusk"),
    image("shoot-2", "02-photo-02.jpg", "Green kitchen island with bar stools"),
    image("shoot-2", "03-photo-03.jpg", "Dining room with antique table and art"),
    image("shoot-2", "04-photo-04.jpg", "Sitting area with a vintage chair and art"),
    image("shoot-2", "05-photo-05.jpg", "Green pantry cabinets with brass hardware"),
    image("shoot-2", "06-photo-06.jpg", "Brick wall and green cabinetry detail"),
    image("shoot-2", "07-photo-07.jpg", "Framed art above a dining chair"),
    image("shoot-2", "08-photo-08.jpg", "Walnut cabinet with green panelling"),
    image("shoot-2", "09-photo-09.jpg", "Timber posts and a painted antique door"),
    image("shoot-2", "10-photo-10.jpg", "Front of the historic Newtown home"),
  ],
};
