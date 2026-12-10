import Image from "next/image";
import type { ServiceGalleryImage } from "@/content/serviceGalleries";

// A light image band for the /services/* pages: three frames that break up
// the text and show the work being described. Deliberately NOT
// PortfolioGallery — that one pins the page and scrubs a long horizontal
// strip, which is right for a gallery and wrong dropped between two
// paragraphs. This just lays the images out: a swipeable row on touch, a
// three-up grid on desktop. No scroll hijacking, no lightbox.
export default function ServiceGallery({
  images,
  caption,
}: {
  images: ServiceGalleryImage[];
  caption?: string;
}) {
  if (images.length === 0) return null;

  return (
    <section className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-6xl">
      <div
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible"
      >
        {images.map((image) => (
          <figure
            key={image.src}
            className="relative aspect-[4/3] w-[85%] shrink-0 snap-center overflow-hidden rounded-sm bg-neutral-900 lg:w-auto"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 1024px) 85vw, 33vw"
              className="object-cover"
            />
          </figure>
        ))}
      </div>
      {caption ? (
        <p className="mt-6 px-6 text-sm text-neutral-500 lg:px-12">{caption}</p>
      ) : null}
      </div>
    </section>
  );
}
