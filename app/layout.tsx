import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { profile } from "@/components/profile";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const title = `${profile.name} | ${profile.title}`;

export const metadata: Metadata = {
  title,
  description: profile.description,
  metadataBase: new URL(profile.url),
  openGraph: { title, description: profile.description, type: "website", images: ["/images/social-card.jpg"] },
  twitter: { card: "summary_large_image", title, description: profile.description, images: ["/images/social-card.jpg"] }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              url: profile.url,
              jobTitle: profile.title,
              sameAs: [profile.github, profile.linkedin]
            })
          }}
        />
      </body>
    </html>
  );
}
