import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/classic-cars-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/classic-cars-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/classic-cars-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmo9y1xzg0001ju04va6vyszq. */
export const project: Project = {
  slug: "classic-cars-doylestown",
  title: "A Classic Camaro at Golden Hour — Doylestown",
  description:
    "Automotive photography of a gold 1967 Chevrolet Camaro SS near Doylestown, PA, shot at golden hour with detailed close-ups of the badges, engine and interior.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2026",
      date: "2026-04-11",
      source: { system: "crm", projectId: "cmo9y1xzg0001ju04va6vyszq" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["lifestyle"],
  services: ["Automotive photography"],


  intro: [
    "OM Media photographed this classic Camaro in April 2026, treating the car like a portrait subject.",
    "Wide golden-hour frames in an open field give way to close-ups of the chrome badges, the V8 engine bay and the original steering wheel and gauges.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Gold classic Camaro in a field at golden hour"),
    image("main", "02-photo-02.jpg", "Classic Camaro under a glowing sunset sky"),
    image("main", "03-photo-03.jpg", "Front grille and SS badge of the Camaro"),
    image("main", "04-photo-04.jpg", "Rear view of the gold Camaro"),
    image("main", "05-photo-05.jpg", "Camaro fender badge detail"),
    image("main", "06-photo-06.jpg", "Vintage script emblem on white paint"),
    image("main", "07-photo-07.jpg", "Classic Camaro dashboard and shifter"),
    image("main", "08-photo-08.jpg", "Chrome V8 engine bay"),
    image("main", "09-photo-09.jpg", "Original wood-rim steering wheel"),
    image("main", "10-photo-10.jpg", "Vintage pedals and floor detail"),
  ],
};
