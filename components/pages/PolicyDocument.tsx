import type { PolicyPage } from "@/lib/pages-content";
import { PageHeader } from "./PageHeader";
import { SampleNotice } from "./SampleNotice";

/**
 * Long-form policy layout: header, then a sticky "On this page" index in
 * column 1 (desktop) beside numbered sections in columns 2–3.
 */
export function PolicyDocument({ page, titleId }: { page: PolicyPage; titleId: string }) {
  return (
    <>
      <PageHeader id={titleId} eyebrow={page.eyebrow} title={page.title} intro={page.intro}>
        <p className="mt-4 type-body text-muted">Last updated {page.updated}</p>
      </PageHeader>

      <div className="shell grid gap-12 pb-(--section-y) lg:grid-cols-4 lg:gap-2">
        <nav aria-label="On this page" className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:self-start">
          <p className="type-label text-muted">On this page</p>
          <ol className="mt-4 flex flex-col gap-2">
            {page.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="u-grow type-body">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col lg:col-span-2 lg:col-start-2">
          {page.sections.map((section, i) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="border-t border-line py-10 first:border-t-0 first:pt-0">
              <h2 id={`${section.id}-title`} className="flex gap-4 type-title">
                <span className="text-ember" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {section.title}
              </h2>
              <div className="mt-4 flex max-w-[38rem] flex-col gap-4 type-lead text-bone-80">
                {section.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {section.list ? (
                  <ul className="flex flex-col gap-2 pl-5 [list-style:disc] marker:text-ember">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      </div>

      <SampleNotice>Sample policy text for layout only. It is not legal advice; replace it with Aura&apos;s approved policy.</SampleNotice>
    </>
  );
}
