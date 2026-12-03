import { PlusGlyph } from "@/components/ui/Marks";

type FaqGroup = { title: string; items: { q: string; a: string }[] };

/**
 * FAQ rows in the reference style (hairline rows, "+" that turns to "×").
 * Native <details>/<summary>: keyboard and screen-reader support without JS.
 */
export function FaqList({ groups }: { groups: FaqGroup[] }) {
  return (
    <div className="flex flex-col gap-16">
      {groups.map((group) => (
        <section key={group.title} aria-label={group.title} className="grid gap-6 lg:grid-cols-4 lg:gap-2">
          <h2 className="type-label text-muted">{group.title}</h2>
          <div className="border-t border-line lg:col-span-3">
            {group.items.map((item) => (
              <details key={item.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 type-title [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <PlusGlyph className="text-ember transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="max-w-[40rem] pb-8 type-lead text-bone-80">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
