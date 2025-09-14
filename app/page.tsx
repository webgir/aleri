// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="space-y-8">
        <h1 className="text-3xl font-bold">
          Aleri — студия и магазин цифровых продуктов
        </h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Link href="/templates" className="border rounded-lg p-6 hover:bg-muted">
            Templates
          </Link>
          <Link href="/extensions" className="border rounded-lg p-6 hover:bg-muted">
            Extensions
          </Link>
          <Link href="/snippets" className="border rounded-lg p-6 hover:bg-muted">
            Snippets
          </Link>
          <Link href="/blog" className="border rounded-lg p-6 hover:bg-muted">
            Blog
          </Link>
        </div>
      </section>
    </main>
  );
}
