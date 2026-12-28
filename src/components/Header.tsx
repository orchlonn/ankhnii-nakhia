"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import { Logo } from "./ui/Logo";

interface NavLink {
  label: string;
  href: string;
}

interface NavItem extends NavLink {
  children?: NavLink[];
}

const navLink =
  "flex min-h-11 items-center rounded-full px-4 transition-colors duration-200 hover:bg-sky aria-[current=page]:bg-sky xl:px-5";

function Submenu({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const t = useTranslations("controls");

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  useEffect(() => cancelClose, []);

  const inside = item.children!.some((child) => child.href === pathname);

  return (
    <li
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        cancelClose();
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        // A short grace period, so a diagonal move to the panel keeps it open.
        closeTimer.current = setTimeout(() => setOpen(false), 150);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      <div
        data-inside={inside}
        className="flex rounded-full transition-colors duration-200 hover:bg-sky has-aria-[current=page]:bg-sky data-[inside=true]:bg-sky"
      >
        <Link
          href={item.href}
          onClick={() => setOpen(false)}
          aria-current={pathname === item.href ? "page" : undefined}
          className="flex min-h-11 items-center rounded-s-full pl-4 xl:pl-5"
        >
          {item.label}
        </Link>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-label={`${item.label}: ${t("submenu")}`}
          onClick={() => setOpen((o) => !o)}
          className="grid h-11 w-9 cursor-pointer place-items-center rounded-e-full pr-1 xl:w-10 xl:pr-1.5"
        >
          <ChevronDown
            aria-hidden
            className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <div
        data-open={open}
        inert={!open}
        className="menu-panel absolute left-1/2 top-full w-80 -ml-40 pt-5"
      >
        <ul className="rounded-[2rem] bg-white p-2.5 shadow-float">
          {item.children!.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === child.href ? "page" : undefined}
                className={`${navLink} min-h-12`}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const t = useTranslations("header");
  const footer = useTranslations("footer");
  const controls = useTranslations("controls");
  const pathname = usePathname();

  // While the menu covers the screen, the page behind it is out of reach.
  useEffect(() => {
    if (!menuOpen) return;
    const behind = document.querySelectorAll<HTMLElement>("#main, footer");
    behind.forEach((el) => (el.inert = true));
    document.documentElement.style.overflow = "hidden";
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  // Widening the window past the breakpoint puts the full navigation back.
  useEffect(() => {
    const wide = matchMedia("(min-width: 64rem)");
    const close = () => setMenuOpen(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const nav: NavItem[] = [
    { label: t("nav.home"), href: "/" },
    {
      label: t("nav.about"),
      href: "/about",
      children: [
        { label: t("nav.aboutDropdown.ceoMessage"), href: "/about/ceo-message" },
        { label: t("nav.aboutDropdown.company"), href: "/about/company" },
        { label: t("nav.aboutDropdown.partners"), href: "/about/partners" },
        { label: t("nav.aboutDropdown.missionValues"), href: "/about/mission-values" },
        {
          label: t("nav.aboutDropdown.socialResponsibility"),
          href: "/about/social-responsibility",
        },
      ],
    },
    {
      label: t("nav.services"),
      href: "/services",
      children: [
        { label: t("nav.servicesDropdown.distribution"), href: "/services/distribution" },
        { label: t("nav.servicesDropdown.pharmacy"), href: "/services/pharmacy" },
        {
          label: t("nav.servicesDropdown.childrenHospital"),
          href: "/services/children-hospital",
        },
      ],
    },
  ];

  const sheetLinks = nav.flatMap((item) => [
    { ...item, top: true },
    ...(item.children ?? []).map((child) => ({ ...child, top: false })),
  ]);

  return (
    <div
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !menuOpen) return;
        closeMenu();
        menuButton.current?.focus();
      }}
    >
      <header
        className="fixed inset-x-3 top-3 z-50 mx-auto flex h-16 max-w-[87rem] items-center justify-between rounded-full bg-white pl-5 pr-2 shadow-float sm:inset-x-5 lg:inset-x-6 lg:top-5 lg:h-17 lg:pl-7 lg:pr-2.5"
        style={{ viewTransitionName: "site-header" }}
      >
        <Link href="/" onClick={closeMenu} className="shrink-0 rounded-full">
          <span className="sr-only">{t("companyName")}</span>
          <Logo className="h-auto w-[clamp(7rem,36vw,9rem)] sm:w-44 lg:w-47" />
        </Link>

        <nav className="absolute left-[48.5%] hidden -translate-x-1/2 lg:block xl:left-1/2">
          <ul className="flex items-center whitespace-nowrap font-[450] text-ink xl:gap-1">
            {nav.map((item) =>
              item.children ? (
                <Submenu key={item.href} item={item} pathname={pathname} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={navLink}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-1 lg:gap-2">
          <LanguageSwitcher />
          <Link href="/contact" className="btn btn-brand hidden min-h-12 px-6 py-0 text-base lg:flex">
            {t("contactButton")}
          </Link>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? controls("closeMenu") : controls("openMenu")}
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative size-12 cursor-pointer rounded-full bg-brand text-white lg:hidden"
          >
            {["-translate-y-[5px]", "translate-y-[5px]"].map((rest, i) => (
              <span
                key={rest}
                aria-hidden
                className={`absolute left-3.5 top-[23px] h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                  menuOpen ? ["rotate-45", "-rotate-45"][i] : rest
                }`}
              />
            ))}
          </button>
        </div>
      </header>

      <div
        data-open={menuOpen}
        inert={!menuOpen}
        className="menu-sheet on-dark fixed inset-x-0 top-0 z-40 h-dvh overflow-y-auto overscroll-contain rounded-b-[2.5rem] bg-forest text-white lg:hidden"
      >
        <nav className="shell flex min-h-full flex-col justify-between gap-8 pb-8 pt-24">
          <ul>
            {sheetLinks.map((link, i) => (
              <li key={link.href} style={{ "--i": i } as CSSProperties}>
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={`flex items-center aria-[current=page]:text-sprout ${
                    link.top
                      ? "mt-3 min-h-12 text-[1.75rem] font-semibold tracking-[-0.025em]"
                      : "min-h-11 text-lg text-dew"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="grid gap-3">
            <li style={{ "--i": 8 } as CSSProperties}>
              <Link
                href="/contact"
                onClick={closeMenu}
                className="btn w-full bg-sprout font-semibold text-ink"
              >
                {t("contactButton")}
              </Link>
            </li>
            <li className="flex justify-between" style={{ "--i": 9 } as CSSProperties}>
              <a href="tel:+97698009898" className="flex min-h-11 items-center text-lg">
                {footer("phone")}
              </a>
              <a href="tel:+97699822129" className="flex min-h-11 items-center text-lg">
                {footer("phone2")}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
