import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/an-apartment-community-pohatcong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/an-apartment-community-pohatcong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/an-apartment-community-pohatcong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbuocc02rt3mnpl18sqrm5. */
export const project: Project = {
  slug: "an-apartment-community-pohatcong",
  title: "An Apartment Community at Sunset — Pohatcong",
  description:
    "Twilight and drone photography of a new apartment community in Pohatcong Township, NJ — lit buildings, a stone-fireplace lounge and a sunset pool.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2026",
      date: "2026-07-08",
      source: { system: "crm", projectId: "cmnnbuocc02rt3mnpl18sqrm5" },
    },
  ],

  locality: "Pohatcong Township, NJ",

  industries: ["commercial", "architecture", "communities-multi-family"],
  services: ["Twilight photography", "Drone photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed this new community in July 2026, from the air at sunset and on the ground at the amenities.",
    "The set shows the buildings against the hills at golden hour, the clubhouse lounge with its stone fireplace and the pool as the sky turns orange.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the apartment buildings at sunset"),
    image("main", "02-photo-02.jpg", "Drone view over the community and rolling hills"),
    image("main", "03-photo-03.jpg", "Apartment building lit at dusk"),
    image("main", "04-photo-04.jpg", "Community buildings glowing at golden hour"),
    image("main", "05-photo-05.jpg", "Lit courtyard and lawn at night"),
    image("main", "06-photo-06.jpg", "Clubhouse lounge with a stone fireplace"),
    image("main", "07-photo-07.jpg", "Covered patio with outdoor seating at sunset"),
    image("main", "08-photo-08.jpg", "Outdoor lounge beside the apartment building"),
    image("main", "09-photo-09.jpg", "Pool cabanas silhouetted at sunset"),
    image("main", "10-photo-10.jpg", "Resort-style pool under an orange evening sky"),
  ],
};
