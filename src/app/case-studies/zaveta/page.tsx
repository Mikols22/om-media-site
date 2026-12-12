import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { project as princeton } from "@/content/projects/new-build-princeton-zaveta";
import { project as washingtonCrossing } from "@/content/projects/new-build-washington-crossing";
import { missingFromZaveta, zaveta } from "@/content/caseStudies/zaveta";

/**
 * A case study for outreach emails. Not part of the site.
 *
 * NOT INDEXED, AND NOT VIA ROBOTS.TXT. The brief asked for a robots.txt
 * disallow as well, and that would have worked against the goal twice over:
 * robots.txt is public, so listing the path advertises the exact URL we are
 * keeping quiet; and blocking the crawl stops Google ever reading the
 * noindex, so a page someone links to can be indexed with no instruction to
 * drop it. Disallow plus noindex smothers the signal it depends on.
 *
 * What keeps it out of search is the robots meta below, absence from the
 * sitemap (which is an allowlist — see src/app/sitemap.ts), and no internal
 * link anywhere. Do not add it to the nav, the footer or the sitemap.
 *
 * GAPS ARE VISIBLE ON PURPOSE. Everything OM Media has not supplied renders
 * as a TODO block rather than being omitted, because an omitted section looks
 * finished. The banner at the top lists them all, so this cannot be sent by
 * mistake while it is still half-built.
 */
