/** Questions, answer options and email format for the co-hosting form at /cohost. */

import { site } from "@/lib/site";

export const INTRODUCE = "Introduce you to someone technical";
export const KNOWS_SOMEONE = "I’m not technical, but I know someone who is";

export const technicalOptions = [
  "I’m technical and can host a workshop",
  "I’m technical and would rather help than host",
  KNOWS_SOMEONE,
  "Neither, but I’d like to help another way",
] as const;

export const helpOptions = [
  "Host or co-host a workshop",
  "Help attendees one-on-one during a session",
  "Bring my community or audience",
  INTRODUCE,
  "Something else",
] as const;

export const formatOptions = ["Online", "In person", "Either works"] as const;

const fields = [
  "name",
  "email",
  "title",
  "linkedin",
  "socials",
  "location",
  "technical",
  "help",
  "contact",
  "languages",
  "format",
  "community",
  "notes",
  "website",
] as const;

export type CohostAnswers = Record<(typeof fields)[number], string>;

const MAX_LENGTH = 3000;

/** Keeps only the known fields, trimmed and capped, whatever was sent. */
export function readAnswers(raw: Record<string, unknown>): CohostAnswers {
  return Object.fromEntries(
    fields.map((field) => {
      const value = raw[field];
      return [field, typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : ""];
    }),
  ) as CohostAnswers;
}

export function hasRequiredAnswers(answers: CohostAnswers) {
  return Boolean(
    answers.name &&
      answers.email &&
      answers.title &&
      answers.location &&
      answers.technical &&
      answers.help,
  );
}

export const formsubmitUrl = `https://formsubmit.co/ajax/${encodeURIComponent(site.email)}`;

/** The email as FormSubmit sends it: one table row per answer, blanks left out. */
export function formsubmitBody(answers: CohostAnswers) {
  const rows = Object.entries({
    name: answers.name,
    email: answers.email,
    title: answers.title,
    linkedin: answers.linkedin,
    other_socials: answers.socials,
    city_and_country: answers.location,
    technical: answers.technical,
    can_help_with: answers.help,
    technical_contact: answers.contact,
    languages: answers.languages,
    online_or_in_person: answers.format,
    community: answers.community,
    anything_else: answers.notes,
  }).filter(([, value]) => value);

  return {
    ...Object.fromEntries(rows),
    _replyto: answers.email,
    _subject: `Workshop co-hosting: ${answers.name.replace(/\s+/g, " ")}`,
    _template: "table",
    _captcha: "false",
  };
}

export function isDelivered(result: { success?: string | boolean } | null) {
  return result?.success === true || result?.success === "true";
}
