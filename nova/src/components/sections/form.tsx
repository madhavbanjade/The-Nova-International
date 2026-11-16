"use client";

import { MapPin, Phone, ArrowRight, LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { Link } from "@/src/i18n/navigation";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";

type InquiryFormProps = {
  variant: "companies" | "jobSeekers" | "contact";
};

type FieldName = "name" | "company" | "email" | "phone";

export default function InquiryForm({ variant }: InquiryFormProps) {
  const t = useTranslations("Forms");
  const footer = useTranslations("Footer");
  const isContact = variant === "contact";
  const isJobSeeker = variant === "jobSeekers";
  const headingKey = isContact ? "contact" : isJobSeeker ? "jobSeekers" : "companies";
  const fieldNames: FieldName[] = isJobSeeker
    ? ["name", "email", "phone"]
    : ["name", "company", "email", "phone"];
  const formId = `inquiry-${variant}`;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [validationAttempted, setValidationAttempted] = useState(false);
  const [submission, setSubmission] = useState<"idle" | "sending" | "success" | "error">("idle");

  const getFieldError = (name: string, value: string) => {
    if (name === "name" && !value.trim()) return t("nameWarning");
    if (name === "email") {
      if (!value.trim()) return t("emailRequiredWarning");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return t("emailInvalidWarning");
    }
    if (name === "message" && !value.trim()) return t("messageWarning");
    return "";
  };

  const updateFieldError = (name: string, value: string) => {
    if (!validationAttempted) return;
    const error = getFieldError(name, value);
    setErrors((current) => {
      const next = { ...current };
      if (error) next[name] = error;
      else delete next[name];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const nextErrors: Record<string, string> = {};

    for (const name of ["name", "email", "message"]) {
      const error = getFieldError(name, String(formData.get(name) ?? ""));
      if (error) nextErrors[name] = error;
    }
    if (!formData.get("privacyConsent")) nextErrors.privacy = t("privacyWarning");

    setValidationAttempted(true);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setSubmission("idle");
      return;
    }

    setSubmission("sending");
    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: variant,
          name: String(formData.get("name") ?? ""),
          company: String(formData.get("company") ?? ""),
          email: String(formData.get("email") ?? ""),
          phone: String(formData.get("phone") ?? ""),
          inquiryType: String(formData.get("inquiryType") ?? ""),
          message: String(formData.get("message") ?? ""),
          privacyConsent: formData.get("privacyConsent") === "on",
          website: String(formData.get("website") ?? ""),
        }),
      });
      const result: { ok?: boolean } = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error("Submission failed");
      form.reset();
      setErrors({});
      setValidationAttempted(false);
      setSubmission("success");
    } catch {
      setSubmission("error");
    }
  };

  const renderField = (name: FieldName) => {
    const required = name === "name" || name === "email";
    const id = `${formId}-${name}`;
    const inputType = name === "email" ? "email" : name === "phone" ? "tel" : "text";
    const error = errors[name];

    return (
      <div key={name}>
        <Label htmlFor={id} className="mb-1.5 gap-1 text-[11px] font-semibold text-ink">
          {t(`${name}Label`)}
          {required && <span aria-hidden="true" className="text-red-600">*</span>}
        </Label>
        {error && <p id={`${id}-warning`} role="alert" className="mb-1 text-[11px] font-medium text-red-600">{error}</p>}
        <Input
          id={id}
          name={name}
          type={inputType}
          placeholder={t(`${name}Placeholder`)}
          required={required}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-warning` : undefined}
          inputMode={name === "phone" ? "tel" : undefined}
          pattern={name === "phone" ? "[0-9+()\\s-]*" : undefined}
          onChange={(event) => {
            const value = name === "phone"
              ? event.currentTarget.value.replace(/[^0-9+()\s-]/g, "")
              : event.currentTarget.value;
            if (name === "phone") event.currentTarget.value = value;
            updateFieldError(name, value);
          }}
          autoComplete={name === "name" ? "name" : name === "email" ? "email" : name === "phone" ? "tel" : "organization"}
          className={`h-11 rounded-none bg-white px-3 text-sm shadow-none placeholder:text-copy-muted/60 focus-visible:border-blue focus-visible:ring-0 ${error ? "border-red-600" : "border-line"}`}
        />
      </div>
    );
  };

  return (
    <section className={isJobSeeker ? "bg-light py-14 sm:py-16 lg:py-20" : "bg-white py-14 sm:py-16 lg:py-20"}>
      <div className={`mx-auto w-full px-5 sm:px-8 ${isContact ? "max-w-[1143px]" : "max-w-[703px]"}`}>
        <div className={isContact ? "grid gap-10 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-12" : ""}>
          <div>
            <p className={`eyebrow mb-3 text-[10px] ${!isContact ? "text-center" : ""}`}>{t(`${headingKey}Eyebrow`)}</p>
            <h2 className={`font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl ${!isContact ? "mx-auto text-center" : ""}`}>
              {t(`${headingKey}Title`)}
            </h2>

            <form
              noValidate
              className={`mt-6 grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 ${variant === "companies" ? "rounded-sm bg-light p-6 sm:p-8" : ""}`}
              onSubmit={handleSubmit}
            >
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              {fieldNames.map(renderField)}

              {isContact && (
                <div className="sm:col-span-2">
                  <Label htmlFor={`${formId}-inquiry`} className="mb-1.5 gap-1 text-[11px] font-semibold text-ink">
                    {t("inquiryLabel")}
                  </Label>
                  <select
                    id={`${formId}-inquiry`}
                    name="inquiryType"
                    defaultValue="hiring"
                    className="h-11 w-full rounded-none border border-line bg-white px-3 text-sm text-ink outline-none focus-visible:border-blue focus-visible:ring-2 focus-visible:ring-blue/20"
                  >
                    <option value="hiring">{t("inquiryHiring")}</option>
                    <option value="job-seeking">{t("inquiryJobSeeking")}</option>
                    <option value="other">{t("inquiryOther")}</option>
                  </select>
                </div>
              )}

              <div className="sm:col-span-2">
                <Label htmlFor={`${formId}-message`} className="mb-1.5 gap-1 text-[11px] font-semibold text-ink">
                  {t("messageLabel")}
                  <span aria-hidden="true" className="text-red-600">*</span>
                </Label>
                {errors.message && <p id={`${formId}-message-warning`} role="alert" className="mb-1 text-[11px] font-medium text-red-600">{errors.message}</p>}
                <Textarea
                  id={`${formId}-message`}
                  name="message"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? `${formId}-message-warning` : undefined}
                  placeholder={t("messagePlaceholder")}
                  onChange={(event) => updateFieldError("message", event.currentTarget.value)}
                  className={`min-h-[155px] resize-y rounded-none bg-white px-3 py-3 text-sm shadow-none placeholder:text-copy-muted/60 focus-visible:border-blue focus-visible:ring-0 ${errors.message ? "border-red-600" : "border-line"}`}
                />
              </div>

              <div className="sm:col-span-2">
                {errors.privacy && <p id={`${formId}-privacy-warning`} role="alert" className="mb-1 text-[11px] font-medium text-red-600">{errors.privacy}</p>}
                <Label htmlFor={`${formId}-privacy`} className="flex items-start gap-2 text-[10px] font-normal leading-relaxed text-copy-muted">
                  <input
                    id={`${formId}-privacy`}
                    name="privacyConsent"
                    type="checkbox"
                    required
                    aria-invalid={Boolean(errors.privacy)}
                    aria-describedby={errors.privacy ? `${formId}-privacy-warning` : undefined}
                    onChange={(event) => {
                      if (event.currentTarget.checked) setErrors((current) => {
                        const next = { ...current };
                        delete next.privacy;
                        return next;
                      });
                    }}
                    className="mt-0.5 size-3.5 shrink-0 accent-green"
                  />
                  <span>
                    {t("privacyPrefix")}{t("privacyPrefix") ? " " : ""}<Link href="/privacy" className="text-blue underline underline-offset-2">{footer("privacyPolicy")}</Link>{t("privacySuffix")}
                  </span>
                </Label>
              </div>

              <div className="sm:col-span-2">
                <Button type="submit" variant="green" size="sm" disabled={submission === "sending"} className="h-10 gap-3 rounded-sm px-4 text-xs font-bold">
                  {submission === "sending" ? <LoaderCircle aria-hidden="true" className="h-3.5 w-3.5 animate-spin" /> : null}
                  {submission === "sending" ? t("sending") : t("send")}
                  {submission !== "sending" && <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />}
                </Button>
                {submission === "success" && <p role="status" className="mt-3 text-sm font-medium text-green-dark">{t("submitSuccess")}</p>}
                {submission === "error" && <p role="alert" className="mt-3 text-sm font-medium text-red-600">{t("submitError")}</p>}
              </div>
            </form>
          </div>

          {isContact && (
            <aside className="flex flex-col gap-4 lg:pt-2" aria-label={t("contactTitle")}>
              <div className="border-t-2 border-green bg-light p-5">
                <Phone aria-hidden="true" className="mb-3 h-4 w-4 text-blue" />
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-green">{t("callUs")}</h3>
                <a href="tel:+81285425589" className="mt-1 block text-base font-semibold text-blue">0285-42-5589</a>
                <p className="mt-1 text-[10px] text-copy-muted">{t("businessHours")}</p>
              </div>
              <div className="border-t-2 border-green bg-light p-5">
                <MapPin aria-hidden="true" className="mb-3 h-4 w-4 text-blue" />
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-green">{t("visitUs")}</h3>
                <p className="mt-2 text-[11px] leading-relaxed text-copy-muted">
                  {footer("postalCode")}<br />
                  {footer("address")}
                </p>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
