import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Raleway } from "./fonts/Raleway";
import { NewYork } from "./fonts/newyork";
import LenisScroll from "./components/LenisScroll";



// import Grid from "./components/grid/Grid";


export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  icons: { icon: { url: "/love-icon.png", type: "image/png", sizes: "64x64" } },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "http://localhost:3000"),
  title: "Yasmine — Designer & Creative Developer",
  description: "Explore Yasmine Yahye Aden’s work in web design, visual identity and creative development in Belgium.",
  openGraph: {
    images: [{ url: "/yasmine-share.png", width: 1200, height: 630, alt: "Yasmine Yahye Aden, designer and creative developer" }],
  },
  twitter: { card: "summary_large_image", images: ["/yasmine-share.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>

      <body
        className={`${Raleway.className} ${NewYork.variable} bg-[var(--background)] text-[var(--font-color)] antialiased `}
        suppressHydrationWarning
      >
        <LenisScroll>
     
            {children}
        
        </LenisScroll>
      </body>
    </html>
  );
}
