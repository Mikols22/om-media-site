import type { BlogPost } from "../types";
import { getAssetUrl } from "@/lib/assets";

// The project's own gallery images, already on B2 — no second copy of the
// same photographs in public/, which is where this repo's image weight has
// been accumulating.
const img = (name: string) =>
  getAssetUrl(
    `Galleries/projects/none-such-farms-buckingham/main/${name}`,
    `/images/blog/none-such/${name}`,
  );

export const farmStaySightUnseen: BlogPost = {
  slug: "photographing-a-farm-stay-guests-book-sight-unseen",
  title: "Photographing a Farm Stay Guests Book Sight Unseen",
  description:
    "A whole-house booking is a bigger decision than a hotel room, and the photos have to answer more questions. What we shot at The Farm House at None Such.",
  date: "2026-12-12",
  author: "Oscar Mikols",
  category: "Hospitality",
  tags: ["Hospitality", "Bucks County", "Vacation Rentals", "Interior Photography", "Direct Booking"],
  hero: {
    src: img("01-porch-dinner.jpg"),
    alt: "The porch at The Farm House at None Such set for dinner, looking out over the fields in Buckingham, PA",
  },
  blocks: [
    { type: "p", text: "The Yerkes family have farmed on York Road in Buckingham for three generations. This winter the farmhouse opens to overnight guests — five bedrooms, the whole house to one party, sleeping up to fourteen." },
    { type: "p", text: "We photographed it in December. What follows is less about the house than about the brief, because a property guests rent whole, online, from a distance, is a different photographic problem to a hotel, and most of the places doing it get the order of operations wrong." },

    { type: "h2", text: "A Whole House Is a Bigger Decision Than a Room" },
    { type: "p", text: "Booking a hotel room is close to risk-free. It is one night, one person's money, and if the room disappoints you shrug and leave in the morning." },
    { type: "p", text: "Booking a whole house is not that. It is usually several thousand dollars, several families, a weekend that someone has organised and will be held responsible for. The person clicking book is carrying everyone else's expectations, and they are making the decision entirely from photographs." },
    { type: "p", text: "That changes what the photographs have to do. A hotel shoot sells a feeling. A whole-house shoot has to answer questions — where does everyone sleep, where do fourteen people eat, is there somewhere to sit when it rains, is the kitchen capable of a real dinner. Mood alone leaves all of that unanswered, and an unanswered question is a booking that goes somewhere else." },

    { type: "h2", text: "Shoot the Porch Before the Bedrooms" },
    { type: "p", text: "Anyone choosing where to stay is really choosing where they will sit at six in the evening." },
    { type: "p", text: "That is the frame people return to. Not the bed — the place they picture themselves in with a drink after the driving is done. At None Such that is the porch, looking out over the farm, so the porch was shot late in the day with the table already laid rather than empty at noon." },
    { type: "p", text: "The empty version is the more common photograph and the weaker one. An empty porch is architecture. A laid table is an evening, and the evening is the thing being sold." },
    { type: "image", src: img("02-porch-view.jpg"), alt: "The view across the fields from the porch at The Farm House at None Such" },

    { type: "h2", text: "Guest Rooms Square-On, Not at an Angle" },
    { type: "p", text: "Guest rooms are photographed straight into the corner or straight down the wall, flat to the room, and kept quiet." },
    { type: "p", text: "A bedroom shot at a dramatic angle looks like it is hiding something, because usually it is. Straight-on is harder — it shows you the real proportions and gives you nowhere to put a wide lens to make a small room generous — but it reads as honest, and honest is what a guest is buying when they cannot walk through the house first." },
    { type: "p", text: "The rooms here make it easy. Green in one, blue toile in another, each one its own thing rather than four versions of the same beige. A house where every bedroom is identical photographs as a hotel, and whoever is sorting out who sleeps where has nothing to go on." },
    { type: "image", src: img("08-blue-room-toile.jpg"), alt: "A guest bedroom in blue toile at The Farm House at None Such" },

    { type: "h2", text: "The Kitchen Is Doing More Work Than It Looks" },
    { type: "p", text: "There is a professional range in this farmhouse, and it earned its own frame." },
    { type: "p", text: "A serious range in a rental says something no caption can: that the house expects you to cook properly in it. For a group of fourteen that is most of the holiday — one long dinner someone actually made. Photograph the kitchen as a passing detail and you have thrown away the argument." },
    { type: "image", src: img("04-kitchen-range.jpg"), alt: "The kitchen and its professional range at The Farm House at None Such" },

    { type: "h2", text: "The Film" },
    { type: "p", text: "Stills answer the questions. The film does the thing stills cannot, which is show you how the house feels to move through — the walk onto the porch, the light crossing the rooms, the fields past the rail." },
    { type: "video", youTubeId: "xEdM1CQkTo0", title: "The Farm House at None Such — a Bucks County farm stay" },

    { type: "h2", text: "If You Rent a Property Online" },
    { type: "p", text: "Whether it is a farmhouse, a shore house or a cabin, the same things decide it:" },
    { type: "ul", items: [
      "Lead with the place people will sit in the evening, not the front elevation. The exterior proves the house exists; the porch or the fire or the terrace is what gets booked.",
      "Photograph every bedroom, separately and square-on. Whoever books is allocating rooms to real people and needs to tell them apart.",
      "Show the kitchen as if someone will cook in it, because they will.",
      "Shoot at the hour the house is actually used. Midday light is the easiest to work in and the least persuasive.",
      "Leave something unstyled. A house that looks untouched reads as a showroom, and a guest cannot imagine putting a bag down in it.",
    ] },

    { type: "h2", text: "Why This Matters More Than the Listing Platform" },
    { type: "p", text: "Every booking platform shows the same houses in the same grid at the same size. The only variable you control is the photograph in that grid, and the only thing it has to do is earn one click." },
    { type: "p", text: "After the click, the set either answers the questions or it does not. Owners spend a great deal on listing fees and comparatively nothing on the images those fees are spent promoting, which is the wrong way round." },

    { type: "note", text: "See the full set from this shoot on the project page: /work/none-such-farms-buckingham" },
  ],
};
