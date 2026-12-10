import { LOCAL_BUSINESS_INFO } from "@/content/localSeo";
import { LOGO_URL } from "@/lib/assets";
import { SITE_URL } from "@/lib/site";
import type { BlogPost } from "@/content/blog/types";

export function buildArticleSchema(post: BlogPost) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: post.date,
    dateModified: post.date,
    image: post.hero.src,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    author: {
      "@type": "Person",
      name: post.author,
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: LOCAL_BUSINESS_INFO.name,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: LOGO_URL },
    },
  };
}
