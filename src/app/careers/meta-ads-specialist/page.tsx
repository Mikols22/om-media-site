import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RoleApplicationForm from "@/components/RoleApplicationForm";
import { RoleList, RoleSection } from "@/components/RoleSections";
import { roleBySlug } from "@/content/openRoles";
import { LOCAL_BUSINESS_INFO } from "@/content/localSeo";
import { ogPhoto } from "@/lib/ogImage";

const SLUG = "meta-ads-specialist";
const role = roleBySlug(SLUG);

const ogTitle = `${role?.title ?? "Open role"} — ${role?.employmentType ?? ""}`;

export const metadata: Metadata = {
  title: `${ogTitle} | OM Media`,
  description: role?.summary,
  alternates: { canonical: `/careers/${SLUG}` },
  openGraph: {
    title: ogTitle,
    description: role?.summary,
    type: "website",
    // Oscar's own artwork for this posting. A hand-made card for a specific
    // share beats anything generated, and this one is going out on social
    // where the image is most of why someone stops.
    images: ogPhoto(
      "/images/og/meta-ads-specialist.jpg",
      "OM Media is hiring a freelance Meta ads specialist",
    ),
  },
};

export default function MetaAdsSpecialistPage() {
  if (!role) notFound();

  // JobPosting markup so this is eligible for Google's jobs results. The
  // point of the page is applicants, and most people looking for freelance
  // ads work are searching rather than reading our footer.
  const jobPosting = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: [role.summary, ...role.intro].join(" "),
    datePosted: role.datePosted,
    employmentType: role.schemaEmploymentType,
    hiringOrganization: {
      "@type": "Organization",
      name: LOCAL_BUSINESS_INFO.name,
      sameAs: "https://www.om-media.com",
    },
    jobLocationType: "TELECOMMUTE",
    applicantLocationRequirements: { "@type": "Country", name: "USA" },
    directApply: true,
  };

  return (
    <main className="bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPosting) }}
      />

      <div className="mx-auto max-w-3xl px-6 py-28 lg:px-12 lg:py-36">
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/40">
          Open role
        </p>
        <h1 className="mt-6 font-display text-4xl leading-[1.03] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
          {role.title}
        </h1>
        <p className="mt-5 text-sm uppercase tracking-[0.18em] text-white/45">
          {role.employmentType} · {role.locationNote}
        </p>

        <div className="mt-10 space-y-5">
          {role.intro.map((paragraph) => (
            <p key={paragraph} className="text-lg font-light leading-relaxed text-white/75">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-16 space-y-12">
          <RoleSection title="What you would do">
            <RoleList items={role.responsibilities} />
          </RoleSection>

          {/* Its own section on purpose. The single most common reason a good
              ads freelancer turns down agency work is being quietly made
              responsible for creative as well. Saying so plainly is the
              difference between the right applicants and all of them. */}
          <RoleSection title={role.notYourJob.heading}>
            <p className="leading-relaxed text-white/70">{role.notYourJob.detail}</p>
          </RoleSection>

          <RoleSection title="What we are looking for">
            <RoleList items={role.lookingFor} />
          </RoleSection>

          <RoleSection title="How it works">
            <RoleList items={role.howItWorks} />
          </RoleSection>

          <RoleSection title="Apply">
            <p className="mb-10 leading-relaxed text-white/70">
              Send us the short version. We would rather see one account you
              ran well than a list of everything you have touched.
            </p>
            <RoleApplicationForm role={role.title} />
          </RoleSection>
        </div>
      </div>
    </main>
  );
}
