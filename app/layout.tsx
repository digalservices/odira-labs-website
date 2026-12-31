import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageExtras from "@/components/PageExtras";
import { site } from "@/lib/site";

const description =
  "ODIRA LABS is an industrial technology partner for mines and heavy industries. Drone and aerial intelligence, AI-powered mining ERP, industrial IoT and predictive maintenance, and AI vision for site safety.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ODIRA LABS | Connecting machines with intelligence",
    template: "%s | ODIRA LABS",
  },
  description,
  keywords: [
    "mining ERP",
    "predictive maintenance",
    "industrial IoT",
    "drone survey",
    "stockpile measurement",
    "AI vision safety",
    "Odisha",
  ],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "ODIRA LABS | Connecting machines with intelligence",
    description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "ODIRA LABS | Connecting machines with intelligence",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* Lets the page know scripts are running, so content never stays hidden without them */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <PageExtras />
      </body>
    </html>
  );
}
