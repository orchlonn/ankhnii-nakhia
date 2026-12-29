import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../globals.css";

// Mongolian Ө and Ү live in the cyrillic-ext subset, which many families lack.
const onest = Onest({
  variable: "--ff-sans",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: "variable",
});

// Phone browsers tint their own bars with it: the white frame around every page.
export const viewport: Viewport = { themeColor: "#ffffff" };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("title"),
    description: t("description"),
    keywords: [
      "pharmacy",
      "pharmaceutical",
      "Mongolia",
      "Ankhnii Nakhia",
      "medical supplies",
      "Ulaanbaatar",
    ],
  };
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("controls");

  return (
    <html lang={locale} className={onest.variable}>
      <body className="antialiased">
        <NextIntlClientProvider>
          <a
            href="#main"
            className="btn btn-deep fixed left-4 top-4 z-60 -translate-y-24 focus:translate-y-0"
          >
            {t("skipToContent")}
          </a>
          <Header />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
