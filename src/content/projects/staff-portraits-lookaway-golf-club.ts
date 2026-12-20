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
    "Staff and committee portraits for Lookaway Golf Club in New Hope, PA, photographed outdoors with the course as the backdrop.",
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
    "OM Media has photographed Lookaway Golf Club’s team since 2022 — the general manager, golf professionals, chef, staff and members’ committee.",
    "Every portrait is made on the course itself, so the club’s rolling fairways become a consistent, recognisable background across the whole team.",
  ],

  images: [
    image("crm-2026-09", "01-photo-01.jpg", "Club staff portrait on the course at Lookaway Golf Club"),
    image("crm-2026-09", "02-photo-02.jpg", "Club staff portrait on the course at Lookaway Golf Club"),
    image("crm-2026-09", "03-photo-03.jpg", "Club staff portrait on the course at Lookaway Golf Club"),
    image("crm-2026-09", "04-photo-04.jpg", "Club staff portrait on the course at Lookaway Golf Club"),
    image("crm-2026-09", "05-photo-05.jpg", "Club staff portrait on the course at Lookaway Golf Club"),
    image("main", "01-photo-01.jpg", "Portrait of a Lookaway staff member with the course behind"),
    image("main", "02-photo-02.jpg", "Portrait of a Lookaway staff member with the course behind"),
    image("main", "03-photo-03.jpg", "Portrait of a Lookaway staff member with the course behind"),
    image("main", "04-photo-04.jpg", "Portrait of a Lookaway staff member with the course behind"),
    image("main", "05-photo-05.jpg", "Portrait of a Lookaway staff member with the course behind"),
    image("main", "06-photo-06.jpg", "Portrait of a Lookaway staff member with the course behind"),
    image("s1780829", "01-photo-01.jpg", "Professional headshot with a soft green backdrop"),
    image("s1780829", "02-photo-02.jpg", "Smiling golf professional headshot"),
    image("s1780829", "03-photo-03.jpg", "Two golf professionals posing together"),
    image("s1780829", "04-photo-04.jpg", "Golf staff portrait on the practice green"),
    image("s1780829", "05-photo-05.jpg", "Golf staff pair on the course"),
    image("s1780829", "06-photo-06.jpg", "Staff portrait in a black polo"),
    image("s1352315", "01-photo-01.jpg", "Two members shaking hands on the course"),
    image("s1352315", "02-photo-02.jpg", "Board member portrait on the fairway"),
    image("s1352315", "03-photo-03.jpg", "Portrait of a committee member in a grey suit"),
    image("s1352315", "04-photo-04.jpg", "Member holding a driver on the course"),
    image("s1352315", "05-photo-05.jpg", "Committee member portrait in a navy blazer"),
    image("s1352315", "06-photo-06.jpg", "Committee member portrait outdoors"),
    image("s419109", "01-photo-01.jpg", "Club leader portrait on the course"),
    image("s419109", "02-photo-02.jpg", "Staff portrait in a black blazer"),
    image("s419109", "03-photo-03.jpg", "Smiling staff portrait outdoors"),
    image("s419109", "04-photo-04.jpg", "Golf professional in a navy blazer"),
    image("s419109", "05-photo-05.jpg", "Club staff member portrait"),
    image("s419109", "06-photo-06.jpg", "Executive chef portrait in whites"),
  ],
};