export const metadata: Metadata = {
  title: `${zaveta.client} — Case Study | OM Media`,
  description: `How OM Media runs social media for ${zaveta.client}.`,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

const LABEL = "text-[11px] uppercase tracking-[0.28em] text-white/45";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-white/10 pt-10">
      <h2 className={LABEL}>{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** Unmissable on purpose. A gap should never look like a finished section. */
function Todo({ needs }: { needs: string }) {
  return (
    <div className="border border-amber-400/40 bg-amber-400/5 p-6">
      <p className="text-[11px] uppercase tracking-[0.28em] text-amber-300/90">
        To do — not for sending
      </p>
      <p className="mt-3 leading-relaxed text-amber-100/80">{needs}</p>
    </div>
  );
}

export default function ZavetaCaseStudy() {
  const gaps = missingFromZaveta();
  const hero = princeton.images[0];

  return (
    <main className="bg-black">
      {gaps.length > 0 && (
        <div className="border-b border-amber-400/30 bg-amber-400/10 px-6 py-5 lg:px-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-amber-300">
            Draft — {gaps.length} item{gaps.length === 1 ? "" : "s"} outstanding
          </p>
          <ul className="mt-3 space-y-1 text-sm text-amber-100/80">
            {gaps.map((gap) => (
              <li key={gap}>— {gap}</li>
            ))}
          </ul>
        </div>
      )}

      {hero && (
        <div className="relative h-[62vh] min-h-[380px] w-full overflow-hidden sm:h-[72vh]">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30" />
          <div className="absolute inset-x-0 bottom-0 px-6 pb-12 lg:px-12 lg:pb-16">
            <p className={LABEL}>Case study</p>
            <h1 className="mt-5 max-w-[16ch] font-display text-4xl leading-[1.0] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
              {zaveta.client}
            </h1>
            <p className="mt-4 text-sm lowercase tracking-[0.12em] text-white/50">
              {zaveta.theirLine}
            </p>
            {zaveta.since && (
              <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-white/40">
                Social media management since {zaveta.since}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-3xl px-6 py-20 lg:px-12 lg:py-28">
        <div className="space-y-5">
          {zaveta.intro.map((paragraph) => (
            <p
              key={paragraph}
              className="text-lg font-light leading-relaxed text-white/75"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-16 space-y-12">
          <Section title="Before">
            {zaveta.before ? (
              <div className="space-y-5">
                {zaveta.before.map((p) => (
                  <p key={p} className="leading-relaxed text-white/70">{p}</p>
                ))}
              </div>
            ) : (
              <Todo needs="What their social looked like at the start of 2024, when OM Media took over — follower count and how often they were posting. Needed because every figure on this page is measured against that period, and without it the growth has no floor." />
            )}
          </Section>

          <Section title="What we published">
            <div className="flex flex-wrap gap-x-16 gap-y-8">
              {zaveta.published.items.map((item) => (
                <div key={item.kind}>
                  <p className="font-display text-4xl leading-none tracking-[-0.02em] text-white">
                    {item.count}
                  </p>
                  <p className="mt-3 text-white/70">{item.kind}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-white/40">
              {zaveta.published.note}
            </p>
            {!zaveta.deliverables && (
              <div className="mt-8">
                <Todo needs="Confirm the monthly deliverables actually running — content days, posts a month, cadence, who is on the account. The counts above are what the platform recorded as published, which is a different claim from what the package promises." />
              </div>
            )}
          </Section>

          <Section title="Results">
            {zaveta.figures ? (
              <div className="grid gap-10 sm:grid-cols-2">
                {zaveta.figures.map((figure) => (
                  <div key={figure.label}>
                    <p className="font-display text-5xl leading-none tracking-[-0.02em] text-white lg:text-6xl">
                      {figure.value}
                    </p>
                    <p className="mt-4 text-white/70">{figure.label}</p>
                    <p className="mt-1 text-sm text-white/40">{figure.period}</p>
                  </div>
                ))}
              </div>
            ) : (
              <Todo needs="Two to four measured figures, each with the window it covers." />
            )}

          </Section>

          {zaveta.audience && (
            <Section title="Who is actually watching">
              <p className="max-w-2xl leading-relaxed text-white/70">
                {zaveta.audience.summary}
              </p>
              <table className="mt-8 w-full text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="pb-3 text-[11px] font-normal uppercase tracking-[0.18em] text-white/35">
                      Followers by town
                    </th>
                    <th className="pb-3 text-right text-[11px] font-normal uppercase tracking-[0.18em] text-white/35">
                      Facebook
                    </th>
                    <th className="pb-3 text-right text-[11px] font-normal uppercase tracking-[0.18em] text-white/35">
                      Instagram
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {zaveta.audience.cities.map((city) => (
                    <tr key={city.name} className="border-b border-white/5">
                      <td className="py-3 text-white/75">{city.name}</td>
                      <td className="py-3 text-right text-white/55">{city.facebook}</td>
                      <td className="py-3 text-right text-white/55">{city.instagram}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Section>
          )}

          {zaveta.topPosts && (
            <Section title="The posts that carried it">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="pb-3 text-[11px] font-normal uppercase tracking-[0.18em] text-white/35">
                      Post
                    </th>
                    <th className="pb-3 text-right text-[11px] font-normal uppercase tracking-[0.18em] text-white/35">
                      Views
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {zaveta.topPosts.map((post) => (
                    <tr key={post.title} className="border-b border-white/5">
                      <td className="py-4 pr-4 align-top text-white/75">
                        {post.title}
                        <span className="mt-1 block text-sm text-white/35">
                          {post.where} · {post.date}
                        </span>
                      </td>
                      <td className="py-4 text-right align-top font-display text-xl text-white">
                        {post.views}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-6 text-sm text-white/40">
                Real builds, in progress. Every time.
              </p>
            </Section>
          )}

          <Section title="The work">
            {zaveta.posts ? (
              <p className="text-white/70">{zaveta.posts.join(", ")}</p>
            ) : (
              <Todo needs="Links to three to six of these posts — Instagram permalinks, YouTube Short IDs, or the files. The table above names them and proves they performed, but a reader cannot watch a row in a table." />
            )}
          </Section>

          <Section title="In their words">
            {zaveta.quote ? (
              <figure>
                <blockquote className="font-display text-2xl leading-[1.25] tracking-[-0.01em] text-white sm:text-3xl">
                  “{zaveta.quote.text}”
                </blockquote>
                <figcaption className="mt-6 text-sm text-white/50">
                  {zaveta.quote.name} — {zaveta.quote.role}
                </figcaption>
              </figure>
            ) : (
              <Todo needs="A quote from Travis Zaveta, in his own words. If there isn't one, this section comes out rather than getting written for him." />
            )}
          </Section>
        </div>

        <section className="mt-16 border-t border-white/10 pt-10">
          <h2 className={LABEL}>The work</h2>

          {/* Mixed spans on purpose: six frames of one house at one size
              reads as a contact sheet, not a portfolio. */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {zaveta.gallery.map((slot) => {
              const source =
                slot.source === "princeton" ? princeton : washingtonCrossing;
              const image = source.images[slot.index];
              if (!image) return null;
              const wide = slot.span === "wide";
              return (
                <div
                  key={image.src}
                  className={`relative overflow-hidden ${
                    wide ? "aspect-[16/9] sm:col-span-2" : "aspect-[4/5]"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={
                      wide
                        ? "(max-width: 640px) 100vw, 672px"
                        : "(max-width: 640px) 100vw, 330px"
                    }
                    className="object-cover"
                  />
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-sm text-white/40">
            {washingtonCrossing.title} and {princeton.title} — two Zaveta
            builds, photographed by OM Media.
          </p>

          <div className="mt-10">
            {zaveta.video ? (
              <div className="relative aspect-[9/16] max-w-sm overflow-hidden bg-neutral-950">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${zaveta.video.youTubeId}?rel=0&playsinline=1`}
                  title={zaveta.video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            ) : (
              <Todo needs="A reel for the page. 3 Stonebridge Crossing is the obvious one — 59.8K views on Instagram, Zaveta's best post by a distance — but there is no file or permalink for it here. A YouTube Short ID is the easiest to wire." />
            )}
          </div>

          <div className="mt-10">
            <Todo needs="More Zaveta shoots. Two are on the site now, and the Washington Crossing build has 176 frames in the CRM against the 10 selected — worth a wider pick for this page. The analytics also show builds not shot here at all: 3 Stonebridge Crossing, the pool project, the autumn aerial." />
          </div>
        </section>

        <section className="mt-20 border-t border-white/10 pt-14">
          <p className="font-display text-3xl leading-[1.08] tracking-[-0.02em] text-white sm:text-4xl">
            If your work looks like this and your feed does not, that is a
            fixable problem.
          </p>
          <Link
            href="/call"
            className="mt-10 inline-block border border-white/30 px-10 py-4 text-[11px] uppercase tracking-[0.28em] text-white transition-colors hover:border-white"
          >
            Book a discovery call
          </Link>
        </section>
      </div>
    </main>
  );
}
