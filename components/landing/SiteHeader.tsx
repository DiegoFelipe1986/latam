"use client";

import { useCallback, useEffect, useId, useState } from "react";

const NAV_ITEMS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#innovacion", label: "Innovación" },
  { href: "#soluciones", label: "Soluciones" },
  { href: "#resultados", label: "Resultados" },
] as const;

function NavLinks() {
  return (
    <>
      {NAV_ITEMS.map((item) => (
        <a key={item.href} className="nav-link" href={item.href}>
          {item.label}
        </a>
      ))}
      <a className="btn btn-dark nav-cta" href="#contacto">
        Contáctanos
      </a>
    </>
  );
}

export function SiteHeader() {
  const drawerNavId = useId();
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 801px)");
    const onChange = () => {
      if (mq.matches) close();
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [close]);

  useEffect(() => {
    const onNavigate = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest(".nav a[href^='#']")) close();
    };
    document.addEventListener("click", onNavigate);
    return () => document.removeEventListener("click", onNavigate);
  }, [close]);

  return (
    <>
      <div
        className="nav-backdrop"
        data-open={open || undefined}
        onClick={close}
        aria-hidden="true"
      />

      <header className="site-header wrap">
        <a href="#inicio" className="site-header-brand" aria-label="Ir al inicio">
          <img src="/logo.png" width={180} height={64} alt="Latam Sistem S.A.S." />
        </a>

        <nav className="nav nav-desktop" aria-label="Principal">
          <NavLinks />
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls={drawerNavId}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
          <span className={`nav-toggle-bars${open ? " is-open" : ""}`} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </header>

      <aside
        className={`nav-drawer${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <div className="nav-drawer-panel">
          <a
            href="#inicio"
            className="nav-drawer-brand"
            aria-label="Ir al inicio"
            onClick={close}
          >
            <img src="/logo.png" width={180} height={64} alt="Latam Sistem S.A.S." />
          </a>

          <nav
            id={drawerNavId}
            className="nav nav-drawer-list"
            aria-label="Principal móvil"
          >
            <NavLinks />
          </nav>
        </div>
      </aside>
    </>
  );
}