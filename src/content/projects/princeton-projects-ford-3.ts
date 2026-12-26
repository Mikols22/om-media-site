import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/princeton-projects-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/princeton-projects-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/princeton-projects-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "princeton-projects-ford-3",
  title: "Princeton Projects — Ford 3 Architects",
  description:
    "Architectural photography of projects in and around Princeton, NJ, by Ford 3 Architects — a pavilion, a historic stone school, residences and a bank branch — photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-18",
      source: { system: "hdphotohub", siteId: 898863 },
    },
    {
      id: "s789281",
      label: "November 2022",
      date: "2022-11-11",
      source: { system: "hdphotohub", siteId: 789281 },
    },
    {
      id: "s789273",
      label: "November 2022",
      date: "2022-11-11",
      source: { system: "hdphotohub", siteId: 789273 },
    },
    {
      id: "s251842",
      label: "April 2021",
      date: "2021-04-30",
      source: { system: "hdphotohub", siteId: 251842 },
    },
  ],

  locality: "Princeton, NJ",

  industries: ["architecture", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ford 3 Architects",
      role: "Architect",
    },
  ],

  intro: [
    "OM Media photographed these Ford 3 Architects projects between April 2021 and March 2023.",
    "The photos follow a curved-roof pavilion from steel frame to cladding, renovated classrooms inside a historic stone building, warm modern residential interiors and a bright street-front bank branch.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Steel frame of a pavilion with a curved canopy roof under construction"),
    image("main", "02-photo-02.jpg", "Pavilion with a curved roof and timber ribs beside a parking lot"),
    image("main", "03-photo-03.jpg", "Cream façade panels with a curved diamond motif"),
    image("main", "04-photo-04.jpg", "Corridor with a view to a green door during construction"),
    image("main", "05-photo-05.jpg", "Loader on a construction site beside a white house"),
    image("main", "06-photo-06.jpg", "Worker grading a site along a fence line"),
    image("s789281", "01-photo-01.jpg", "Historic stone building with a gabled roof on a green lawn"),
    image("s789281", "02-photo-02.jpg", "Renovated classroom with lab tables and linear lights"),
    image("s789281", "03-photo-03.jpg", "Classroom with arched windows and high tables"),
    image("s789281", "04-photo-04.jpg", "Classroom with timber columns and black chairs"),
    image("s789281", "05-photo-05.jpg", "Bright classroom with tall windows and a whiteboard"),
    image("s789281", "06-photo-06.jpg", "Historic stone building framed by trees"),
    image("s789273", "01-photo-01.jpg", "Living room with a fireplace, built-in shelving and grey sofa"),
    image("s789273", "02-photo-02.jpg", "Linear fireplace and wood shelving with books"),
    image("s789273", "03-photo-03.jpg", "Dining area with wood slat screens and a fireplace beyond"),
    image("s789273", "04-photo-04.jpg", "Kitchen with a wood island, stools and pendant lights"),
    image("s789273", "05-photo-05.jpg", "Open dining and living space with wood accents"),
    image("s789273", "06-photo-06.jpg", "Bathroom with a long white vanity and tiled shower"),
    image("s251842", "01-photo-01.jpg", "Conference room with a long table and screens"),
    image("s251842", "02-photo-02.jpg", "Sunroom with vaulted timber ceiling and seating"),
    image("s251842", "03-photo-03.jpg", "Bright corridor with light wood floors"),
    image("s251842", "04-photo-04.jpg", "Shingled house with a lawn under a blue sky"),
    image("s251842", "05-photo-05.jpg", "Office with filing cabinets and a desk"),
    image("s251842", "06-photo-06.jpg", "Bank branch street front with an ATM"),
  ],
};
