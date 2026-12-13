import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { project as princeton } from "@/content/projects/new-build-princeton-zaveta";
import { project as washingtonCrossing } from "@/content/projects/new-build-washington-crossing";
import { missingFromZaveta, zaveta } from "@/content/caseStudies/zaveta";
import CountUp from "@/components/caseStudy/CountUp";
import Plate from "@/components/caseStudy/Plate";

/**
 * A case study for outreach emails. Not part of the site.
 *
 * NOT INDEXED, AND NOT VIA ROBOTS.TXT. The brief asked for a robots.txt
 * disallow too, and that works against the goal twice over: robots.txt is
 * public, so listing the path advertises the URL we are keeping quiet; and
 * blocking the crawl stops Google ever reading the noindex, so a page
 * someone links to can be indexed with no instruction to drop it.
 *
 * What keeps it out of search is the robots meta below, absence from the
 * sitemap (an allowlist — see src/app/sitemap.ts), and no internal link.
 *
 * THE LAYOUT, AND WHY IT CHANGED
 *
 * The first version was one narrow column on black: prose, a warning block,
 * a 2x2 of numbers, two tables, then the photographs at the bottom. Oscar
 * called it plain and boring, and he was right. It also leaned on four
 * habits that show up on any generated page regardless of subject — a
 * tracked-out uppercase label above every heading, middle-dot meta strings,
 * hairline rules around dense columns, and everything at one width.
 *
 * The page is now built the way the house was. Washington Crossing is the
 * only shoot on the site that carries a whole build, so its frames break
 * the page into movements: the site before anything, the frame going up,
 * the finished house. Prose stays narrow and readable; photography and the
 * numbers go full width. The rhythm does the work the rules were doing.
 *
 * Boldness is spent in one place: the views figure, set as large as the viewport
 * allows. Everything around it is quiet on purpose.
 *
 * The towns are set at sizes proportional to their share of the following
 * rather than drawn as a chart. For a builder deciding whether this would
 * work in his own market, "the audience is in Doylestown" is the argument,
 * and type that is literally bigger for Doylestown makes it before anyone
 * reads a number.
 *
 * GAPS STAY VISIBLE. Anything not supplied renders as a marked block rather
 * than being omitted, because an omitted section looks finished, and a page
 * that looks finished is one that gets sent.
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

/** Narrow measure for anything meant to be read. */
function Column({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[34rem] px-6 sm:px-8">{children}</div>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-2xl leading-[1.1] tracking-[-0.02em] text-white sm:text-3xl">
      {children}
    </h2>
  );
}

/** Unmissable, but no longer competing with the content for the top of the page. */
function Todo({ needs }: { needs: string }) {
  return (
    <p className="border-l-2 border-amber-400/60 pl-5 text-[15px] leading-relaxed text-amber-200/70">
      <span className="text-amber-300">Still needed. </span>
      {needs}
    </p>
  );
}

