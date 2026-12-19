import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/portrait-sessions-doylestown-studio";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/portrait-sessions-doylestown-studio/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/portrait-sessions-doylestown-studio.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "portrait-sessions-doylestown-studio",
  title: "Portrait Sessions — The Doylestown Studio",
  description:
    "Individual headshot sessions in the Doylestown studio — clean backdrops, consistent light and a choice of looks from each sitting.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2026",
      date: "2026-04-09",
      source: { system: "hdphotohub", siteId: 2937817 },
    },
    {
      id: "s2624907",
      label: "October 2025",
      date: "2025-10-31",
      source: { system: "hdphotohub", siteId: 2624907 },
    },
    {
      id: "s2510018",
      label: "September 2025",
      date: "2025-09-09",
      source: { system: "hdphotohub", siteId: 2510018 },
    },
    {
      id: "s2448608",
      label: "August 2025",
      date: "2025-08-11",
      source: { system: "hdphotohub", siteId: 2448608 },
    },
    {
      id: "s2313626",
      label: "July 2025",
      date: "2025-07-09",
      source: { system: "hdphotohub", siteId: 2313626 },
    },
    {
      id: "s2308272",
      label: "June 2025",
      date: "2025-06-16",
      source: { system: "hdphotohub", siteId: 2308272 },
    },
    {
      id: "s1924524",
      label: "January 2025",
      date: "2025-01-14",
      source: { system: "hdphotohub", siteId: 1924524 },
    },
    {
      id: "s1868623",
      label: "January 2025",
      date: "2025-01-03",
      source: { system: "hdphotohub", siteId: 1868623 },
    },
    {
      id: "s1557880",
      label: "June 2024",
      date: "2024-06-27",
      source: { system: "hdphotohub", siteId: 1557880 },
    },
    {
      id: "s1479285",
      label: "June 2024",
      date: "2024-06-19",
      source: { system: "hdphotohub", siteId: 1479285 },
    },
    {
      id: "s1343522",
      label: "March 2024",
      date: "2024-03-06",
      source: { system: "hdphotohub", siteId: 1343522 },
    },
    {
      id: "s1310251",
      label: "February 2024",
      date: "2024-02-16",
      source: { system: "hdphotohub", siteId: 1310251 },
    },
    {
      id: "s1301674",
      label: "February 2024",
      date: "2024-02-07",
      source: { system: "hdphotohub", siteId: 1301674 },
    },
    {
      id: "s909465",
      label: "March 2023",
      date: "2023-03-27",
      source: { system: "hdphotohub", siteId: 909465 },
    },
    {
      id: "s445439",
      label: "December 2021",
      date: "2021-12-28",
      source: { system: "hdphotohub", siteId: 445439 },
    },
    {
      id: "s194780",
      label: "January 2021",
      date: "2021-01-11",
      source: { system: "hdphotohub", siteId: 194780 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots"],
  services: ["Headshots", "Portrait photography"],


  intro: [
    "Most of the people who come through the studio need one thing: a portrait that looks like them on a good day and works everywhere they will use it. These sessions run short — one lighting setup, a couple of backdrops, and time to get the expression right.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s2624907", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s2624907", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s2624907", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s2624907", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s2510018", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s2510018", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s2510018", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s2510018", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s2448608", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s2448608", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s2448608", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s2448608", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s2313626", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s2313626", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s2313626", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s2313626", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s2308272", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s2308272", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s2308272", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s2308272", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s1924524", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s1924524", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s1924524", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s1924524", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s1868623", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s1868623", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s1868623", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s1868623", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s1557880", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s1557880", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s1557880", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s1557880", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s1479285", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s1479285", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s1479285", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s1479285", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s1343522", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s1343522", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s1343522", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s1343522", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s1310251", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s1310251", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s1310251", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s1310251", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s1301674", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s1301674", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s1301674", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s1301674", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s909465", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s909465", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s909465", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s909465", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s445439", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s445439", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s445439", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s445439", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
    image("s194780", "01-photo-01.jpg", "Studio headshot, Doylestown — photo 1"),
    image("s194780", "02-photo-02.jpg", "Studio headshot, Doylestown — photo 2"),
    image("s194780", "03-photo-03.jpg", "Studio headshot, Doylestown — photo 3"),
    image("s194780", "04-photo-04.jpg", "Studio headshot, Doylestown — photo 4"),
  ],
};
