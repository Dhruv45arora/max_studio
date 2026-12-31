import type { Metadata } from "next";
import { Big_Shoulders, Instrument_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { JsonLd } from "@/components/json-ld";
import { getSettings } from "@/lib/queries";
import { localBusinessJsonLd, pageMetadata } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";
import "./globals.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return pageMetadata({
    title: `${SITE_NAME} | Film production house in Dehradun`,
    description: settings.studioIntro,
    path: "/",
    settings,
  });
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-full">
        <JsonLd data={localBusinessJsonLd(settings)} />
        <SiteHeader settings={settings} />
        <main>{children}</main>
        <SiteFooter settings={settings} />
        <WhatsAppFloat settings={settings} />
      </body>
    </html>
  );
}
