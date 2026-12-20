import { useCallback, useEffect, useRef, useState } from "react";

const NO_SECTIONS = [];
const DESKTOP_QUERY = "(min-width: 1280px)"; // breakpoint xl de Tailwind

const isDesktop = () =>
  typeof window !== "undefined" && window.matchMedia(DESKTOP_QUERY).matches;

function FloatingMenu({ sections = NO_SECTIONS }) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id ?? "");
  const [isOpen, setIsOpen] = useState(isDesktop);

  // Mientras hacemos scroll por un clic, ignoramos al observer para que el
  // resaltado no "parpadee" por las secciones intermedias.
  const isLockedRef = useRef(false);
  const unlockTimerRef = useRef(null);
  const unlockRef = useRef(null);

  /* ---------- Sección activa al hacer scroll ---------- */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isLockedRef.current) return;

        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    // La última sección suele ser corta y puede no llegar nunca a la franja
    // del observer: si estamos al final de la página, la marcamos activa.
    const handleScroll = () => {
      if (isLockedRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom && sections.length > 0) {
        setActiveSection(sections[sections.length - 1].id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sections]);

  /* ---------- Limpieza de timers/listeners ---------- */
  useEffect(() => {
    return () => {
      clearTimeout(unlockTimerRef.current);
      if (unlockRef.current) {
        window.removeEventListener("scrollend", unlockRef.current);
      }
    };
  }, []);

  /* ---------- Clic en el índice ---------- */
  const handleClick = useCallback((event, id) => {
    const element = document.getElementById(id);
    if (!element) return;

    event.preventDefault();
    setActiveSection(id);

    // Limpiar un bloqueo anterior, por si se hace clic varias veces seguidas
    clearTimeout(unlockTimerRef.current);
    if (unlockRef.current) {
      window.removeEventListener("scrollend", unlockRef.current);
    }

    isLockedRef.current = true;

    const unlock = () => {
      isLockedRef.current = false;
      clearTimeout(unlockTimerRef.current);
      window.removeEventListener("scrollend", unlock);
      unlockRef.current = null;
    };
    unlockRef.current = unlock;

    // `scrollend` en navegadores modernos; el timeout es el plan B
    window.addEventListener("scrollend", unlock, { once: true });
    unlockTimerRef.current = setTimeout(unlock, 1500);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // En pantallas pequeñas el menú tapa el contenido: lo cerramos al elegir
    if (!isDesktop()) setIsOpen(false);

    element.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  return (
    <nav
      aria-label="Table of contents"
      className="fixed bottom-4 right-4 z-50 xl:bottom-auto xl:right-8 xl:top-1/2 xl:-translate-y-1/2"
    >
      <div className="max-h-[70vh] w-44 sm:w-64 overflow-y-auto xl:max-h-[80vh] rounded-xl border border-border bg-background/90 p-3 shadow-lg sm:p-4 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          className="flex w-full cursor-pointer items-center justify-between gap-6 text-sm font-bold"
        >
          Contents
          <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
        </button>

        {isOpen && (
          <ul className="mt-3 space-y-2">
            {sections.map((section, index) => {
              const isActive = activeSection === section.id;

              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(event) => handleClick(event, section.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`block border-l-2 py-1 pl-3 text-xs transition-colors sm:text-sm ${
                      isActive
                        ? "border-accent font-semibold text-accent"
                        : "border-transparent text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    <span className="mr-2 hidden opacity-50 sm:inline">
                      {String(index).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </nav>
  );
}

export default FloatingMenu;
