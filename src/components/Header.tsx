"use client";

import { useEffect, useEffectEvent, useRef, useState, type CSSProperties } from "react";
import type { StaticImageData } from "next/image";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { balloons, bear, box, capsuleLime, chat, compass, cross, halves, stacks } from "@/objects";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./ui/Logo";
import Object3d from "./ui/Object3d";

interface NavLink {
  label: string;
  href: string;
}

interface SubLink extends NavLink {
  object: StaticImageData;
}

interface NavItem extends NavLink {
  children?: SubLink[];
}

const linkSize = "flex min-h-11 items-center px-4 xl:px-5";

/** Listens on the whole document, but only while `active`. */
function useDocumentEvent<T extends "keydown" | "pointerdown">(
  type: T,
  active: boolean,
  listener: (e: DocumentEventMap[T]) => void
) {
  const onEvent = useEffectEvent(listener);

  useEffect(() => {
    if (!active) return;
    const handle = (e: DocumentEventMap[T]) => onEvent(e);
    document.addEventListener(type, handle);
    return () => document.removeEventListener(type, handle);
  }, [type, active]);
}

function SubmenuIcon({ object }: { object: StaticImageData }) {
  return <Object3d src={object} sizes="48px" className="size-11 shrink-0 object-contain" />;
}

