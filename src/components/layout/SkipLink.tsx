import { useT } from "@/i18n/context";

export function SkipLink() {
  const { t } = useT();
  return (
    <a href="#main-content" className="skip-link">
      {t.nav.skip}
    </a>
  );
}
