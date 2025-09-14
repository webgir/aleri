import "./globals.css";
import { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { Header } from "@/components/header";     // ИМЕНОВАННЫЕ
import { Footer } from "@/components/footer";     // ИМЕНОВАННЫЕ
import Container from "@/components/container";   // DEFAULT

export const metadata = {
  title: "Aleri — studio & digital shop",
  description: "Шаблоны, расширения, сниппеты и блог",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <Container className="py-10">{children}</Container>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