export default function ZavetaCaseStudy() {
  const gaps = missingFromZaveta();
  const hero = princeton.images[0];
  const wc = washingtonCrossing.images;

  const [lead, ...rest] = zaveta.figures ?? [];
  const share = (name: string) =>
    zaveta.audience.weighted[name.replace(", PA", "")] ?? 0;
  const townMax = Math.max(...zaveta.audience.cities.map((c) => share(c.name)));

  return (
    <main className="bg-black pb-32">
      {gaps.length > 0 && (
        <div className="bg-amber-400 px-6 py-3 text-center text-[13px] font-medium text-black lg:px-12">
          Draft — {gaps.length} item{gaps.length === 1 ? "" : "s"} outstanding.
          Not ready to send.
        </div>
      )}

      {hero && (
        <header className="relative flex h-[82vh] min-h-[460px] w-full items-end overflow-hidden">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="relative w-full px-6 pb-14 sm:px-8 lg:px-16 lg:pb-20">
            <h1 className="max-w-[12ch] font-display text-[clamp(2.6rem,9vw,7rem)] leading-[0.92] tracking-[-0.03em] text-white">
              {zaveta.client}
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg text-white/60">
              {zaveta.theirLine}
            </p>
          </div>
        </header>
      )}

      <Column>
        <div className="space-y-6 pt-20 sm:pt-28">
          {zaveta.intro.map((paragraph) => (
            <p key={paragraph} className="text-[19px] leading-[1.65] text-white/80">
              {paragraph}
            </p>
          ))}
        </div>
      </Column>

      {wc[1] && <Plate image={wc[1]} />}

      <Column>
        <Heading>Before we started</Heading>
        <div className="mt-6">
          {zaveta.before ? (
            <div className="space-y-5">
              {zaveta.before.map((p) => (
                <p key={p} className="text-[17px] leading-[1.7] text-white/70">{p}</p>
              ))}
            </div>
          ) : (
            <Todo needs="Zaveta's follower count and posting frequency in September 2024, when we took the account on. Worth sourcing from a record rather than memory — Meta does not keep a historical follower total, so it cannot be derived from the exports." />
          )}
        </div>

        <div className="mt-20">
          <Heading>What we made</Heading>
          <div className="mt-8 flex flex-wrap gap-x-14 gap-y-8">
            {zaveta.published.items.map((item) => (
              <div key={item.kind}>
                <p className="font-display text-[2.75rem] leading-none tracking-[-0.03em] text-white">
                  {item.count}
                </p>
                <p className="mt-2 text-white/60">{item.kind.toLowerCase()}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[15px] leading-relaxed text-white/45">
            {zaveta.published.note}
          </p>
          {!zaveta.deliverables && (
            <div className="mt-8">
              <Todo needs="Confirm what the monthly package actually runs. The counts above are what the platform recorded as published, which is a different claim from what we promise." />
            </div>
          )}
        </div>

        {zaveta.deliverables && (
          <div className="mt-20">
            <Heading>What runs every month</Heading>
            <ul className="mt-8 max-w-[34rem]">
              {zaveta.deliverables.map((item) => (
                <li
                  key={item}
                  className="border-t border-white/12 py-5 text-[17px] leading-relaxed text-white/70 first:border-t-0 first:pt-0"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Column>

      {wc[0] && <Plate image={wc[0]} />}

      {lead && (
        <section className="px-6 sm:px-8 lg:px-16">
          <CountUp
            value={lead.value}
            className="font-display text-[clamp(4.5rem,21vw,17rem)] leading-[0.82] tracking-[-0.045em] text-white"
          />
          <p className="mt-6 max-w-[30rem] text-xl text-white/75">{lead.label}</p>
          <p className="mt-2 max-w-[34rem] text-[15px] text-white/40">{lead.period}</p>


          <div className="mt-20 grid gap-12 sm:grid-cols-3">
            {rest.map((figure) => (
              <div key={figure.label}>
                <p className="font-display text-[2.75rem] leading-none tracking-[-0.03em] text-white">
                  {figure.value}
                </p>
                <p className="mt-3 text-white/70">{figure.label}</p>
                <p className="mt-1 text-[15px] text-white/40">{figure.period}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-28 px-6 sm:px-8 lg:px-16">
        <Column>
          <Heading>They are all within an hour</Heading>
          <p className="mt-6 text-[17px] leading-[1.7] text-white/70">
            {zaveta.audience.summary}
          </p>
        </Column>

        {/* Set at the share each town holds. The size is the argument. */}
        <div className="mx-auto mt-14 max-w-5xl">
          {[...zaveta.audience.cities]
            .sort((a, b) => share(b.name) - share(a.name))
            .map((city) => {
            // Size is the argument, so the spread has to be wide enough to
            // read as one. A 1.5x range looked like a styling accident.
            const rem = 1.3 + (share(city.name) / townMax) * 4.2;
            return (
              <div
                key={city.name}
                className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-white/[0.07] py-4"
              >
                <span
                  className="font-display leading-[1.05] tracking-[-0.02em] text-white"
                  style={{ fontSize: `clamp(1.35rem, ${rem * 0.55}rem + 1.2vw, ${rem}rem)` }}
                >
                  {city.name.replace(", PA", "")}
                </span>
                <span className="text-[14px] tabular-nums text-white/35">
                  {city.facebook} Facebook, {city.instagram} Instagram
                </span>
              </div>
            );
          })}
        </div>

        <Column>
          <p className="mt-10 text-[17px] leading-[1.7] text-white/55">
            {zaveta.audience.buckLine}
          </p>
        </Column>
      </section>

      {zaveta.topPosts && (
        <section className="mt-28 px-6 sm:px-8 lg:px-16">
          <Column>
            <Heading>What they watched</Heading>
          </Column>
          <div className="mx-auto mt-12 max-w-5xl">
            {zaveta.topPosts.map((post) => (
              <div
                key={`${post.title}-${post.where}`}
                className="flex flex-wrap items-baseline gap-x-8 gap-y-1 border-b border-white/[0.07] py-6"
              >
                <span className="w-[7ch] shrink-0 font-display text-3xl leading-none tracking-[-0.02em] text-white sm:text-4xl">
                  {post.views}
                </span>
                {post.url ? (
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[17px] text-white/75 underline decoration-white/25 underline-offset-[5px] transition-colors hover:text-white hover:decoration-white/60"
                  >
                    {post.title}
                  </a>
                ) : (
                  <span className="text-[17px] text-white/75">{post.title}</span>
                )}
                <span className="ml-auto text-[15px] text-white/35">
                  {post.where}, {post.date}
                </span>
              </div>
            ))}
          </div>
          <Column>
            <p className="mt-10 text-[17px] leading-[1.7] text-white/55">
              Every one of them is a real build, in progress. None of it was
              advertised.
            </p>
            {!zaveta.topPosts.some((post) => post.url) && (
              <div className="mt-8">
                <Todo needs="Links to three or four of these — Instagram permalinks or YouTube Short IDs. The numbers prove they worked, but nobody can watch a row." />
              </div>
            )}
          </Column>
        </section>
      )}

      {wc[3] && <Plate image={wc[3]} />}

      <section className="px-6 sm:px-8 lg:px-16">
        <Column>
          <Heading>The work itself</Heading>
          <p className="mt-6 text-[17px] leading-[1.7] text-white/70">
            {washingtonCrossing.title} and {princeton.title} — two Zaveta
            builds, photographed by OM Media.
          </p>
        </Column>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2">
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
                  sizes={wide ? "(max-width: 640px) 100vw, 1024px" : "(max-width: 640px) 100vw, 512px"}
                  className="object-cover"
                />
              </div>
            );
          })}
        </div>

        <Column>
          <div className="mt-10 space-y-8">
            {!zaveta.video && (
              <Todo needs="A reel. “From the ground up” is the strongest candidate at 21,480 across both platforms, but there is no file for it here." />
            )}
            <Todo needs="More Zaveta shoots. Two are on the site; the CRM holds 176 frames of the Washington Crossing build against the 10 selected." />
          </div>
        </Column>
      </section>

      <section className="mt-28">
        <Column>
          {zaveta.quote ? (
            <figure>
              <blockquote className="font-display text-[clamp(1.75rem,5vw,2.75rem)] leading-[1.15] tracking-[-0.02em] text-white">
                {zaveta.quote.text}
              </blockquote>
              <figcaption className="mt-8 text-white/50">
                {zaveta.quote.name}, {zaveta.quote.role}
              </figcaption>
            </figure>
          ) : (
            <Todo needs="A quote from Travis, in his own words. Without one this section comes out rather than getting written for him." />
          )}
        </Column>
      </section>

      <section className="mt-32">
        <Column>
          <p className="font-display text-[clamp(1.9rem,5.5vw,3.25rem)] leading-[1.08] tracking-[-0.025em] text-white">
            If your work looks like this and your feed doesn&rsquo;t, that is a
            fixable problem.
          </p>
          <Link
            href="/call"
            className="mt-12 inline-block border border-white/30 px-10 py-4 text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:border-white"
          >
            Book a discovery call
          </Link>
        </Column>
      </section>
    </main>
  );
}
