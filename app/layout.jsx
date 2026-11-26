import "./globals.css";

export const metadata = {
  title: "Stream Box — Stories that stay",
  description: "A home for stories that linger. Discover thoughtfully curated independent cinema, free to explore.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
