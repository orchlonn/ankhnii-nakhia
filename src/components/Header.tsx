"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

const isActive = (item: NavItem, pathname: string) =>
  pathname === item.href || !!item.children?.some((c) => c.href === pathname);

function DesktopDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hoveredByMouse = useRef(false);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  useEffect(() => cancelClose, []);

  return (
    <div
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hoveredByMouse.current = true;
        cancelClose();
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hoveredByMouse.current = false;
        // A short grace period, so a diagonal move to the panel keeps it open.
        closeTimer.current = setTimeout(() => setOpen(false), 150);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        buttonRef.current?.focus();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        // Hover has already opened it for a mouse; a click must not close it.
        // Keyboard clicks have detail 0.
        onClick={(e) =>
          setOpen((o) => (hoveredByMouse.current && e.detail > 0 ? true : !o))
        }
        className="flex min-h-11 cursor-pointer items-center gap-1 px-4 font-medium text-ink"
      >
        <span className="link-line py-1" data-active={isActive(item, pathname)}>
          {item.label}
        </span>
        <ChevronDown
          aria-hidden
          className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div data-open={open} className="drop-panel absolute left-0 top-full z-50 pt-2">
        <ul className="w-72 rounded-xl border border-line bg-white p-2 shadow-xl shadow-forest/10">
          {item.children!.map((sub) => (
            <li key={sub.href}>
              <Link
                href={sub.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === sub.href ? "page" : undefined}
                className="block rounded-lg px-4 py-3 text-ink transition-colors duration-150 hover:bg-mist aria-[current=page]:bg-mist aria-[current=page]:font-medium aria-[current=page]:text-pine"
              >
                {sub.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileGroup({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex min-h-14 w-full items-center justify-between text-left text-lg font-medium text-ink"
      >
        <span className={isActive(item, pathname) ? "text-pine" : ""}>{item.label}</span>
        <ChevronDown
          aria-hidden
          className={`size-5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div className="collapse-rows" data-open={open}>
        <ul>
          {item.children!.map((sub) => (
            <li key={sub.href}>
              <Link
                href={sub.href}
                onClick={onNavigate}
                aria-current={pathname === sub.href ? "page" : undefined}
                className="flex min-h-12 items-center pl-4 aria-[current=page]:font-medium aria-[current=page]:text-pine"
              >
                {sub.label}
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
  const [scrolled, setScrolled] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const t = useTranslations("header");
  const controls = useTranslations("controls");
  const pathname = usePathname();

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const navItems: NavItem[] = [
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
    { label: t("contactButton"), href: "/contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div ref={sentinel} aria-hidden className="absolute top-0 h-2 w-px" />
      <header
        className="sticky top-0 z-50 bg-white"
        onKeyDown={(e) => {
          if (e.key !== "Escape" || !menuOpen) return;
          closeMenu();
          menuButton.current?.focus();
        }}
      >
        {/* The shadow is its own layer, so only its opacity animates. */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 shadow-lg shadow-forest/10 transition-opacity duration-200 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="relative mx-auto flex h-[72px] max-w-7xl items-center justify-between bg-white px-4 sm:px-6 lg:px-8">
          <Link href="/" onClick={closeMenu} className="shrink-0">
            <Image
              src="/Company Logo.png"
              alt={t("companyName")}
              width={1768}
              height={410}
              sizes="200px"
              className="h-auto w-44 sm:w-50"
            />
          </Link>

          <nav className="hidden items-center lg:flex">
            {navItems.map((item) =>
              item.children ? (
                <DesktopDropdown key={item.href} item={item} pathname={pathname} />
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex min-h-11 items-center px-4 font-medium text-ink"
                >
                  <span className="link-line py-1" data-active={pathname === item.href}>
                    {item.label}
                  </span>
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:block">
            <LanguageSwitcher />
          </div>

          <button
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? controls("closeMenu") : controls("openMenu")}
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative -mr-2.5 size-11 text-ink lg:hidden"
          >
            {["-translate-y-[7px]", "", "translate-y-[7px]"].map((rest, i) => (
              <span
                key={i}
                aria-hidden
                className={`absolute left-2.5 top-[21px] h-0.5 w-6 rounded-full bg-current transition-[transform,opacity] duration-200 ${
                  menuOpen ? ["rotate-45", "opacity-0", "-rotate-45"][i] : rest
                }`}
              />
            ))}
          </button>
        </div>

        <div
          data-open={menuOpen}
          className="drop-panel absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-line bg-white px-4 pb-6 pt-2 shadow-xl shadow-forest/10 sm:px-6 lg:hidden"
        >
          <nav>
            <ul className="divide-y divide-line">
              {navItems.map((item) =>
                item.children ? (
                  <MobileGroup
                    key={item.href}
                    item={item}
                    pathname={pathname}
                    onNavigate={closeMenu}
                  />
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="flex min-h-14 items-center text-lg font-medium text-ink aria-[current=page]:text-pine"
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>
          <div className="-ml-3 mt-4">
            <LanguageSwitcher />
          </div>
        </div>
      </header>
    </>
  );
}
