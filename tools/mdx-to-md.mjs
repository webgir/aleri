import { readdirSync, renameSync, statSync } from "node:fs";
import { join } from "node:path";

const root = join(process.cwd(), "content");
let changed = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (name.endsWith(".mdx")) {
      const to = p.replace(/\.mdx$/, ".md");
      renameSync(p, to);
      console.log(`renamed: ${p} -> ${to}`);
      changed++;
    }
  }
}

walk(root);
console.log(changed ? `Done: ${changed} files` : "No .mdx files found");
