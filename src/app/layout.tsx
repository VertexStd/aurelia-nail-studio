import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { brand } from "@/lib/brand";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${brand.fullName} — Luxury Nails. Timeless Elegance.`,
    template: `%s | ${brand.fullName}`,
  },
  description:
    "Aurelia Nail Studio is a luxury women's nail destination in Milan offering premium manicures, spa pedicures, gel extensions, BIAB, bridal nails, and artistic nail design.",
  keywords: [
    "Luxury Nail Studio", "Luxury Nail Salon", "Manicure Near Me",
    "Pedicure Near Me", "Gel Nails", "Russian Manicure", "BIAB Nails",
    "Nail Extensions", "Luxury Nail Art", "Bridal Nails", "Spa Pedicure",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7F2" },
    { media: "(prefers-color-scheme: dark)", color: "#121820" },
  ],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "NailSalon",
  name: brand.fullName,
  telephone: brand.phone,
  email: brand.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via della Spiga 8",
    addressLocality: "Milano",
    postalCode: "20121",
    addressCountry: "IT",
  },
  priceRange: "€€€",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
