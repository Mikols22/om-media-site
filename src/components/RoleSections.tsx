// Layout pieces shared by the /careers/<slug> pages.

export function RoleSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-white/10 pt-10">
      <h2 className="text-[11px] uppercase tracking-[0.28em] text-white/45">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function RoleList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-4 text-white/70">
          <span aria-hidden className="mt-3 h-px w-5 shrink-0 bg-white/30" />
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}
