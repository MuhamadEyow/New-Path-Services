import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Accessibility,
  Plus,
  Minus,
  RotateCcw,
  ArrowRight,
} from "lucide-react";
import * as Popover from "@radix-ui/react-popover";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/services/store";
import { Brand, SupportButton } from "./common";
const navItems = [
  { to: "/" as const, name: "Home" },
  { to: "/about" as const, name: "About Us" },
  { to: "/careers" as const, name: "Careers" },
  { to: "/contact" as const, name: "Contact Us" },
];
const serviceLinks = [
  { to: "/services/case-management" as const, name: "Waivered Case Management" },
  { to: "/services/245d-waivered-services" as const, name: "245D Waivered Services" },
  { to: "/services/fgdm" as const, name: "Family Group Decision Making Facilitation" },
];
export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (pathname.startsWith("/admin")) return <>{children}</>;
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <AccessibilityPanel />
    </>
  );
}
function Header() {
  const s = useSettings();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [mobile, setMobile] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const nav = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setMobile(false);
    setExpanded(false);
  }, [pathname]);
  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (
        event.target instanceof Element &&
        !nav.current?.contains(event.target) &&
        !event.target.closest(".mobile-menu")
      )
        setExpanded(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobile(false);
        setExpanded(false);
      }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <>
      <div className="site-topbar">
        <div className="container">
          <div className="top-contacts">
            <a href={`tel:${s.phone}`}>
              <Phone />
              {s.phone}
            </a>
            <a href={`mailto:${s.email}`}>
              <Mail />
              {s.email}
            </a>
          </div>
          <span className="location">
            <MapPin />
            Burnsville, Minnesota
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link to="/" className={`nav-link ${pathname === "/" ? "active" : ""}`}>
              Home
            </Link>
            <Link to="/about" className={`nav-link ${pathname === "/about" ? "active" : ""}`}>
              About Us
            </Link>
            <div className="nav-dropdown" ref={nav}>
              <div className="flex items-center gap-1">
                <Link
                  to="/services"
                  className={`nav-link ${pathname.startsWith("/services") ? "active" : ""}`}
                >
                  Our Services
                </Link>
                <Button
                  aria-label="Open services menu"
                  aria-expanded={expanded}
                  variant="ghost"
                  size="icon"
                  onClick={() => setExpanded(!expanded)}
                >
                  <ChevronDown />
                </Button>
              </div>
              {expanded && (
                <div className="dropdown-panel">
                  {serviceLinks.map((link) => (
                    <Link key={link.to} to={link.to}>
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              to="/careers"
              className={`nav-link ${pathname.startsWith("/careers") ? "active" : ""}`}
            >
              Careers
            </Link>
            <Link to="/contact" className={`nav-link ${pathname === "/contact" ? "active" : ""}`}>
              Contact Us
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <div className="header-support">
              <SupportButton />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-trigger"
              aria-label={mobile ? "Close navigation" : "Open navigation"}
              aria-expanded={mobile}
              onClick={() => setMobile(!mobile)}
            >
              {mobile ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {mobile && (
          <nav className="mobile-menu" aria-label="Mobile navigation">
            {navItems.slice(0, 2).map((link) => (
              <Link key={link.to} to={link.to}>
                {link.name}
              </Link>
            ))}
            <div className="flex items-center justify-between">
              <Link to="/services">Our Services</Link>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Expand mobile services"
                aria-expanded={expanded}
                onClick={() => setExpanded(!expanded)}
              >
                <ChevronDown />
              </Button>
            </div>
            {expanded &&
              serviceLinks.map((link) => (
                <Link className="mobile-sub" to={link.to} key={link.to}>
                  {link.name}
                </Link>
              ))}
            {navItems.slice(2).map((link) => (
              <Link to={link.to} key={link.to}>
                {link.name}
              </Link>
            ))}
            <SupportButton />
          </nav>
        )}
      </header>
    </>
  );
}
function Footer() {
  const s = useSettings();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>{s.tagline}</p>
            <p>
              Person-centered support. Individual choice. New paths toward meaningful, independent
              lives.
            </p>
          </div>
          <div>
            <h3>Quick Links</h3>
            <nav className="footer-links" aria-label="Footer">
              {navItems.map((link) => (
                <Link to={link.to} key={link.to}>
                  {link.name}
                </Link>
              ))}
              <Link to="/services">Our Services</Link>
            </nav>
          </div>
          <div>
            <h3>Our Services</h3>
            <div className="footer-links">
              {serviceLinks.map((link) => (
                <Link to={link.to} key={link.to}>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3>Get in Touch</h3>
            <div className="footer-links footer-contact">
              <a href={`tel:${s.phone}`}>
                <Phone />
                {s.phone}
              </a>
              <a href={`mailto:${s.email}`}>
                <Mail />
                {s.email}
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin />
                {s.address}
              </a>
            </div>
            <div className="actions">
              <SupportButton />
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {s.name}. All Rights Reserved.
          </span>
          <div>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/accessibility">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
function AccessibilityPanel() {
  const [size, setSize] = useState(0);
  const [contrast, setContrast] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const prefs = JSON.parse(localStorage.getItem("nps-accessibility") ?? "{}") as {
        size?: number;
        contrast?: boolean;
        reduce?: boolean;
      };
      setSize(prefs.size ?? 0);
      setContrast(prefs.contrast ?? false);
      setReduce(prefs.reduce ?? false);
    } catch {
      /* Default preferences. */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.toggle("large-text", size > 0);
    document.documentElement.classList.toggle("small-text", size < 0);
    document.documentElement.classList.toggle("high-contrast", contrast);
    document.documentElement.classList.toggle("reduce-motion", reduce);
    try {
      localStorage.setItem("nps-accessibility", JSON.stringify({ size, contrast, reduce }));
    } catch {
      /* Preferences still work in memory. */
    }
  }, [size, contrast, reduce, ready]);
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <Button
          size="icon"
          variant="ink"
          className="accessibility-launcher"
          aria-label="Accessibility preferences"
        >
          <Accessibility />
        </Button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          className="access-panel"
          side="top"
          sideOffset={12}
          align="end"
          aria-label="Accessibility preferences"
        >
          <div className="flex items-center justify-between">
            <h3>Accessibility</h3>
            <Popover.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close accessibility preferences">
                <X />
              </Button>
            </Popover.Close>
          </div>
          <div className="access-row">
            <span>Text size</span>
            <div className="flex gap-1">
              <Button
                size="icon"
                variant="outline"
                disabled={size <= -1}
                aria-label="Decrease text size"
                onClick={() => setSize(Math.max(-1, size - 1))}
              >
                <Minus />
              </Button>
              <Button
                size="icon"
                variant="outline"
                disabled={size >= 1}
                aria-label="Increase text size"
                onClick={() => setSize(Math.min(1, size + 1))}
              >
                <Plus />
              </Button>
            </div>
          </div>
          <label className="access-row">
            High contrast
            <input
              type="checkbox"
              checked={contrast}
              onChange={(e) => setContrast(e.target.checked)}
            />
          </label>
          <label className="access-row">
            Reduce animations
            <input type="checkbox" checked={reduce} onChange={(e) => setReduce(e.target.checked)} />
          </label>
          <Button
            variant="outline"
            className="mt-5 w-full"
            onClick={() => {
              setSize(0);
              setContrast(false);
              setReduce(false);
            }}
          >
            <RotateCcw />
            Reset Preferences
          </Button>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
