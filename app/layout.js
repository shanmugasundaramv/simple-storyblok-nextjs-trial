import "./globals.css";

export const metadata = {
  title: "Next.js + Storyblok Basics",
  description: "A beginner-friendly Storyblok integration demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
