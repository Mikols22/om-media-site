import Image from "next/image";
import BlogVideo from "@/components/BlogVideo";
import type { BlogBlock } from "@/content/blog/types";

/** Renders a post's content blocks. See content/blog/types.ts for the shapes. */
export default function BlogBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="space-y-7">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;

        switch (block.type) {
          case "h2":
            return (
              <h2
                key={key}
                className="pt-6 text-3xl font-bold tracking-[-0.02em] text-white lg:text-4xl"
              >
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={key}
                className="pt-4 text-xl font-semibold tracking-[-0.01em] text-white lg:text-2xl"
              >
                {block.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={key} className="space-y-3 pl-5">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="list-disc text-lg leading-relaxed text-neutral-300 marker:text-neutral-600"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote
                key={key}
                className="border-l border-white/25 pl-6 text-xl leading-relaxed text-neutral-200 italic"
              >
                {block.text}
              </blockquote>
            );
          case "image":
            return (
              <figure key={key} className="relative my-10 aspect-[16/10] w-full overflow-hidden bg-neutral-950">
                <Image
                  src={block.src}
                  alt={block.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 768px"
                  className="object-contain"
                />
              </figure>
            );
          case "video":
            return (
              <div key={key} className="my-10">
                <BlogVideo youTubeId={block.youTubeId} title={block.title} />
              </div>
            );
          case "links":
            return (
              <ul key={key} className="my-8 space-y-2 border-l border-white/20 pl-6">
                {block.items.map((item) => (
                  <li key={item.href} className="text-lg leading-relaxed">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            );
          case "gallery":
            return (
              <div key={key} className="my-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {block.images.map((image) => (
                  <figure
                    key={image.src}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-950"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 384px"
                      className="object-cover"
                    />
                  </figure>
                ))}
              </div>
            );
          case "note":
            return (
              <p
                key={key}
                className="border-l border-white/20 bg-white/[0.03] px-6 py-4 text-base leading-relaxed text-neutral-400"
              >
                {block.text}
              </p>
            );
          default:
            return (
              <p key={key} className="text-lg leading-relaxed text-neutral-300">
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}
