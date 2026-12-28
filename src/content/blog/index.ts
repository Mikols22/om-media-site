import type { BlogPost } from "./types";
import { speakeasyLowerLevel } from "./posts/a-speakeasy-downstairs-lakeside-custom-homes-renovation";
import { benMaurerReputation } from "./posts/ben-maurer-building-a-trades-business-that-lasts";
import { realEstatePhotographyGuide } from "./posts/complete-guide-to-real-estate-photography-for-realtors";
import { socialMediaMarketingGuide } from "./posts/social-media-marketing-for-realtors-builders-designers-and-restaurants";
import { turbyfillRemodel } from "./posts/stephen-turbyfill-great-remodel-vs-expensive-mistake";
import { customMillwork } from "./posts/why-custom-millwork-is-a-top-luxury-home-investment";
import { farmStaySightUnseen } from "./posts/photographing-a-farm-stay-guests-book-sight-unseen";
import { hotelPhotographyBookings } from "./posts/why-hotels-need-professional-photography-to-increase-bookings";
import { interiorDesignerPhotography } from "./posts/why-interior-designers-need-professional-photography";
import { bucksCountyListingsSellFaster } from "./posts/why-professional-real-estate-photography-sells-homes-faster-in-bucks-county";
import { gemmiGroundUpNewHope } from "./posts/john-gemmi-ground-up-build-new-hope";
import { thackraySubscriptionHandyman } from "./posts/jay-thackray-subscription-handyman-model-explained";

// Newest first. Add new posts to this array; ordering is derived from `date`.
export const blogPosts: BlogPost[] = [
  thackraySubscriptionHandyman,
  gemmiGroundUpNewHope,
  farmStaySightUnseen,
  speakeasyLowerLevel,
  benMaurerReputation,
  turbyfillRemodel,
  customMillwork,
  socialMediaMarketingGuide,
  realEstatePhotographyGuide,
  interiorDesignerPhotography,
  hotelPhotographyBookings,
  bucksCountyListingsSellFaster,
].sort((a, b) => (a.date < b.date ? 1 : -1));

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
