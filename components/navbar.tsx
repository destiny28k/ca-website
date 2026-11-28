"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#why-choose", label: "Why Us" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#get-started-info", label: "Contact" },
];

const PHONE_DISPLAY = "+91 99870 45328";
const PHONE_HREF = "tel:+919987045328";
const EMAIL = "nareshca44@gmail.com";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  // Shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach((s) => observer.observe(s));

    const clearAtTop = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", clearAtTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", clearAtTop);
    };
  }, []);

  // Close mobile menu on Escape / when resizing up to desktop
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      {/* Top contact strip (desktop) */}
      <div className="hidden md:block bg-secondary text-secondary-foreground/80 text-[13px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-accent" />
            <span>Katrap, Badlapur East, Thane</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-2 hover:text-secondary-foreground transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-accent" />
              {EMAIL}
            </a>
            <span className="h-4 w-px bg-secondary-foreground/20" />
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 hover:text-secondary-foreground transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-accent" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <nav
        className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
          scrolled
            ? "bg-background/90 backdrop-blur-md border-border shadow-[0_4px_20px_-8px_rgba(0,0,0,0.15)]"
            : "bg-background border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-[72px]">
            {/* Logo lockup */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 shrink-0">
                <Image
                  src="/ca-logo.png"
                  alt="CA India logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="h-9 w-px bg-border" aria-hidden />
              <div className="leading-tight">
                <div className="text-[17px] sm:text-lg font-bold text-primary whitespace-nowrap">
                  CA Naresh Patel &amp; Co.
                </div>
                <div className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Chartered Accountants
                </div>
              </div>
            </Link>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = active === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-3 xl:px-4 py-2 text-[15px] font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-primary"
                        : "text-foreground/75 hover:text-foreground"
                    } after:absolute after:left-3 after:right-3 xl:after:left-4 xl:after:right-4 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-accent after:origin-left after:transition-transform after:duration-300 ${
                      isActive
                        ? "after:scale-x-100"
                        : "after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden xl:flex items-center">
              <Link
                href="#get-started-info"
                className="group inline-flex items-center gap-2 whitespace-nowrap px-5 py-2.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold text-sm"
              >
                Book a Consultation
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Mobile: call + menu */}
            <div className="flex items-center gap-1 lg:hidden">
              <a
                href={PHONE_HREF}
                aria-label="Call us"
                className="p-2.5 rounded-lg text-primary hover:bg-muted transition-colors"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                onClick={() => setIsOpen((o) => !o)}
                className="p-2.5 rounded-lg hover:bg-muted transition-colors"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
              >
                {isOpen ? (
                  <X className="w-6 h-6 text-foreground" />
                ) : (
                  <Menu className="w-6 h-6 text-foreground" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`lg:hidden grid transition-[grid-template-rows] duration-300 ease-out ${
            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden" inert={!isOpen}>
            <div className="border-t border-border bg-background px-4 sm:px-6 pt-3 pb-6">
              <ul className="divide-y divide-border">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between py-3.5 text-base font-medium transition-colors ${
                        active === link.href ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {link.label}
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-5 grid gap-3">
                <Link
                  href="#get-started-info"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Book a Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <div className="flex flex-col gap-2 pt-2 text-sm text-muted-foreground">
                  <a href={PHONE_HREF} className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-accent" />
                    {PHONE_DISPLAY}
                  </a>
                  <a href={`mailto:${EMAIL}`} className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-accent" />
                    {EMAIL}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
