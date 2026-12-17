import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { navLinks } from "@/lib/nav";
import { container } from "@/components/ui/Section";
import { BookingButton } from "@/components/booking/BookingButton";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const t = useTranslations("nav");
  const c = useTranslations("common");

  return (
    <header
      data-header
      className="header-scroll border-ink/5 bg-bg/95 fixed inset-x-0 top-0 z-40 border-b backdrop-blur"
    >
      <div
        className={`${container} flex h-16 items-center justify-between gap-3`}
      >
        <Logo />
        <nav aria-label={c("mainNav")} className="hidden xl:block">
          <ul className="flex items-center gap-6 text-[15px] font-medium">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-ink hover:text-primary after:bg-primary relative py-1 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 rtl:after:origin-right"
                >
                  {t(l.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <BookingButton className="min-h-11! px-5! max-sm:hidden!" />
          <MobileMenu>
            <nav aria-label={c("mainNav")} className={`${container} py-4`}>
              <ul className="divide-ink/5 divide-y text-lg font-medium">
                <li>
                  <Link href="/" className="text-ink block py-3">
                    {c("home")}
                  </Link>
                </li>
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-ink block py-3">
                      {t(l.key)}
                    </Link>
                  </li>
                ))}
              </ul>
              <BookingButton className="mt-4 w-full" />
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
