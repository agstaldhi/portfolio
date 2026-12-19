import { Link } from "react-router-dom";
import { useT } from "@/i18n/context";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const { t } = useT();

  return (
    <main
      id="main-content"
      className="relative z-10 min-h-[78svh] flex items-center pt-24 pb-16"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="rounded-[6px] border border-[var(--line)] bg-[var(--bg-elevated)] max-w-xl p-8 sm:p-10 space-y-5">
          <p className="type-small font-semibold text-[var(--accent)]">404</p>
          <h1 className="type-display-l text-[var(--ink)]">{t.system.notFoundTitle}</h1>
          <p className="type-body text-[var(--ink-muted)]">{t.system.notFoundBody}</p>
          <Button asChild size="lg">
            <Link to="/">{t.system.notFoundBack}</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
