import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/events-lookaway-golf-club";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/events-lookaway-golf-club/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/events-lookaway-golf-club.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "events-lookaway-golf-club",
  title: "Events at Lookaway Golf Club",
  description:
    "Event photography at Lookaway Golf Club in New Hope, PA — holiday brunches with Santa, Mother’s Day portraits, the 25th-anniversary gala and member outings.",
  type: "Commercial",

  shoots: [
    {
      id: "crm-2026-12",
      label: "December 2026",
      date: "2026-12-06",
      source: { system: "crm", projectId: "cmwfeshow0001l207jj9ze7d2" },
    },
    {
      id: "crm-2026-05",
      label: "May 2026",
      date: "2026-05-10",
      source: { system: "crm", projectId: "cmnxo21600004l20462kljb4w" },
    },
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-07",
      source: { system: "hdphotohub", siteId: 2527263 },
    },
    {
      id: "s1890527",
      label: "May 2025",
      date: "2025-05-11",
      source: { system: "hdphotohub", siteId: 1890527 },
    },
    {
      id: "s1802091",
      label: "December 2024",
      date: "2024-12-01",
      source: { system: "hdphotohub", siteId: 1802091 },
    },
    {
      id: "s1473441",
      label: "May 2024",
      date: "2024-05-18",
      source: { system: "hdphotohub", siteId: 1473441 },
    },
    {
      id: "s1269725",
      label: "May 2024",
      date: "2024-05-12",
      source: { system: "hdphotohub", siteId: 1269725 },
    },
    {
      id: "s930677",
      label: "December 2023",
      date: "2023-12-03",
      source: { system: "hdphotohub", siteId: 930677 },
    },
    {
      id: "s884511",
      label: "May 2023",
      date: "2023-05-14",
      source: { system: "hdphotohub", siteId: 884511 },
    },
    {
      id: "s782819",
      label: "December 2022",
      date: "2022-12-04",
      source: { system: "hdphotohub", siteId: 782819 },
    },
    {
      id: "s466448",
      label: "May 2022",
      date: "2022-05-08",
      source: { system: "hdphotohub", siteId: 466448 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["events", "golf-courses"],
  services: ["Event photography"],

  credits: [
    {
      name: "Lookaway Golf Club",
      role: "Client",
    },
  ],

  intro: [
    "OM Media has photographed Lookaway Golf Club’s member events every season since 2022: Santa and Mrs. Claus by the clubhouse fireplace each December, family portraits on the lawn each May, and the club’s 25th-anniversary celebrations.",
    "Each event is shot as a set of polished family portraits members can keep, plus candid coverage the club uses for its own marketing.",
  ],

  images: [
    image("crm-2026-12", "01-photo-01.jpg", "Holiday brunch with Santa and Mrs. Claus at Lookaway Golf Club, family portrait photo 1"),
    image("crm-2026-12", "02-photo-02.jpg", "Holiday brunch with Santa and Mrs. Claus at Lookaway Golf Club, family portrait photo 2"),
    image("crm-2026-12", "03-photo-03.jpg", "Holiday brunch with Santa and Mrs. Claus at Lookaway Golf Club, family portrait photo 3"),
    image("crm-2026-12", "04-photo-04.jpg", "Holiday brunch with Santa and Mrs. Claus at Lookaway Golf Club, family portrait photo 4"),
    image("crm-2026-12", "05-photo-05.jpg", "Holiday brunch with Santa and Mrs. Claus at Lookaway Golf Club, family portrait photo 5"),
    image("crm-2026-12", "06-photo-06.jpg", "Holiday brunch with Santa and Mrs. Claus at Lookaway Golf Club, family portrait photo 6"),
    image("crm-2026-12", "07-photo-07.jpg", "Holiday brunch with Santa and Mrs. Claus at Lookaway Golf Club, family portrait photo 7"),
    image("crm-2026-12", "08-photo-08.jpg", "Holiday brunch with Santa and Mrs. Claus at Lookaway Golf Club, family portrait photo 8"),
    image("crm-2026-12", "09-photo-09.jpg", "Holiday brunch with Santa and Mrs. Claus at Lookaway Golf Club, family portrait photo 9"),
    image("crm-2026-12", "10-photo-10.jpg", "Holiday brunch with Santa and Mrs. Claus at Lookaway Golf Club, family portrait photo 10"),
    image("crm-2026-05", "01-photo-01.jpg", "Mother’s Day brunch portrait on the lawn at Lookaway Golf Club, family photo 1"),
    image("crm-2026-05", "02-photo-02.jpg", "Mother’s Day brunch portrait on the lawn at Lookaway Golf Club, family photo 2"),
    image("crm-2026-05", "03-photo-03.jpg", "Mother’s Day brunch portrait on the lawn at Lookaway Golf Club, family photo 3"),
    image("crm-2026-05", "04-photo-04.jpg", "Mother’s Day brunch portrait on the lawn at Lookaway Golf Club, family photo 4"),
    image("crm-2026-05", "05-photo-05.jpg", "Mother’s Day brunch portrait on the lawn at Lookaway Golf Club, family photo 5"),
    image("crm-2026-05", "06-photo-06.jpg", "Mother’s Day brunch portrait on the lawn at Lookaway Golf Club, family photo 6"),
    image("crm-2026-05", "07-photo-07.jpg", "Mother’s Day brunch portrait on the lawn at Lookaway Golf Club, family photo 7"),
    image("crm-2026-05", "08-photo-08.jpg", "Mother’s Day brunch portrait on the lawn at Lookaway Golf Club, family photo 8"),
    image("crm-2026-05", "09-photo-09.jpg", "Mother’s Day brunch portrait on the lawn at Lookaway Golf Club, family photo 9"),
    image("crm-2026-05", "10-photo-10.jpg", "Mother’s Day brunch portrait on the lawn at Lookaway Golf Club, family photo 10"),
    image("main", "01-photo-01.jpg", "Family photo with Santa and Mrs. Claus by the clubhouse fireplace, photo 1"),
    image("main", "02-photo-02.jpg", "Family photo with Santa and Mrs. Claus by the clubhouse fireplace, photo 2"),
    image("main", "03-photo-03.jpg", "Family photo with Santa and Mrs. Claus by the clubhouse fireplace, photo 3"),
    image("main", "04-photo-04.jpg", "Family photo with Santa and Mrs. Claus by the clubhouse fireplace, photo 4"),
    image("main", "05-photo-05.jpg", "Family photo with Santa and Mrs. Claus by the clubhouse fireplace, photo 5"),
    image("main", "06-photo-06.jpg", "Family photo with Santa and Mrs. Claus by the clubhouse fireplace, photo 6"),
    image("s1890527", "01-photo-01.jpg", "Spring family portrait in the Lookaway garden, photo 1"),
    image("s1890527", "02-photo-02.jpg", "Spring family portrait in the Lookaway garden, photo 2"),
    image("s1890527", "03-photo-03.jpg", "Spring family portrait in the Lookaway garden, photo 3"),
    image("s1890527", "04-photo-04.jpg", "Spring family portrait in the Lookaway garden, photo 4"),
    image("s1890527", "05-photo-05.jpg", "Spring family portrait in the Lookaway garden, photo 5"),
    image("s1890527", "06-photo-06.jpg", "Spring family portrait in the Lookaway garden, photo 6"),
    image("s1802091", "01-photo-01.jpg", "Holiday portrait with Santa beside the Christmas tree at Lookaway, photo 1"),
    image("s1802091", "02-photo-02.jpg", "Holiday portrait with Santa beside the Christmas tree at Lookaway, photo 2"),
    image("s1802091", "03-photo-03.jpg", "Holiday portrait with Santa beside the Christmas tree at Lookaway, photo 3"),
    image("s1802091", "04-photo-04.jpg", "Holiday portrait with Santa beside the Christmas tree at Lookaway, photo 4"),
    image("s1802091", "05-photo-05.jpg", "Holiday portrait with Santa beside the Christmas tree at Lookaway, photo 5"),
    image("s1802091", "06-photo-06.jpg", "Holiday portrait with Santa beside the Christmas tree at Lookaway, photo 6"),
    image("s1473441", "01-photo-01.jpg", "Floral and balloon arch at Lookaway’s 25th-anniversary gala"),
    image("s1473441", "02-photo-02.jpg", "Guests posing at the anniversary gala entrance"),
    image("s1473441", "03-photo-03.jpg", "Gala welcome sign framed in white balloons"),
    image("s1473441", "04-photo-04.jpg", "Pianist performing at the Lookaway anniversary gala"),
    image("s1473441", "05-photo-05.jpg", "Golfers posing on the course at the Lookaway member outing"),
    image("s1473441", "06-photo-06.jpg", "Foursome in matching red shirts at the Lookaway outing"),
    image("s1269725", "01-photo-01.jpg", "Members’ holiday family portrait in the Lookaway clubhouse, photo 1"),
    image("s1269725", "02-photo-02.jpg", "Members’ holiday family portrait in the Lookaway clubhouse, photo 2"),
    image("s1269725", "03-photo-03.jpg", "Members’ holiday family portrait in the Lookaway clubhouse, photo 3"),
    image("s1269725", "04-photo-04.jpg", "Members’ holiday family portrait in the Lookaway clubhouse, photo 4"),
    image("s1269725", "05-photo-05.jpg", "Members’ holiday family portrait in the Lookaway clubhouse, photo 5"),
    image("s1269725", "06-photo-06.jpg", "Members’ holiday family portrait in the Lookaway clubhouse, photo 6"),
    image("s930677", "01-photo-01.jpg", "Santa greeting children at the Lookaway holiday brunch, photo 1"),
    image("s930677", "02-photo-02.jpg", "Santa greeting children at the Lookaway holiday brunch, photo 2"),
    image("s930677", "03-photo-03.jpg", "Santa greeting children at the Lookaway holiday brunch, photo 3"),
    image("s930677", "04-photo-04.jpg", "Santa greeting children at the Lookaway holiday brunch, photo 4"),
    image("s930677", "05-photo-05.jpg", "Santa greeting children at the Lookaway holiday brunch, photo 5"),
    image("s930677", "06-photo-06.jpg", "Santa greeting children at the Lookaway holiday brunch, photo 6"),
    image("s884511", "01-photo-01.jpg", "Spring family portrait on the Lookaway lawn, photo 1"),
    image("s884511", "02-photo-02.jpg", "Spring family portrait on the Lookaway lawn, photo 2"),
    image("s884511", "03-photo-03.jpg", "Spring family portrait on the Lookaway lawn, photo 3"),
    image("s884511", "04-photo-04.jpg", "Spring family portrait on the Lookaway lawn, photo 4"),
    image("s884511", "05-photo-05.jpg", "Spring family portrait on the Lookaway lawn, photo 5"),
    image("s884511", "06-photo-06.jpg", "Spring family portrait on the Lookaway lawn, photo 6"),
    image("s782819", "01-photo-01.jpg", "Holiday family portrait in the Lookaway clubhouse, photo 1"),
    image("s782819", "02-photo-02.jpg", "Holiday family portrait in the Lookaway clubhouse, photo 2"),
    image("s782819", "03-photo-03.jpg", "Holiday family portrait in the Lookaway clubhouse, photo 3"),
    image("s782819", "04-photo-04.jpg", "Holiday family portrait in the Lookaway clubhouse, photo 4"),
    image("s782819", "05-photo-05.jpg", "Holiday family portrait in the Lookaway clubhouse, photo 5"),
    image("s782819", "06-photo-06.jpg", "Holiday family portrait in the Lookaway clubhouse, photo 6"),
    image("s466448", "01-photo-01.jpg", "Holiday family portrait in the Lookaway clubhouse, photo 7"),
    image("s466448", "02-photo-02.jpg", "Holiday family portrait in the Lookaway clubhouse, photo 8"),
    image("s466448", "03-photo-03.jpg", "Holiday family portrait in the Lookaway clubhouse, photo 9"),
    image("s466448", "04-photo-04.jpg", "Holiday family portrait in the Lookaway clubhouse, photo 10"),
    image("s466448", "05-photo-05.jpg", "Holiday family portrait in the Lookaway clubhouse, photo 11"),
    image("s466448", "06-photo-06.jpg", "Holiday family portrait in the Lookaway clubhouse, photo 12"),
  ],
};
