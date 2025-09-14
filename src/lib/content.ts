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

export function getAll(section: Doc["section"]): Doc[] {
  const dir = path.join(CONTENT_DIR, section);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith(".md") || f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data } = matter(raw);
      const slug = file.replace(/\.mdx?$/, "");
      return {
        slug,
        section,
        title: data.title ?? slug,
        date: data.date,
        tags: data.tags ?? [],
        draft: data.draft ?? false,
        excerpt: data.excerpt ?? "",
      } as Doc;
    })
    .filter(d => !d.draft)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

export async function getOne(section: Doc["section"], slug: string) {
  const filePathMd = path.join(CONTENT_DIR, section, `${slug}.md`);
  const filePathMdx = path.join(CONTENT_DIR, section, `${slug}.mdx`);
  const filePath = fs.existsSync(filePathMdx) ? filePathMdx : filePathMd;
  const source = fs.readFileSync(filePath, "utf8");
  const { content, data } = matter(source);

  const mdx = await compileMDX({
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
      tags: (data as any).tags ?? [],
      excerpt: (data as any).excerpt ?? "",
    } as Doc,
    content: mdx.content, // ReactNode
  };
}
