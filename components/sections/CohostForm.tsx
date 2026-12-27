"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/Button";
import {
  type CohostAnswers,
  formatOptions,
  formsubmitBody,
  formsubmitUrl,
  helpOptions,
  INTRODUCE,
  isDelivered,
  KNOWS_SOMEONE,
  readAnswers,
  technicalOptions,
} from "@/lib/cohost";
import { site } from "@/lib/site";

// 16px text on phones, so iOS does not zoom in when a field is tapped.
const fieldClass =
  "w-full rounded-sm border border-line-strong bg-ink px-4 py-3 text-base text-fg placeholder:text-white/35 focus:border-white/50 focus:outline-none sm:text-sm";

const labelClass = "text-sm leading-snug font-medium text-fg";
const hintClass = "text-sm leading-relaxed text-muted";

const optionClass =
  "flex min-h-11 cursor-pointer items-center gap-3 rounded-sm border border-line-strong px-4 py-3 text-sm leading-snug text-muted transition-colors duration-200 hover:border-white/40 has-checked:border-white/70 has-checked:text-fg";

async function sendAnswers(answers: CohostAnswers) {
  if (answers.website) return true;

  try {
    const direct = await fetch(formsubmitUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(formsubmitBody(answers)),
    });
    if (isDelivered(await direct.json())) return true;
  } catch {
    // Fall through to the same-origin API if the browser blocks FormSubmit.
  }

  const fallback = await fetch("/api/cohost", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(answers),
  }).catch(() => null);
  return Boolean(fallback?.ok);
}

function Optional() {
  return <span className="font-normal text-muted"> (optional)</span>;
}

function Field({
  id,
  label,
  hint,
  optional = false,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="grid content-start gap-2">
      <label htmlFor={id} className={labelClass}>
        {label}
        {optional && <Optional />}
      </label>
      {hint && (
        <p id={`${id}-hint`} className={hintClass}>
          {hint}
        </p>
      )}
      {children}
    </div>
  );
}

