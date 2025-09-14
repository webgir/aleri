import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolink from "rehype-autolink-headings";

export type Doc = {
  slug: string;
  section: "templates" | "extensions" | "snippets" | "blog";
  title: string;
  date?: string;
  tags?: string[];
  draft?: boolean;
  excerpt?: string;
};

const CONTENT_DIR = path.join(process.cwd(), "content");

export function getAll(
  section: Doc["section"],
  filter?: { tag?: string }
): Doc[] {
  const dir = path.join(CONTENT_DIR, section);
  if (!fs.existsSync(dir)) return [];
  let list = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data } = matter(raw);
      const slug = file.replace(/\.mdx?$/, "");
      return {
        slug,
        section,
        title: (data as any).title ?? slug,
        date: (data as any).date,
        tags: ((data as any).tags ?? []) as string[],
        draft: (data as any).draft ?? false,
        excerpt: (data as any).excerpt ?? "",
      } as Doc;
    })
    .filter((d) => !d.draft)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));

  if (filter?.tag) {
    list = list.filter((d) => (d.tags ?? []).includes(filter.tag as string));
  }
  return list;
}

export function getTags(section: Doc["section"]): string[] {
  const dir = path.join(CONTENT_DIR, section);
  if (!fs.existsSync(dir)) return [];
  const set = new Set<string>();
  for (const file of fs.readdirSync(dir)) {
    if (!/\.mdx?$/.test(file)) continue;
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { data } = matter(raw);
    const tags: string[] = (data as any).tags ?? [];
    for (const t of tags) set.add(String(t));
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b, "en"));
}

export async function getOne(section: Doc["section"], slug: string) {
  const md = path.join(CONTENT_DIR, section, `${slug}.md`);
  const mdx = path.join(CONTENT_DIR, section, `${slug}.mdx`);
  const filePath = fs.existsSync(mdx) ? mdx : md;
  const source = fs.readFileSync(filePath, "utf8");
  const { content, data } = matter(source);

  const mdxCompiled = await compileMDX({
    source: content,
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug, [rehypeAutolink, { behavior: "wrap" }]],
      },
    },
  });

  return {
    meta: {
      slug,
      section,
      title: (data as any).title ?? slug,
      date: (data as any).date,
      tags: ((data as any).tags ?? []) as string[],
      excerpt: (data as any).excerpt ?? "",
    } as Doc,
    content: mdxCompiled.content,
  };
}
