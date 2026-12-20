import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/company-picnic-larken-associates";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/company-picnic-larken-associates/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/company-picnic-larken-associates.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmr9qilf9000bl404gj1uoxj6. */
export const project: Project = {
  slug: "company-picnic-larken-associates",
  title: "Company Picnic — Larken Associates",
  description:
    "Event photography of Larken Associates’ annual company picnic in Glen Gardner, NJ — live music under the tent, lawn games, food trucks and families.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2026",
      date: "2026-07-16",
      source: { system: "crm", projectId: "cmr9qilf9000bl404gj1uoxj6" },
    },
    {
      id: "shoot-2",
      label: "July 2025",
      date: "2025-07-21",
      source: { system: "crm", projectId: "cmnnbtykf01ns3mnpdtpgc9ks" },
    },
  ],

  locality: "Glen Gardner, NJ",

  industries: ["events"],
  services: ["Event photography"],


  intro: [
    "OM Media covered Larken Associates’ summer picnic in 2025 and 2026, including the company’s 60th-anniversary celebration.",
    "The sets capture the whole day: the live band, team photos, lawn games, mocktail bar and food trucks.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Team members posing in matching shirts on the lawn"),
    image("main", "02-photo-02.jpg", "Friends smiling at the company picnic"),
    image("main", "03-photo-03.jpg", "Live band performing under the tent"),
    image("main", "04-photo-04.jpg", "Guests lining up at the food tables"),
    image("main", "05-photo-05.jpg", "Branded gift bags lined up for guests"),
    image("main", "06-photo-06.jpg", "Families dining under the white tent"),
    image("main", "07-photo-07.jpg", "Speaker welcoming guests on the mic"),
    image("main", "08-photo-08.jpg", "Guests dancing near the stage"),
    image("main", "09-photo-09.jpg", "Lawn games on the picnic field"),
    image("main", "10-photo-10.jpg", "Guest smiling under the tent"),
    image("shoot-2", "01-photo-01.jpg", "Couple posing in front of the band stage"),
    image("shoot-2", "02-photo-02.jpg", "Guests by the stage and drum kit"),
    image("shoot-2", "03-photo-03.jpg", "Mobile bar trailer serving drinks"),
    image("shoot-2", "04-photo-04.jpg", "Singer performing with a microphone"),
    image("shoot-2", "05-photo-05.jpg", "Coworkers laughing together"),
    image("shoot-2", "06-photo-06.jpg", "Band playing under the tent"),
    image("shoot-2", "07-photo-07.jpg", "Guests at the flower bar"),
    image("shoot-2", "08-photo-08.jpg", "Floral display and social media sign"),
    image("shoot-2", "09-photo-09.jpg", "Pink punch poured into glasses"),
    image("shoot-2", "10-photo-10.jpg", "Bartender serving from a vintage trailer"),
  ],
};
