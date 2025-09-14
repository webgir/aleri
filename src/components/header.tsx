import Link from "next/link";
import Container from "./container";              // default-импорт
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="border-b">
      <Container className="py-4 flex items-center justify-between">
        <nav className="flex items-center gap-6">
          <Link href="/">Aleri</Link>
          <Link href="/templates">Templates</Link>
          <Link href="/extensions">Extensions</Link>
          <Link href="/snippets">Snippets</Link>
          <Link href="/blog">Blog</Link>
        </nav>
        <ThemeToggle />
      </Container>
    </header>
  );
}