function Submenu({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointedAt = useRef(false);
  const root = useRef<HTMLLIElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const t = useTranslations("controls");

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  useEffect(() => cancelClose, []);

  // Escape closes it even when it was opened by pointing and the focus is elsewhere.
  useDocumentEvent("keydown", open, (e) => {
    if (e.key !== "Escape") return;
    setOpen(false);
    if (root.current?.contains(document.activeElement)) toggle.current?.focus();
  });

  // Safari does not move the focus on a tap, so no blur would tell that one went elsewhere.
  useDocumentEvent("pointerdown", open, (e) => {
    if (!root.current?.contains(e.target as Node)) setOpen(false);
  });

  return (
    <li
      ref={root}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        cancelClose();
        pointedAt.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        pointedAt.current = false;
        // A short grace period, so a diagonal move to the panel keeps it open.
        closeTimer.current = setTimeout(() => setOpen(false), 150);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        data-inside={item.children!.some((child) => child.href === pathname)}
        className="bar-link flex rounded-full"
      >
        <Link
          href={item.href}
          onClick={() => setOpen(false)}
          aria-current={pathname === item.href ? "page" : undefined}
          className={`${linkSize} rounded-s-full pr-0! xl:pr-0!`}
        >
          {item.label}
        </Link>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-label={`${item.label}: ${t("submenu")}`}
          // A mouse has opened it by getting here, so its click leaves it open.
          onClick={() => setOpen(pointedAt.current || !open)}
          className="grid h-11 w-9 cursor-pointer place-items-center rounded-e-full pr-1 xl:w-10"
        >
          <ChevronDown
            aria-hidden
            strokeWidth={2.25}
            className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <div
        data-open={open}
        inert={!open}
        className="menu-panel absolute left-1/2 top-full -ml-44 w-88 pt-4"
      >
        <ul className="rounded-card bg-white p-2.5 text-ink shadow-float">
          {item.children!.map(({ href, label, object }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={pathname === href ? "page" : undefined}
                className="flex min-h-14 items-center gap-3 rounded-[1.5rem] px-3 leading-snug transition-colors duration-200 hover:bg-mist focus-visible:outline-deep aria-[current=page]:bg-mint"
              >
                <SubmenuIcon object={object} />
                {label}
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
  const bar = useRef<HTMLElement>(null);
  const pageTop = useRef<HTMLDivElement>(null);
  const t = useTranslations("header");
  const footer = useTranslations("footer");
  const controls = useTranslations("controls");
  const pathname = usePathname();

  // The bar is see-through only while the top of the page is on screen.
  useEffect(() => {
    if (!pageTop.current) return;
    const io = new IntersectionObserver(([entry]) =>
      bar.current?.setAttribute("data-scrolled", String(!entry.isIntersecting))
    );
    io.observe(pageTop.current);
    return () => io.disconnect();
  }, []);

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

  useDocumentEvent("keydown", menuOpen, (e) => {
    if (e.key !== "Escape") return;
    closeMenu();
    menuButton.current?.focus();
  });

  const nav: NavItem[] = [
    { label: t("nav.home"), href: "/" },
    {
      label: t("nav.about"),
      href: "/about",
      children: [
        { label: t("nav.aboutDropdown.ceoMessage"), href: "/about/ceo-message", object: chat },
        { label: t("nav.aboutDropdown.company"), href: "/about/company", object: stacks },
        { label: t("nav.aboutDropdown.partners"), href: "/about/partners", object: halves },
        {
          label: t("nav.aboutDropdown.missionValues"),
          href: "/about/mission-values",
          object: compass,
        },
        {
          label: t("nav.aboutDropdown.socialResponsibility"),
          href: "/about/social-responsibility",
          object: balloons,
        },
      ],
    },
    {
      label: t("nav.services"),
      href: "/services",
      children: [
        {
          label: t("nav.servicesDropdown.distribution"),
          href: "/services/distribution",
          object: box,
        },
        { label: t("nav.servicesDropdown.pharmacy"), href: "/services/pharmacy", object: cross },
        {
          label: t("nav.servicesDropdown.childrenHospital"),
          href: "/services/children-hospital",
          object: bear,
        },
      ],
    },
    { label: t("contactButton"), href: "/contact" },
  ];

  let place = 0;
  const queue = () => ({ "--i": place++ }) as CSSProperties;

  return (
    <>
      <div ref={pageTop} aria-hidden className="absolute top-0 h-10 w-px" />
      <header
        ref={bar}
        data-menu={menuOpen}
        className="bar on-dark fixed inset-x-(--frame) top-(--frame) z-50 flex h-16 items-center justify-between gap-6 rounded-full pl-5 pr-2 lg:top-5 lg:h-18 lg:px-[calc(var(--edge)-var(--frame))]"
        style={{ viewTransitionName: "site-header" }}
      >
        <Link href="/" onClick={closeMenu} className="shrink-0 rounded-full">
          <span className="sr-only">{t("companyName")}</span>
          <Logo className="h-auto w-[clamp(7rem,36vw,9rem)] sm:w-40 xl:w-44" />
        </Link>

        <nav className="bar-glass hidden rounded-full p-1.5 lg:block">
          <ul className="flex items-center gap-0.5 whitespace-nowrap text-[0.975rem] font-medium">
            {nav.map((item) =>
              item.children ? (
                <Submenu key={item.href} item={item} pathname={pathname} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`bar-link rounded-full ${linkSize}`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? controls("closeMenu") : controls("openMenu")}
            onClick={() => setMenuOpen(!menuOpen)}
            className="bar-glass relative size-12 cursor-pointer rounded-full lg:hidden"
          >
            {["-translate-y-[4px]", "translate-y-[4px]"].map((rest, i) => (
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
        className="menu-sheet on-dark fixed inset-(--frame) z-40 overflow-y-auto overscroll-contain rounded-panel bg-night text-white lg:hidden"
      >
        <nav className="flex min-h-full flex-col justify-between gap-8 px-5 pb-5 pt-20">
          <ul>
            {nav.slice(0, -1).map((item) => (
              <li key={item.href} style={queue()} className="mt-2">
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex min-h-12 items-center text-2xl font-semibold tracking-[-0.03em] aria-[current=page]:text-lime"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mb-3">
                    {item.children.map(({ href, label, object }) => (
                      <li key={href} style={queue()}>
                        <Link
                          href={href}
                          onClick={closeMenu}
                          aria-current={pathname === href ? "page" : undefined}
                          className="flex min-h-12 items-center gap-3 text-[1.0625rem] leading-tight text-haze aria-[current=page]:text-lime"
                        >
                          <SubmenuIcon object={object} />
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <ul className="grid gap-2">
            <li style={queue()}>
              <Link href="/contact" onClick={closeMenu} className="btn btn-white w-full">
                {t("contactButton")}
              </Link>
            </li>
            <li className="flex justify-between px-1" style={queue()}>
              <a href="tel:+97698009898" className="flex min-h-11 items-center text-lg">
                {footer("phone")}
              </a>
              <a href="tel:+97699822129" className="flex min-h-11 items-center text-lg">
                {footer("phone2")}
              </a>
            </li>
          </ul>
        </nav>
        <Object3d
          src={capsuleLime}
          sizes="8rem"
          className="absolute right-6 top-20 w-24 rotate-12"
        />
      </div>
    </>
  );
}
