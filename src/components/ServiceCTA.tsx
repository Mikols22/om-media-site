import Link from "next/link";

export default function ServiceCTA({
  title,
  description,
  note,
  href = "/contact",
  label = "Get In Touch",
}: {
  title: string;
  description?: string;
  note?: string;
  /** Defaults to the contact form; golf points it at /call. */
  href?: string;
  label?: string;
}) {
  return (
    <div className="border-t border-white/10 px-6 py-20 text-center lg:px-12 lg:py-28">
      <div className="mx-auto max-w-6xl">
      <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-xl text-neutral-400">{description}</p>
      )}
      <Link
        href={href}
        className="mt-8 inline-block bg-white px-9 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition-colors duration-300 hover:bg-neutral-200"
      >
        {label}
      </Link>
      {note && <p className="mt-6 text-sm text-neutral-500">{note}</p>}
      </div>
    </div>
  );
}
