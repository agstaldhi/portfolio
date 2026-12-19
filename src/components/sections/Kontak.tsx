import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { profile } from "@/data/profile";
import { useT } from "@/i18n/context";
import { RevealWeave } from "@/components/layout/RevealWeave";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type ContactValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
  botcheck?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Kontak() {
  const { t, pick } = useT();
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      botcheck: "",
    },
  });

  const onSubmit = async (values: ContactValues) => {
    if (values.botcheck && values.botcheck.length > 0) {
      reset();
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setSubmitState("error");
      setErrorMessage(`${t.kontak.errors.missingKey} ${profile.email}.`);
      return;
    }

    setSubmitState("submitting");
    setErrorMessage(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
        }),
      });

      const payload = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && payload.success !== false) {
        setSubmitState("success");
        toast.success(t.kontak.successToast);
        reset();
      } else {
        setSubmitState("error");
        setErrorMessage(
          payload.message || `${t.kontak.errors.network} ${profile.email}.`
        );
      }
    } catch {
      setSubmitState("error");
      setErrorMessage(`${t.kontak.errors.network} ${profile.email}.`);
    }
  };

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-heading"
      className="relative z-10 py-[var(--section-py)] border-t border-[var(--line)] bg-[var(--bg)]/78 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Left column: headline & direct channels over subtle 3D backdrop */}
          <div className="lg:col-span-5 min-w-0 space-y-8">
            <RevealWeave showRule className="space-y-4">
              <h2 id="kontak-heading" className="type-display-l text-[var(--ink)]">
                {t.kontak.heading}
              </h2>
              <p className="type-body text-[var(--ink-muted)]">
                {t.kontak.intro}
              </p>
              <p className="type-small font-medium text-[var(--accent)]">
                {pick(profile.responsePromise)}
              </p>
            </RevealWeave>

            <div className="space-y-2 pt-2">
              <h3 className="type-small font-semibold text-[var(--ink)]">
                {t.kontak.directHeading}
              </h3>
              <ul className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="min-h-[48px] flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 text-sm hover:text-[var(--accent)] transition-colors"
                  >
                    <span className="text-[var(--ink-muted)]">{t.kontak.emailLabel}</span>
                    <span className="font-medium">{profile.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 text-sm hover:text-[var(--accent)] transition-colors"
                  >
                    <span className="text-[var(--ink-muted)]">{t.kontak.whatsappLabel}</span>
                    <span className="font-medium">{profile.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 text-sm hover:text-[var(--accent)] transition-colors"
                  >
                    <span className="text-[var(--ink-muted)]">{t.kontak.githubLabel}</span>
                    <span className="font-medium">agstaldhi</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 text-sm hover:text-[var(--accent)] transition-colors"
                  >
                    <span className="text-[var(--ink-muted)]">{t.kontak.linkedinLabel}</span>
                    <span className="font-medium">agstaldhi</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 text-sm hover:text-[var(--accent)] transition-colors"
                  >
                    <span className="text-[var(--ink-muted)]">{t.kontak.xLabel}</span>
                    <span className="font-medium">{profile.xHandle}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right column: clean studio form panel */}
          <div className="lg:col-span-6 lg:col-start-7 min-w-0 rounded-[6px] border border-[var(--line)] bg-[var(--bg-elevated)]/95 p-6 sm:p-9 lg:p-10">
            <h3 className="type-heading text-[var(--ink)] mb-6">
              {t.kontak.formHeading}
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-botcheck">Leave blank</label>
                <input
                  id="contact-botcheck"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("botcheck")}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="contact-name">{t.kontak.nameLabel}</Label>
                  <Input
                    id="contact-name"
                    autoComplete="name"
                    placeholder={t.kontak.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    {...register("name", {
                      validate: (val) => val.trim().length >= 2 || t.kontak.errors.nameRequired,
                    })}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="type-small text-[var(--danger)]"
                    >
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-email">{t.kontak.emailFieldLabel}</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder={t.kontak.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    {...register("email", {
                      validate: (val) =>
                        EMAIL_PATTERN.test(val.trim()) || t.kontak.errors.emailInvalid,
                    })}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="type-small text-[var(--danger)]"
                    >
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-subject">{t.kontak.subjectLabel}</Label>
                <Input
                  id="contact-subject"
                  placeholder={t.kontak.subjectPlaceholder}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  {...register("subject", {
                    validate: (val) =>
                      val.trim().length >= 3 || t.kontak.errors.subjectRequired,
                  })}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="type-small text-[var(--danger)]"
                  >
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-message">{t.kontak.messageLabel}</Label>
                <Textarea
                  id="contact-message"
                  rows={5}
                  placeholder={t.kontak.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  {...register("message", {
                    validate: (val) =>
                      val.trim().length >= 10 || t.kontak.errors.messageRequired,
                  })}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="type-small text-[var(--danger)]"
                  >
                    {errors.message.message}
                  </p>
                )}
              </div>

              {submitState === "error" && errorMessage && (
                <div
                  role="alert"
                  className="rounded-[4px] border border-[var(--danger)] bg-[var(--bg)] p-4 type-small text-[var(--danger)]"
                >
                  {errorMessage}{" "}
                  <a
                    href={`mailto:${profile.email}`}
                    className="underline font-semibold text-[var(--ink)]"
                  >
                    {profile.email}
                  </a>
                </div>
              )}

              {submitState === "success" && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-[4px] border border-[var(--success)] bg-[var(--bg)] p-4 type-small text-[var(--success)]"
                >
                  {t.kontak.successBanner}
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={submitState === "submitting"}
                className="w-full sm:w-auto"
              >
                {submitState === "submitting" ? t.kontak.submitting : t.kontak.submit}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
