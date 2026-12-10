import { SITE_URL } from "@/lib/site";
import { youTubeThumbnail, type LibraryVideo } from "@/content/videoLibrary";

/**
 * ItemList of VideoObjects for a page that lists videos. This is what makes
 * the library eligible for video results in Google rather than reading as a
 * page of thumbnails.
 *
 * NOTE: `uploadDate` is omitted because we don't hold publish dates for the
 * library — they live in YouTube. Google treats uploadDate as required for
 * full video rich-result eligibility, so Search Console will likely flag
 * these as "missing field uploadDate". To close that out, pull publish dates
 * via the YouTube Data API (videos.list, part=snippet) into videoLibrary.ts
 * as a `publishedAt` field and pass it through here.
 */
export function buildVideoListSchema({
  videos,
  path,
  listName,
}: {
  videos: LibraryVideo[];
  path: string;
  listName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    url: `${SITE_URL}${path}`,
    numberOfItems: videos.length,
    itemListElement: videos.map((video, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "VideoObject",
        name: video.title,
        description: `${video.title} — produced by OM Media.`,
        thumbnailUrl: [youTubeThumbnail(video.id)],
        embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
        contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
        genre: video.categories,
      },
    })),
  };
}

/**
 * VideoObject for a single embedded video on a page (e.g. the Warwick Farm
 * film on /portfolio/food-and-bev). Unlike the library list above, this one
 * can carry a real `uploadDate` — pass it and the video is eligible for a
 * full video rich result instead of being flagged for the missing field.
 */
export function buildVideoSchema({
  youTubeId,
  title,
  description,
  uploadDate,
  duration,
}: {
  youTubeId: string;
  title: string;
  description?: string;
  uploadDate?: string;
  // ISO 8601, e.g. "PT2M" for two minutes.
  duration?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: title,
    description: description ?? `${title} — produced by OM Media.`,
    thumbnailUrl: [youTubeThumbnail(youTubeId)],
    embedUrl: `https://www.youtube-nocookie.com/embed/${youTubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${youTubeId}`,
    ...(uploadDate ? { uploadDate } : {}),
    ...(duration ? { duration } : {}),
  };
}
