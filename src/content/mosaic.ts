import { getAssetUrl } from "@/lib/assets";

/** One tile in an ImageMosaic (see components/ImageMosaic.tsx). */
export type MosaicTile = {
  src: string;
  alt: string;
  title: string;
  place?: string;
  href?: string;
};

/**
 * URL for a photograph in a generated project's gallery (B2-hosted, with the
 * local public/ fallback). `shoot` is the project's shoot id — "main" for
 * most; CRM-imported shoots use ids like "crm-2026-08".
 */
export const projectImage = (slug: string, file: string, shoot = "main") =>
  getAssetUrl(
    `Galleries/projects/${slug}/${shoot}/${file}`,
    `/images/projects/${slug}/${shoot}/${file}`,
  );
