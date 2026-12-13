import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useCallback, useEffect, useRef, useState } from "react";
import useScrolled from "@/src/hooks/useScrolled";
import { NAV, SERVICES } from "@/src/data/site";
import Icon from "@/src/components/common/Icon";

const isActive = (pathname, href) =>
  href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);

export default function Header() {
  const router = useRouter();
  const scrolled = useScrolled(24);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState(false); // desktop services dropdown: pointer hover
  const [pinned, setPinned] = useState(false); // ...or opened by click / keyboard
  const menuOpen = hovered || pinned;
  const dropdownRef = useRef(null);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  const closeAll = useCallback(() => {
    setMobileOpen(false);
    setHovered(false);
    setPinned(false);
  }, []);

  // Close menus after navigating.
  useEffect(() => {
    router.events.on("routeChangeComplete", closeAll);
    return () => router.events.off("routeChangeComplete", closeAll);
  }, [router.events, closeAll]);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.documentElement.classList.toggle("menu-locked", mobileOpen);
    return () => document.documentElement.classList.remove("menu-locked");
  }, [mobileOpen]);

  // Escape + outside click.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (mobileOpen) toggleRef.current?.focus();
        closeAll();
      }
    };
    const onClick = (e) => {
      if (
        menuOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setHovered(false);
        setPinned(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [mobileOpen, menuOpen, closeAll]);

  // Move focus into the mobile panel when it opens and keep Tab inside it.
  useEffect(() => {
    if (!mobileOpen || !panelRef.current) return undefined;
    const panel = panelRef.current;
    const focusables = () => panel.querySelectorAll("a[href], button");
    focusables()[0]?.focus();
    const trap = (e) => {
      if (e.key !== "Tab") return;
      const list = [toggleRef.current, ...focusables()].filter(Boolean);
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => document.removeEventListener("keydown", trap);
  }, [mobileOpen]);

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}${mobileOpen ? " is-open" : ""}`}
    >
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Seniorz Dev home">
          <img
            src="/images/logo.png"
            alt="Seniorz Dev"
            width={900}
            height={154}
            style={{
              width: "200px",
              height: "auto",
              objectFit: "contain",
              display: "block",
            }}
          />
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          <ul>
            {NAV.map((item) =>
              item.children ? (
                <li
                  key={item.href}
                  className="has-menu"
                  ref={dropdownRef}
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                >
                  <div className="menu-trigger-row">
                    <Link
                      href={item.href}
                      className={`nav-link${isActive(router.pathname, item.href) ? " is-active" : ""}`}
                      aria-current={
                        isActive(router.pathname, item.href)
                          ? "page"
                          : undefined
                      }
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      className="menu-caret"
                      aria-label="Show service links"
                      aria-expanded={menuOpen}
                      aria-haspopup="true"
                      onClick={() => setPinned((v) => !v)}
                    >
                      <Icon name="ChevronDown" size={16} />
                    </button>
                  </div>
                  <ul className={`dropdown${menuOpen ? " is-open" : ""}`}>
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services#${s.slug}`}
                          onClick={closeAll}
                          tabIndex={menuOpen ? 0 : -1}
                        >
                          <Icon name={s.icon} size={18} />
                          <span>{s.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`nav-link${isActive(router.pathname, item.href) ? " is-active" : ""}`}
                    aria-current={
                      isActive(router.pathname, item.href) ? "page" : undefined
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="header-actions">
          <Link href="/contact" className="btn btn-primary btn-sm header-cta">
            <span>Let&apos;s Talk</span>
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <Icon name={mobileOpen ? "X" : "Menu"} size={24} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        className={`mobile-panel${mobileOpen ? " is-open" : ""}`}
        hidden={!mobileOpen}
        role="dialog"
        aria-label="Site menu"
      >
        <nav aria-label="Mobile">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={
                    isActive(router.pathname, item.href) ? "is-active" : ""
                  }
                  aria-current={
                    isActive(router.pathname, item.href) ? "page" : undefined
                  }
                  onClick={closeAll}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href="/contact"
          className="btn btn-primary mobile-cta"
          onClick={closeAll}
        >
          <span>Let&apos;s Talk</span>
          <Icon name="ArrowRight" size={18} className="btn-arrow" />
        </Link>
      </div>
    </header>
  );
}
