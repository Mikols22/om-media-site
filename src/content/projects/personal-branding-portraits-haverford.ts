import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/personal-branding-portraits-haverford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/personal-branding-portraits-haverford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/personal-branding-portraits-haverford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "personal-branding-portraits-haverford",
  title: "Personal Branding Portraits — Haverford",
  description:
    "A personal branding session for a Main Line real estate agent — three outfits, three settings, one afternoon.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-06-03",
      source: { system: "hdphotohub", siteId: 2253014 },
    },
    {
      id: "s2253018",
      label: "June 2025",
      date: "2025-06-03",
      source: { system: "hdphotohub", siteId: 2253018 },
    },
  ],

  locality: "Haverford, PA",

  industries: ["headshots", "lifestyle"],
  services: ["Personal branding photography", "Portraits"],

  credits: [
    {
      name: "Sarah West",
      role: "Client",
    },
  ],

  intro: [
    "Agents sell themselves before they sell a house, so this session was built to give one person a year of material: a kitchen frame, a library frame and a porch frame, each in a different outfit, so the photographs can run on a website, a listing presentation and social media without repeating.",
    "It was shot in a real house rather than a studio, with natural light from the windows and the garden behind, because a real estate agent's brand should look like the homes they sell.",
  ],

  images: [
    image("main", "01-kitchen.jpg", "In the kitchen in a pink dress"),
    image("main", "02-doorway.jpg", "Against a red Dutch door"),
    image("main", "03-study.jpg", "At a desk in a panelled study"),
    image("main", "04-study-close.jpg", "A close portrait in the study"),
    image("main", "05-kitchen-orange.jpg", "In the kitchen in orange"),
    image("main", "06-living-room.jpg", "Seated in the living room"),
    image("main", "07-porch.jpg", "On the porch in a linen blazer"),
    image("main", "08-garden.jpg", "Against the garden"),
    image("main", "09-porch-full.jpg", "Full length on the porch"),
    image("s2253018", "01-photo-01.jpg", "Personal Branding Portraits — Haverford — photo 1"),
    image("s2253018", "02-photo-02.jpg", "Personal Branding Portraits — Haverford — photo 2"),
    image("s2253018", "03-photo-03.jpg", "Personal Branding Portraits — Haverford — photo 3"),
    image("s2253018", "04-photo-04.jpg", "Personal Branding Portraits — Haverford — photo 4"),
    image("s2253018", "05-photo-05.jpg", "Personal Branding Portraits — Haverford — photo 5"),
    image("s2253018", "06-photo-06.jpg", "Personal Branding Portraits — Haverford — photo 6"),
  ],
};
