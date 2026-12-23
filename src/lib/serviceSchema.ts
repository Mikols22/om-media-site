import { LOCAL_BUSINESS_INFO } from "@/content/localSeo";
import { SITE_URL } from "@/lib/site";

/**
 * schema.org Service for a /services/* offer page. LocalBusiness (see
 * localBusinessSchema.ts) says who OM Media is; this says what the page
 * sells and to whom, which is what search and AI answers quote when someone
 * asks "who photographs X near Y". Keep `serviceType` to the plain phrase a
 * buyer would search, and `audience` to the buyer's own name for themselves.
 */
export function buildServiceSchema({
  path,
  name,
  serviceType,
  description,
  areaServed,
  audience,
}: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  areaServed: readonly string[];
  audience: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    provider: {
      "@type": "LocalBusiness",
      name: LOCAL_BUSINESS_INFO.name,
      url: SITE_URL,
    },
    areaServed: areaServed.map((area) => ({ "@type": "Place", name: area })),
    audience: { "@type": "Audience", audienceType: audience },
  };
}
