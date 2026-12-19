import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/staff-portraits-lookaway-golf-club";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/staff-portraits-lookaway-golf-club/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/staff-portraits-lookaway-golf-club.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "staff-portraits-lookaway-golf-club",
  title: "Staff Portraits — Lookaway Golf Club",
  description:
    "Portraits of the staff and members' committee at Lookaway Golf Club, shot outdoors against the course.",
  type: "Commercial",

  shoots: [
    {
      id: "crm-2026-09",
      label: "September 2026",
      date: "2026-09-16",
      source: { system: "crm", projectId: "cmtlzepe80001li04hn6y7atk" },
    },
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-12",
      source: { system: "hdphotohub", siteId: 2977315 },
    },
    {
      id: "s1780829",
      label: "October 2024",
      date: "2024-10-17",
      source: { system: "hdphotohub", siteId: 1780829 },
    },
    {
      id: "s1352315",
      label: "April 2024",
      date: "2024-04-10",
      source: { system: "hdphotohub", siteId: 1352315 },
    },
    {
      id: "s419109",
      label: "May 2022",
      date: "2022-05-12",
      source: { system: "hdphotohub", siteId: 419109 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["headshots", "golf-courses"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Lookaway Golf Club",
      role: "Client",
    },
  ],

  intro: [
    "Golf club portraits look best with the course behind them, so these were made outside on the grounds — the professionals and management in jackets with the fairways soft in the distance.",
  ],

  images: [
    image("crm-2026-09", "01-photo-01.jpg", "Staff Portraits — Lookaway Golf Club — photo 1"),
    image("crm-2026-09", "02-photo-02.jpg", "Staff Portraits — Lookaway Golf Club — photo 2"),
    image("crm-2026-09", "03-photo-03.jpg", "Staff Portraits — Lookaway Golf Club — photo 3"),
    image("crm-2026-09", "04-photo-04.jpg", "Staff Portraits — Lookaway Golf Club — photo 4"),
    image("crm-2026-09", "05-photo-05.jpg", "Staff Portraits — Lookaway Golf Club — photo 5"),
    image("main", "01-photo-01.jpg", "Staff Portraits — Lookaway Golf Club — photo 1"),
    image("main", "02-photo-02.jpg", "Staff Portraits — Lookaway Golf Club — photo 2"),
    image("main", "03-photo-03.jpg", "Staff Portraits — Lookaway Golf Club — photo 3"),
    image("main", "04-photo-04.jpg", "Staff Portraits — Lookaway Golf Club — photo 4"),
    image("main", "05-photo-05.jpg", "Staff Portraits — Lookaway Golf Club — photo 5"),
    image("main", "06-photo-06.jpg", "Staff Portraits — Lookaway Golf Club — photo 6"),
    image("s1780829", "01-photo-01.jpg", "Staff Portraits — Lookaway Golf Club — photo 1"),
    image("s1780829", "02-photo-02.jpg", "Staff Portraits — Lookaway Golf Club — photo 2"),
    image("s1780829", "03-photo-03.jpg", "Staff Portraits — Lookaway Golf Club — photo 3"),
    image("s1780829", "04-photo-04.jpg", "Staff Portraits — Lookaway Golf Club — photo 4"),
    image("s1780829", "05-photo-05.jpg", "Staff Portraits — Lookaway Golf Club — photo 5"),
    image("s1780829", "06-photo-06.jpg", "Staff Portraits — Lookaway Golf Club — photo 6"),
    image("s1352315", "01-photo-01.jpg", "Staff Portraits — Lookaway Golf Club — photo 1"),
    image("s1352315", "02-photo-02.jpg", "Staff Portraits — Lookaway Golf Club — photo 2"),
    image("s1352315", "03-photo-03.jpg", "Staff Portraits — Lookaway Golf Club — photo 3"),
    image("s1352315", "04-photo-04.jpg", "Staff Portraits — Lookaway Golf Club — photo 4"),
    image("s1352315", "05-photo-05.jpg", "Staff Portraits — Lookaway Golf Club — photo 5"),
    image("s1352315", "06-photo-06.jpg", "Staff Portraits — Lookaway Golf Club — photo 6"),
    image("s419109", "01-photo-01.jpg", "Staff Portraits — Lookaway Golf Club — photo 1"),
    image("s419109", "02-photo-02.jpg", "Staff Portraits — Lookaway Golf Club — photo 2"),
    image("s419109", "03-photo-03.jpg", "Staff Portraits — Lookaway Golf Club — photo 3"),
    image("s419109", "04-photo-04.jpg", "Staff Portraits — Lookaway Golf Club — photo 4"),
    image("s419109", "05-photo-05.jpg", "Staff Portraits — Lookaway Golf Club — photo 5"),
    image("s419109", "06-photo-06.jpg", "Staff Portraits — Lookaway Golf Club — photo 6"),
  ],
};
