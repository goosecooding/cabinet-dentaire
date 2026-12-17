import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { container } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <div className={`${container} py-24 text-center`}>
      <p className="text-primary text-6xl font-extrabold">404</p>
      <h1 className="text-ink mt-4 text-3xl font-bold">{t("title")}</h1>
      <p className="text-muted mt-3 text-lg">{t("text")}</p>
      <Link href="/" className={buttonClass("primary", "mt-8")}>
        {t("back")}
      </Link>
    </div>
  );
}
