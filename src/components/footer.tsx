import Container from "./container";              // default-импорт

export function Footer() {
  return (
    <footer className="border-t">
      <Container className="py-6 text-sm flex items-center justify-between">
        <span>© {new Date().getFullYear()} Aleri</span>
        <div className="flex gap-4">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </div>
      </Container>
    </footer>
  );
}
