import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2101-market-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2101-market-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2101-market-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2101-market-st-philadelphia",
  title: "2101 Market St, Philadelphia",
  description:
    "A corner condominium high above Market Street — a white kitchen with a waterfall island, floor-to-ceiling glass and a balcony over the skyline.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2025",
      date: "2025-08-20",
      source: { system: "hdphotohub", siteId: 2475153 },
    },
    {
      id: "s2242384",
      label: "May 2025",
      date: "2025-05-27",
      source: { system: "hdphotohub", siteId: 2242384 },
    },
    {
      id: "s2164875",
      label: "April 2025",
      date: "2025-04-28",
      source: { system: "hdphotohub", siteId: 2164875 },
    },
    {
      id: "s1452750",
      label: "May 2024",
      date: "2024-05-02",
      source: { system: "hdphotohub", siteId: 1452750 },
    },
    {
      id: "s598400",
      label: "June 2022",
      date: "2022-06-06",
      source: { system: "hdphotohub", siteId: 598400 },
    },
    {
      id: "s454597",
      date: "2022-01-19",
      source: { system: "hdphotohub", siteId: 454597 },
    },
    {
      id: "s388329",
      label: "October 2021",
      date: "2021-10-06",
      source: { system: "hdphotohub", siteId: 388329 },
    },
    {
      id: "s360486",
      label: "August 2021",
      date: "2021-08-31",
      source: { system: "hdphotohub", siteId: 360486 },
    },
  ],

  address: "2101 Market St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kristen Foote",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A modern apartment in a new Center City tower: an open plan wrapped in glass, a long white kitchen, marble baths, and a balcony looking across the city at sunset.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2101 Market St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "2101 Market St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "2101 Market St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "2101 Market St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "2101 Market St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "2101 Market St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "2101 Market St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "2101 Market St, Philadelphia — photo 8"),
    image("s2242384", "01-photo-01.jpg", "2101 Market St, Philadelphia — photo 1"),
    image("s2242384", "02-photo-02.jpg", "2101 Market St, Philadelphia — photo 2"),
    image("s2242384", "03-photo-03.jpg", "2101 Market St, Philadelphia — photo 3"),
    image("s2242384", "04-photo-04.jpg", "2101 Market St, Philadelphia — photo 4"),
    image("s2242384", "05-photo-05.jpg", "2101 Market St, Philadelphia — photo 5"),
    image("s2242384", "06-photo-06.jpg", "2101 Market St, Philadelphia — photo 6"),
    image("s2242384", "07-photo-07.jpg", "2101 Market St, Philadelphia — photo 7"),
    image("s2242384", "08-photo-08.jpg", "2101 Market St, Philadelphia — photo 8"),
    image("s2164875", "01-photo-01.jpg", "2101 Market St, Philadelphia — photo 1"),
    image("s2164875", "02-photo-02.jpg", "2101 Market St, Philadelphia — photo 2"),
    image("s2164875", "03-photo-03.jpg", "2101 Market St, Philadelphia — photo 3"),
    image("s2164875", "04-photo-04.jpg", "2101 Market St, Philadelphia — photo 4"),
    image("s2164875", "05-photo-05.jpg", "2101 Market St, Philadelphia — photo 5"),
    image("s2164875", "06-photo-06.jpg", "2101 Market St, Philadelphia — photo 6"),
    image("s2164875", "07-photo-07.jpg", "2101 Market St, Philadelphia — photo 7"),
    image("s2164875", "08-photo-08.jpg", "2101 Market St, Philadelphia — photo 8"),
    image("s1452750", "01-photo-01.jpg", "2101 Market St, Philadelphia — photo 1"),
    image("s1452750", "02-photo-02.jpg", "2101 Market St, Philadelphia — photo 2"),
    image("s1452750", "03-photo-03.jpg", "2101 Market St, Philadelphia — photo 3"),
    image("s1452750", "04-photo-04.jpg", "2101 Market St, Philadelphia — photo 4"),
    image("s1452750", "05-photo-05.jpg", "2101 Market St, Philadelphia — photo 5"),
    image("s1452750", "06-photo-06.jpg", "2101 Market St, Philadelphia — photo 6"),
    image("s1452750", "07-photo-07.jpg", "2101 Market St, Philadelphia — photo 7"),
    image("s1452750", "08-photo-08.jpg", "2101 Market St, Philadelphia — photo 8"),
    image("s598400", "01-photo-01.jpg", "2101 Market St, Philadelphia — photo 1"),
    image("s598400", "02-photo-02.jpg", "2101 Market St, Philadelphia — photo 2"),
    image("s598400", "03-photo-03.jpg", "2101 Market St, Philadelphia — photo 3"),
    image("s598400", "04-photo-04.jpg", "2101 Market St, Philadelphia — photo 4"),
    image("s598400", "05-photo-05.jpg", "2101 Market St, Philadelphia — photo 5"),
    image("s598400", "06-photo-06.jpg", "2101 Market St, Philadelphia — photo 6"),
    image("s598400", "07-photo-07.jpg", "2101 Market St, Philadelphia — photo 7"),
    image("s598400", "08-photo-08.jpg", "2101 Market St, Philadelphia — photo 8"),
    image("s454597", "01-kitchen.jpg", "The kitchen and its long island"),
    image("s454597", "02-dining.jpg", "The dining area and skyline"),
    image("s454597", "03-open-plan.jpg", "The open plan"),
    image("s454597", "04-living-room.jpg", "The living room"),
    image("s454597", "05-balcony-view.jpg", "The view from the balcony"),
    image("s454597", "06-balcony.jpg", "The balcony"),
    image("s454597", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("s454597", "08-primary-bath.jpg", "The primary bath"),
    image("s454597", "09-bath.jpg", "A bath"),
    image("s454597", "10-entrance.jpg", "The building entrance"),
    image("s388329", "01-photo-01.jpg", "2101 Market St, Philadelphia — photo 1"),
    image("s388329", "02-photo-02.jpg", "2101 Market St, Philadelphia — photo 2"),
    image("s388329", "03-photo-03.jpg", "2101 Market St, Philadelphia — photo 3"),
    image("s388329", "04-photo-04.jpg", "2101 Market St, Philadelphia — photo 4"),
    image("s388329", "05-photo-05.jpg", "2101 Market St, Philadelphia — photo 5"),
    image("s388329", "06-photo-06.jpg", "2101 Market St, Philadelphia — photo 6"),
    image("s388329", "07-photo-07.jpg", "2101 Market St, Philadelphia — photo 7"),
    image("s388329", "08-photo-08.jpg", "2101 Market St, Philadelphia — photo 8"),
    image("s360486", "01-photo-01.jpg", "2101 Market St, Philadelphia — photo 1"),
    image("s360486", "02-photo-02.jpg", "2101 Market St, Philadelphia — photo 2"),
    image("s360486", "03-photo-03.jpg", "2101 Market St, Philadelphia — photo 3"),
    image("s360486", "04-photo-04.jpg", "2101 Market St, Philadelphia — photo 4"),
    image("s360486", "05-photo-05.jpg", "2101 Market St, Philadelphia — photo 5"),
    image("s360486", "06-photo-06.jpg", "2101 Market St, Philadelphia — photo 6"),
    image("s360486", "07-photo-07.jpg", "2101 Market St, Philadelphia — photo 7"),
    image("s360486", "08-photo-08.jpg", "2101 Market St, Philadelphia — photo 8"),
  ],
};
