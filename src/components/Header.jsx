import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../images/logo.png";
import "../styles/header.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [scrolledOnce, setScrolledOnce] = useState(false);

  const { pathname } = useLocation();
  const onHome = pathname === "/";

  // shrink + detect first scroll
  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 10;
      setCompact(isScrolled);

      if (isScrolled && !scrolledOnce) {
        setScrolledOnce(true); // run header animation ONCE
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrolledOnce]);

  // lock scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const navLink = ({ isActive }) => "nav-link" + (isActive ? " active" : "");

  return (
    <>
      <header
        className={[
          "site-header",
          onHome ? "over-hero" : "",
          compact ? "compact solid" : "floating",
          open ? "drawer-open" : "",
          scrolledOnce ? "header-animate" : "" // 👈 NEW ANIMATION CLASS
        ].join(" ")}
      >
        <div className="container header-grid">
          {/* Brand */}
          <Link
            to="/"
            className="brand"
            aria-label="Cancer CDS — BioGPT"
            onClick={() => setOpen(false)}
          >
            <img src={logo} alt="" className="brand-logo" />
            <span className="brand-name">Cancer CDS — BioGPT</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="primary-nav" aria-label="Main">
            <NavLink to="/" end className={navLink}>Home</NavLink>
            <NavLink to="/about" className={navLink}>About</NavLink>
            <NavLink to="/contact" className={navLink}>Contact</NavLink>
          </nav>

          {/* Desktop Auth */}
          <div className="auth">
            <Link to="/login" className="btn btn-ghost">Login</Link>
            <Link to="/register" className="btn">Register</Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-sheet"
            onClick={() => setOpen(v => !v)}
          >
            {open ? (
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"/>
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Backdrop */}
      <button
        className={`scrim ${open ? "open" : ""}`}
        aria-hidden={!open}
        tabIndex={-1}
        onClick={() => setOpen(false)}
      />

      {/* Mobile Drawer */}
      <aside
        id="mobile-sheet"
        className={`mobile-sheet ${open ? "open" : ""}`}
        aria-hidden={!open}
      >
        <nav className="sheet-nav" aria-label="Mobile">
          <NavLink to="/" end className="sheet-link" onClick={() => setOpen(false)}>
            <span className="ico"><svg viewBox="0 0 24 24"><path d="M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" fill="currentColor"/></svg></span>
            Home
          </NavLink>

          <NavLink to="/about" className="sheet-link" onClick={() => setOpen(false)}>
            <span className="ico"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2v6Zm0-8h-2V7h2v2Z" fill="currentColor"/></svg></span>
            About
          </NavLink>

          <NavLink to="/contact" className="sheet-link" onClick={() => setOpen(false)}>
            <span className="ico"><svg viewBox="0 0 24 24"><path d="M21 8v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8l9 5 9-5Zm-9 3L3.5 6.5A2 2 0 0 1 5 5h14a2 2 0 0 1 1.5 1.5L12 11Z" fill="currentColor"/></svg></span>
            Contact
          </NavLink>
        </nav>

        <div className="sheet-auth">
          <Link to="/login" className="btn btn-ghost" onClick={() => setOpen(false)}>Login</Link>
          <Link to="/register" className="btn" onClick={() => setOpen(false)}>Register</Link>
        </div>
      </aside>
    </>
  );
}
