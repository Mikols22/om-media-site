import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4655-bradley-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4655-bradley-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4655-bradley-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4655-bradley-ct-doylestown",
  title: "4655 Bradley Ct, Doylestown",
  description:
    "Real estate photography of 4655 Bradley Ct, a two-story home with a fireplace family room and an open staircase in Doylestown, PA, listed by Dana Lansing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2022",
      date: "2022-01-04",
      source: { system: "hdphotohub", siteId: 446845 },
    },
  ],

  address: "4655 Bradley Ct, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4655 Bradley Ct for Dana Lansing in January 2022. The listing shows warm living spaces with hardwood floors, a gas fireplace family room, a sunlit staircase landing and a primary bath with a soaking tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with hardwood floors beside the front staircase"),
    image("main", "02-photo-02.jpg", "Living room with a grey sofa and bay window"),
    image("main", "03-photo-03.jpg", "Family room with a gas fireplace, mounted TV and round ottoman"),
    image("main", "04-photo-04.jpg", "Powder room with a dark wood vanity"),
    image("main", "05-photo-05.jpg", "Staircase landing looking down to the family room"),
    image("main", "06-photo-06.jpg", "Bathroom with a dark vanity and a plaid shower curtain"),
    image("main", "07-photo-07.jpg", "Primary bath with a soaking tub, glass shower and double vanity"),
    image("main", "08-photo-08.jpg", "Front of the home with a driveway and garden"),
  ],
};
