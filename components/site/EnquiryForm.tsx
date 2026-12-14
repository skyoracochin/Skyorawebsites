"use client";

import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { leadSchema, type LeadInput } from "@/lib/validators/lead";
import { cn, telHref, whatsappHref } from "@/lib/utils";

/**
 * Admissions enquiry form.
 *
 * Validates with the same Zod schema the API uses, so the client and server can
 * never disagree about what counts as a valid phone number.
 *
 * When the backend has nowhere to store an enquiry it says so plainly and
 * surfaces the phone and WhatsApp buttons, rather than showing a success state
 * over a dropped message.
 */

const INTERESTS = [
  { value: "aviation", label: "Aviation" },
  { value: "it", label: "IT & Software" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

/**
 * Two skins. `dark` sits on an ink panel; `light` sits on a white card, with
 * grey filled fields and a black send button. Focus and invalid states are the
 * same in both.
 */
const TONES = {
  dark: {
    field:
      "mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-[0.9375rem] text-white outline-none transition-[border-color,background-color,box-shadow] placeholder:text-white/30 hover:border-white/20 focus-visible:border-amber-400/80 focus-visible:bg-white/[0.06] focus-visible:ring-4 focus-visible:ring-amber-400/15 aria-[invalid=true]:border-danger/70",
    label: "block text-sm font-medium text-white/80",
    optional: "font-normal text-white/40",
    chip: "border-white/10 bg-white/[0.03] text-white/70 peer-checked:border-amber-400/80 peer-checked:bg-amber-400/10 peer-checked:text-white hover:border-white/25",
    note: "text-white/45",
    error: "text-danger",
    body: "text-muted",
    gap: "space-y-6",
  },
  light: {
    field:
      "mt-1.5 w-full rounded-lg border border-transparent bg-[#f1f1f1] px-3.5 py-3 text-[0.9375rem] text-ink outline-none transition-[border-color,background-color,box-shadow] placeholder:text-ink/40 hover:bg-[#ebebeb] focus-visible:border-ink/60 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-amber-400/30 aria-[invalid=true]:border-red-600/70",
    label: "block text-xs font-medium text-ink/80",
    optional: "font-normal text-ink/45",
    chip: "border-transparent bg-[#f1f1f1] text-ink/70 peer-checked:border-ink peer-checked:bg-white peer-checked:text-ink hover:bg-[#ebebeb]",
    note: "text-ink/50",
    error: "text-red-700",
    body: "text-ink/60",
    gap: "space-y-4",
  },
} as const;

const INTEREST_ICON: Record<(typeof INTERESTS)[number]["value"], ReactNode> = {
  aviation: <path d="M2 16l20-6-20-6 4 6-4 6zM6 10h8" />,
  it: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  "not-sure": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 17h.01" />
    </>
  ),
};

export function EnquiryForm({
  source = "contact",
  tone = "dark",
  submitLabel = "Send enquiry",
}: {
  source?: LeadInput["source"];
  tone?: keyof typeof TONES;
  submitLabel?: string;
}) {
  const t = TONES[tone];
  const fieldClass = t.field;
  const labelClass = t.label;
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [showDirect, setShowDirect] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: { interest: "not-sure", source },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    setShowDirect(false);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const body: { ok?: boolean; error?: string; useDirectChannels?: boolean } =
        await response.json();

      if (!response.ok || !body.ok) {
        setStatus("error");
        setServerError(body.error ?? "Something went wrong. Please try again.");
        setShowDirect(Boolean(body.useDirectChannels));
        return;
      }

      setStatus("sent");
      reset();
    } catch {
      setStatus("error");
      setServerError("We couldn't reach the server. Please call or WhatsApp us instead.");
      setShowDirect(true);
    }
  });

  if (status === "sent") {
    return (
      <div className="py-10 text-center">
        <span
          className={cn(
            "mx-auto grid h-14 w-14 place-items-center rounded-full",
            tone === "light" ? "bg-ink text-white" : "bg-amber-400/15 text-amber-300",
          )}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="h-6 w-6 fill-none stroke-current"
            strokeWidth="2"
          >
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <p className="font-display mt-5 text-3xl font-semibold">Enquiry received</p>
        <p className={cn(t.body, "mt-3 text-sm leading-relaxed")}>
          A counsellor will call you back — usually within a few hours, and always within 24.
        </p>
        {tone === "light" ? (
          <button
            type="button"
            className="mt-6 min-h-11 text-sm font-medium underline underline-offset-4"
            onClick={() => setStatus("idle")}
          >
            Send another
          </button>
        ) : (
          <Button variant="ghost" className="mt-6" onClick={() => setStatus("idle")}>
            Send another
          </Button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={t.gap}>
      <div>
        <label htmlFor="lead-name" className={labelClass}>
          Your name
        </label>
        <input
          id="lead-name"
          type="text"
          autoComplete="name"
          placeholder="Full name"
          className={fieldClass}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "lead-name-error" : undefined}
          {...register("name")}
        />
        {errors.name && (
          <p id="lead-name-error" className={cn(t.error, "mt-2 text-sm")}>
            {errors.name.message}
          </p>
        )}
      </div>

      <div className={cn("grid sm:grid-cols-2", tone === "light" ? "gap-4" : "gap-6")}>
        <div>
          <label htmlFor="lead-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="lead-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit mobile"
            className={fieldClass}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "lead-phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone && (
            <p id="lead-phone-error" className={cn(t.error, "mt-2 text-sm")}>
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="lead-email" className={labelClass}>
            Email
          </label>
          <input
            id="lead-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "lead-email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id="lead-email-error" className={cn(t.error, "mt-2 text-sm")}>
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <fieldset>
        <legend className={labelClass}>I&rsquo;m interested in</legend>
        <div className="mt-2 grid grid-cols-3 gap-2.5">
          {INTERESTS.map((option) => (
            <label key={option.value} className="cursor-pointer">
              <input
                type="radio"
                value={option.value}
                className="peer sr-only"
                {...register("interest")}
              />
              <span
                className={cn(
                  "flex h-full flex-col items-center gap-2 rounded-xl border px-2 text-center text-sm transition-[border-color,background-color,color] peer-focus-visible:ring-4 peer-focus-visible:ring-amber-400/30",
                  tone === "light" ? "py-3" : "py-4",
                  t.chip,
                )}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden
                  className="h-5 w-5 fill-none stroke-current"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {INTEREST_ICON[option.value]}
                </svg>
                {option.label}
              </span>
            </label>
          ))}
        </div>
        {errors.interest && (
          <p className={cn(t.error, "mt-2 text-sm")}>{errors.interest.message}</p>
        )}
      </fieldset>

      <div>
        <label htmlFor="lead-time" className={labelClass}>
          Best time to call <span className={t.optional}>(optional)</span>
        </label>
        <input
          id="lead-time"
          type="text"
          placeholder="e.g. weekday evenings"
          className={fieldClass}
          {...register("preferredTime")}
        />
      </div>

      <div>
        <label htmlFor="lead-message" className={labelClass}>
          Message <span className={t.optional}>(optional)</span>
        </label>
        <textarea
          id="lead-message"
          rows={tone === "light" ? 3 : 4}
          placeholder="Anything you'd like the counsellor to know"
          className={cn(fieldClass, "resize-y")}
          {...register("message")}
        />
      </div>

      {/* Honeypot. Hidden from people, irresistible to bots. */}
      <div aria-hidden className="absolute left-[-9999px]">
        <label htmlFor="lead-company">Company website</label>
        <input
          id="lead-company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("companyWebsite")}
        />
      </div>

      <input type="hidden" {...register("source")} />

      {serverError && (
        <div
          role="alert"
          className={cn(
            "rounded-xl border p-4",
            tone === "light"
              ? "text-ink border-red-600/30 bg-red-50"
              : "border-danger/40 bg-danger/10",
          )}
        >
          <p className="text-sm">{serverError}</p>
          {showDirect && (
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={telHref(site.phone.e164)}
                className="text-void rounded-full bg-amber-400 px-4 py-2 text-sm font-medium"
              >
                Call {site.phone.display}
              </a>
              <a
                href={whatsappHref(site.whatsapp.number, site.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "rounded-full border px-4 py-2 text-sm",
                  tone === "light" ? "border-ink/40 text-ink" : "border-teal-400/60 text-teal-300",
                )}
              >
                WhatsApp us
              </a>
            </div>
          )}
        </div>
      )}

      {tone === "light" ? (
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-ink focus-visible:ring-ink/30 min-h-12 w-full rounded-full px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-black focus-visible:ring-4 focus-visible:outline-none disabled:opacity-60"
        >
          {isSubmitting ? "Sending…" : submitLabel}
        </button>
      ) : (
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Sending…" : submitLabel} <span aria-hidden>→</span>
        </Button>
      )}
      <p className={cn("flex items-center justify-center gap-2 text-center text-xs", t.note)}>
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="h-3.5 w-3.5 fill-none stroke-current"
          strokeWidth="1.8"
        >
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
        We never share your data. Enquiries are used only for admission counselling.
      </p>
    </form>
  );
}
