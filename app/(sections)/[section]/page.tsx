import Link from "next/link";               // <— вот этого не хватало
import { getAll, Doc } from "@/lib/content";

const sections = ["templates","extensions","snippets","blog"] as const;

export default function SectionList({ params }: { params: { section: string }}) {
  const section = params.section as Doc["section"];
  if (!sections.includes(section as any)) return <div className="container mx-auto p-6">Not found</div>;

  const items = getAll(section);

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6 capitalize">{section}</h1>
      {items.length === 0 ? (
        <p className="opacity-70">Список появится позже.</p>
      ) : (
        <ul className="space-y-3">
          {items.map(p => (
            <li key={p.slug} className="border rounded-lg p-4 hover:bg-muted">
              <Link href={`/${section}/${p.slug}`} className="font-medium">
                {p.title}
              </Link>
              {p.excerpt && <p className="text-sm opacity-80 mt-1">{p.excerpt}</p>}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