export function CohostForm() {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [technical, setTechnical] = useState("");
  const [help, setHelp] = useState<string[]>([]);
  const [helpMissing, setHelpMissing] = useState(false);
  const firstHelpRef = useRef<HTMLInputElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);

  // The form is long, so bring the thank-you message into view once it replaces it.
  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  const knowsSomeone = technical === KNOWS_SOMEONE || help.includes(INTRODUCE);

  function toggleHelp(option: string, checked: boolean) {
    setHelp((current) =>
      checked ? [...current, option] : current.filter((item) => item !== option),
    );
    if (checked) setHelpMissing(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (help.length === 0) {
      setHelpMissing(true);
      firstHelpRef.current?.focus();
      return;
    }

    const data = new FormData(event.currentTarget);
    const answers = readAnswers({
      ...Object.fromEntries(data),
      help: helpOptions.filter((option) => help.includes(option)).join(", "),
    });

    setStatus("sending");
    setStatus((await sendAnswers(answers)) ? "sent" : "error");
  }

  if (status === "sent") {
    return (
      <div
        ref={sentRef}
        tabIndex={-1}
        role="status"
        className="grid min-h-[22rem] scroll-mt-28 content-center gap-4 border border-line p-6 focus:outline-none sm:p-8"
      >
        <p className="text-xs font-semibold tracking-[0.16em] text-faint uppercase">
          Answers received
        </p>
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-balance sm:text-3xl">
          Thank you for offering to help.
        </h2>
        <p className="max-w-md text-base leading-relaxed text-muted">
          We’ll read your answers and get back to you by email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-7 border border-line p-5 sm:p-8">
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <Field id={`${id}-name`} label="Full name">
        <input id={`${id}-name`} name="name" required autoComplete="name" className={fieldClass} />
      </Field>

      <Field id={`${id}-email`} label="Email">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          className={fieldClass}
        />
      </Field>

      <Field id={`${id}-title`} label="What’s your title?">
        <input
          id={`${id}-title`}
          name="title"
          required
          autoComplete="organization-title"
          placeholder="What you do, and where"
          className={fieldClass}
        />
      </Field>

      <Field id={`${id}-location`} label="City and country">
        <input
          id={`${id}-location`}
          name="location"
          required
          placeholder="Toronto, Canada"
          className={fieldClass}
        />
      </Field>

      <Field id={`${id}-linkedin`} label="LinkedIn" optional>
        <input
          id={`${id}-linkedin`}
          name="linkedin"
          inputMode="url"
          autoCapitalize="none"
          autoCorrect="off"
          placeholder="Link to your profile"
          className={fieldClass}
        />
      </Field>

      <Field id={`${id}-socials`} label="Any other socials?" optional>
        <input
          id={`${id}-socials`}
          name="socials"
          autoCapitalize="none"
          autoCorrect="off"
          placeholder="Instagram, TikTok, YouTube, website"
          className={fieldClass}
        />
      </Field>

      <fieldset className="grid gap-2">
        <legend className={`${labelClass} mb-3`}>Are you technical, or do you know someone who is?</legend>
        {technicalOptions.map((option) => (
          <label key={option} className={optionClass}>
            <input
              type="radio"
              name="technical"
              value={option}
              required
              checked={technical === option}
              onChange={() => setTechnical(option)}
              className="size-4 shrink-0 accent-white"
            />
            {option}
          </label>
        ))}
      </fieldset>

      <fieldset
        className="grid gap-2"
        aria-describedby={helpMissing ? `${id}-help-error` : undefined}
      >
        <legend className={`${labelClass} mb-3`}>
          How can you help? <span className="font-normal text-muted">Pick any that fit.</span>
        </legend>
        {helpOptions.map((option, i) => (
          <label key={option} className={optionClass}>
            <input
              ref={i === 0 ? firstHelpRef : undefined}
              type="checkbox"
              checked={help.includes(option)}
              onChange={(event) => toggleHelp(option, event.target.checked)}
              className="size-4 shrink-0 accent-white"
            />
            {option}
          </label>
        ))}
        {helpMissing && (
          <p id={`${id}-help-error`} role="alert" className="text-sm text-red-400">
            Please pick at least one.
          </p>
        )}
      </fieldset>

      {knowsSomeone && (
        <Field
          id={`${id}-contact`}
          label="Who do you know, and how can we reach them?"
          hint="Please check that they’re okay with it first."
          optional
        >
          <input
            id={`${id}-contact`}
            name="contact"
            aria-describedby={`${id}-contact-hint`}
            placeholder="Their name, and an email or link"
            className={fieldClass}
          />
        </Field>
      )}

      <Field id={`${id}-languages`} label="Which languages could you host or help in?" optional>
        <input
          id={`${id}-languages`}
          name="languages"
          placeholder="English, French, Arabic, Darija"
          className={fieldClass}
        />
      </Field>

      <fieldset>
        <legend className={`${labelClass} mb-3`}>
          Online or in person?
          <Optional />
        </legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {formatOptions.map((option) => (
            <label key={option} className={optionClass}>
              <input
                type="radio"
                name="format"
                value={option}
                className="size-4 shrink-0 accent-white"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <Field id={`${id}-community`} label="Do you have a community or audience?" optional>
        <input
          id={`${id}-community`}
          name="community"
          placeholder="Where it is, and roughly how big"
          className={fieldClass}
        />
      </Field>

      <Field id={`${id}-notes`} label="Anything else you’d like us to know?" optional>
        <textarea
          id={`${id}-notes`}
          name="notes"
          rows={4}
          className={`${fieldClass} resize-y`}
        />
      </Field>

      <Button type="submit" disabled={status === "sending"} className="w-full sm:w-max">
        {status === "sending" ? "Sending…" : "Send my answers"}
      </Button>

      <p role="alert" className="text-sm text-red-400 empty:hidden">
        {status === "error" &&
          `We could not send your answers. Please try again, or email us at ${site.email}.`}
      </p>

      <p className={hintClass}>
        See our{" "}
        <a href="/privacy" className="guide-link hover:text-fg">
          privacy policy
        </a>{" "}
        for how we handle your details.
      </p>
    </form>
  );
}
