import {
  LOCAL_BUSINESS_INFO,
  SOCIAL_PROFILE_URLS,
} from "@/content/localSeo";
import { LOGO_URL } from "@/lib/assets";
import { SITE_URL } from "@/lib/site";

/**
 * Sitewide Organization schema, emitted once in the root layout. This is the
 * brand-level entity; the per-page LocalBusiness schema in
 * localBusinessSchema.ts describes individual service offerings.
 */
export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: LOCAL_BUSINESS_INFO.name,
    alternateName: "OM Media",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: LOGO_URL },
    email: LOCAL_BUSINESS_INFO.email,
    telephone: LOCAL_BUSINESS_INFO.telephone,
    sameAs: SOCIAL_PROFILE_URLS,
    address: {
      "@type": "PostalAddress",
      streetAddress: LOCAL_BUSINESS_INFO.streetAddress,
      addressLocality: LOCAL_BUSINESS_INFO.addressLocality,
      addressRegion: LOCAL_BUSINESS_INFO.addressRegion,
      postalCode: LOCAL_BUSINESS_INFO.postalCode,
      addressCountry: LOCAL_BUSINESS_INFO.addressCountry,
    },
    founder: { "@type": "Person", name: "Oscar Mikols" },
  };
}
