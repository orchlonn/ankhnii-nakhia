import type { Metadata } from "next";
import { Playfair, Roboto } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../globals.css";

// Mongolian Ө and Ү live in the cyrillic-ext subset. Playfair has it; the older
// Playfair Display does not, and mixed in letters from a fallback font.
const roboto = Roboto({
  variable: "--ff-sans",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: "variable",
});

const playfair = Playfair({
  variable: "--ff-serif",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: "variable",
  axes: ["opsz"],
});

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

  const messages = await getMessages();
  const t = await getTranslations("controls");

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${roboto.variable}`}
    >
      <body className="antialiased">
        <NextIntlClientProvider messages={messages}>
          <a
            href="#main"
            className="btn btn-primary fixed left-4 top-3 z-[60] -translate-y-20 focus:translate-y-0"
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
