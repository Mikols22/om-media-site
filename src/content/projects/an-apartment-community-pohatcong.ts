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
    "A new apartment community in Pohatcong at sunset, from the air.",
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

  industries: ["commercial", "architecture"],
  services: ["Twilight photography", "Drone photography"],


  intro: [
    "Aerial twilight coverage of the whole site, buildings lit against the last of the sky.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "An Apartment Community at Sunset — Pohatcong — photo 1"),
    image("main", "02-photo-02.jpg", "An Apartment Community at Sunset — Pohatcong — photo 2"),
    image("main", "03-photo-03.jpg", "An Apartment Community at Sunset — Pohatcong — photo 3"),
    image("main", "04-photo-04.jpg", "An Apartment Community at Sunset — Pohatcong — photo 4"),
    image("main", "05-photo-05.jpg", "An Apartment Community at Sunset — Pohatcong — photo 5"),
    image("main", "06-photo-06.jpg", "An Apartment Community at Sunset — Pohatcong — photo 6"),
    image("main", "07-photo-07.jpg", "An Apartment Community at Sunset — Pohatcong — photo 7"),
    image("main", "08-photo-08.jpg", "An Apartment Community at Sunset — Pohatcong — photo 8"),
    image("main", "09-photo-09.jpg", "An Apartment Community at Sunset — Pohatcong — photo 9"),
    image("main", "10-photo-10.jpg", "An Apartment Community at Sunset — Pohatcong — photo 10"),
  ],
};
