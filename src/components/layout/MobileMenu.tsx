"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

/** Hamburger toggle; the links themselves are server-rendered and passed as children. */
export function MobileMenu({ children }: { children: ReactNode }) {
  const t = useTranslations("common");
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close after navigating (page transitions intercept link clicks before they reach us).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t("closeMenu") : t("menu")}
        onClick={() => setOpen(!open)}
        className="text-ink hover:bg-primary-soft grid size-11 place-items-center rounded-full"
      >
        {open ? (
          <X aria-hidden className="size-6" />
        ) : (
          <Menu aria-hidden className="size-6" />
        )}
      </button>
      <div
        id="mobile-menu"
        hidden={!open}
        onClick={(e) =>
          (e.target as HTMLElement).closest("a") && setOpen(false)
        }
        className="border-ink/10 bg-bg shadow-soft absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b"
      >
        {children}
      </div>
    </div>
  );
}
