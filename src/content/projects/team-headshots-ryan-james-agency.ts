import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/team-headshots-ryan-james-agency";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/team-headshots-ryan-james-agency/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/team-headshots-ryan-james-agency.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "team-headshots-ryan-james-agency",
  title: "Team Headshots — Ryan James Agency",
  description:
    "Team headshots and office branding photos for Ryan James Agency in Cranford, NJ.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-26",
      source: { system: "hdphotohub", siteId: 2770813 },
    },
    {
      id: "s2677824",
      label: "December 2025",
      date: "2025-12-03",
      source: { system: "hdphotohub", siteId: 2677824 },
    },
    {
      id: "s2523254",
      label: "September 2025",
      date: "2025-09-22",
      source: { system: "hdphotohub", siteId: 2523254 },
    },
    {
      id: "s1870496",
      label: "December 2024",
      date: "2024-12-15",
      source: { system: "hdphotohub", siteId: 1870496 },
    },
  ],

  locality: "Cranford, NJ",

  industries: ["headshots", "commercial"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Ryan James Agency",
      role: "Client",
    },
  ],

  intro: [
    "OM Media has photographed the Ryan James Agency team across several sessions since 2025.",
    "Consistent blue-backdrop headshots are paired with candid office photos of the team meeting with clients.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Team meeting at Ryan James Agency"),
    image("main", "02-photo-02.jpg", "Agents collaborating at a table"),
    image("main", "03-photo-03.jpg", "Team discussion in the conference room"),
    image("main", "04-photo-04.jpg", "Agent headshot on a blue backdrop"),
    image("main", "05-photo-05.jpg", "Full-length portrait on a blue backdrop"),
    image("main", "06-photo-06.jpg", "Agent portrait standing on blue"),
    image("s2677824", "01-photo-01.jpg", "Agent headshot in a navy blazer"),
    image("s2677824", "02-photo-02.jpg", "Smiling headshot on a blue backdrop"),
    image("s2677824", "03-photo-03.jpg", "Headshot in a patterned top"),
    image("s2677824", "04-photo-04.jpg", "Professional headshot on blue"),
    image("s2677824", "05-photo-05.jpg", "Full-length portrait in a navy suit"),
    image("s2677824", "06-photo-06.jpg", "Full-length portrait on blue"),
    image("s2523254", "01-photo-01.jpg", "Close headshot with a warm smile"),
    image("s2523254", "02-photo-02.jpg", "Headshot in a navy blazer"),
    image("s2523254", "03-photo-03.jpg", "Smiling professional headshot"),
    image("s2523254", "04-photo-04.jpg", "Portrait on a blue backdrop"),
    image("s1870496", "01-photo-01.jpg", "Headshot of a team member"),
    image("s1870496", "02-photo-02.jpg", "Executive headshot on blue"),
    image("s1870496", "03-photo-03.jpg", "Smiling team member headshot"),
    image("s1870496", "04-photo-04.jpg", "Headshot with dark curly hair"),
    image("s1870496", "05-photo-05.jpg", "Team portrait in the office lobby"),
    image("s1870496", "06-photo-06.jpg", "Client meeting in the office lounge"),
  ],
};
