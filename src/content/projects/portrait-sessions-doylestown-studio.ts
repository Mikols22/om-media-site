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
    "Professional headshots and personal branding portraits made at OM Media’s studio in Doylestown, PA — clean white, grey and textured backdrops.",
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
    "These are individual headshot sessions from OM Media’s Doylestown studio, from 2025 into 2026.",
    "Each session is lit and styled for how the portrait will be used — crisp white for LinkedIn and websites, darker and textured backdrops for personal branding.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Professional headshot of a man in a navy suit and red tie on white"),
    image("main", "02-photo-02.jpg", "Professional headshot of a man in a navy suit and red tie on white"),
    image("main", "03-photo-03.jpg", "Professional headshot of a man in a navy suit and red tie on white"),
    image("s2624907", "01-photo-01.jpg", "Business portrait in a branded navy polo on grey"),
    image("s2624907", "02-photo-02.jpg", "Business portrait in a branded navy polo on grey"),
    image("s2624907", "03-photo-03.jpg", "Business portrait in a branded navy polo on grey"),
    image("s2624907", "04-photo-04.jpg", "Business portrait in a branded navy polo on grey"),
    image("s2510018", "01-photo-01.jpg", "Corporate headshot in a dark suit on white"),
    image("s2510018", "02-photo-02.jpg", "Corporate headshot in a dark suit on white"),
    image("s2510018", "03-photo-03.jpg", "Corporate headshot in a dark suit on white"),
    image("s2510018", "04-photo-04.jpg", "Corporate headshot in a dark suit on white"),
    image("s2448608", "01-photo-01.jpg", "Professional headshot of a woman in a blue top on white"),
    image("s2448608", "02-photo-02.jpg", "Professional headshot of a woman in a blue top on white"),
    image("s2448608", "03-photo-03.jpg", "Professional headshot of a woman in a blue top on white"),
    image("s2448608", "04-photo-04.jpg", "Professional headshot of a woman in a blue top on white"),
    image("s2313626", "01-photo-01.jpg", "Corporate headshot in a grey suit and tie"),
    image("s2313626", "02-photo-02.jpg", "Corporate headshot in a grey suit and tie"),
    image("s2313626", "03-photo-03.jpg", "Corporate headshot in a grey suit and tie"),
    image("s2313626", "04-photo-04.jpg", "Corporate headshot in a grey suit and tie"),
    image("s2308272", "01-photo-01.jpg", "Professional headshot in a navy suit on white"),
    image("s2308272", "02-photo-02.jpg", "Professional headshot in a navy suit on white"),
    image("s2308272", "03-photo-03.jpg", "Professional headshot in a navy suit on white"),
    image("s2308272", "04-photo-04.jpg", "Professional headshot in a navy suit on white"),
    image("s1924524", "01-photo-01.jpg", "Two business partners posing together on white"),
    image("s1924524", "02-photo-02.jpg", "Business partners portrait in black and white"),
    image("s1924524", "03-photo-03.jpg", "Full-length portrait of two business partners"),
    image("s1924524", "04-photo-04.jpg", "Two partners smiling in a branded portrait"),
    image("s1868623", "01-photo-01.jpg", "Professional headshot of a woman with glasses"),
    image("s1868623", "02-photo-02.jpg", "Headshot of a woman with glasses on a blue backdrop"),
    image("s1868623", "03-photo-03.jpg", "Headshot of a woman with glasses on a blue backdrop"),
    image("s1868623", "04-photo-04.jpg", "Headshot of a woman with glasses on a blue backdrop"),
    image("s1557880", "01-photo-01.jpg", "Portrait against a warm wood-slat wall"),
    image("s1557880", "02-photo-02.jpg", "Portrait against a warm wood-slat wall"),
    image("s1557880", "03-photo-03.jpg", "Portrait against a warm wood-slat wall"),
    image("s1557880", "04-photo-04.jpg", "Portrait against a warm wood-slat wall"),
    image("s1479285", "01-photo-01.jpg", "Headshot in turquoise against wood slats"),
    image("s1479285", "02-photo-02.jpg", "Smiling portrait in turquoise"),
    image("s1479285", "03-photo-03.jpg", "Portrait with a natural wood backdrop"),
    image("s1479285", "04-photo-04.jpg", "Bright headshot on a white background"),
    image("s1343522", "01-photo-01.jpg", "Smiling headshot in soft light"),
    image("s1343522", "02-photo-02.jpg", "Natural-light headshot"),
    image("s1343522", "03-photo-03.jpg", "Black-and-white portrait in a white shirt"),
    image("s1343522", "04-photo-04.jpg", "Black-and-white smiling portrait"),
    image("s1310251", "01-photo-01.jpg", "Executive headshot on a dark backdrop"),
    image("s1310251", "02-photo-02.jpg", "Executive portrait in a blue shirt"),
    image("s1310251", "03-photo-03.jpg", "Headshot in a black sweater"),
    image("s1310251", "04-photo-04.jpg", "Chef portrait in whites"),
    image("s1301674", "01-photo-01.jpg", "Executive headshot on white"),
    image("s1301674", "02-photo-02.jpg", "Executive portrait in a suit"),
    image("s1301674", "03-photo-03.jpg", "Close portrait with a warm smile"),
    image("s1301674", "04-photo-04.jpg", "Smiling portrait in a blue shirt"),
    image("s909465", "01-photo-01.jpg", "Portrait against warm wood panelling"),
    image("s909465", "02-photo-02.jpg", "Headshot in a dark polo"),
    image("s909465", "03-photo-03.jpg", "Portrait in a black top against wood"),
    image("s909465", "04-photo-04.jpg", "Portrait in a purple top"),
    image("s445439", "01-photo-01.jpg", "Outdoor-style headshot in a blue shirt"),
    image("s445439", "02-photo-02.jpg", "Natural headshot in a blue shirt"),
    image("s445439", "03-photo-03.jpg", "Smiling portrait against a warm backdrop"),
    image("s445439", "04-photo-04.jpg", "Young professional portrait against brick"),
    image("s194780", "01-photo-01.jpg", "Portrait in a burgundy blazer on grey"),
    image("s194780", "02-photo-02.jpg", "Seated portrait in a burgundy blazer"),
    image("s194780", "03-photo-03.jpg", "Portrait in a burgundy blazer on a textured wall"),
    image("s194780", "04-photo-04.jpg", "Full-length portrait in a burgundy blazer"),
  ],
};
