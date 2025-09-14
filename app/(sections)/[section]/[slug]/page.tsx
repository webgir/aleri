import { getOne } from "@/lib/content";

export default async function DocPage({
  params,
}: { params: { section: string; slug: string } }) {
  const { meta, content } = await getOne(params.section as any, params.slug);
  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-semibold">{meta.title}</h1>
      {meta.date && (
        <p className="text-sm opacity-70 mt-1">
          {new Date(meta.date).toLocaleDateString()}
        </p>
      )}
      <article className="prose dark:prose-invert max-w-none mt-6">
        {content}
      </article>
    </main>
  );
}
