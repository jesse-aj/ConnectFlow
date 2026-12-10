/** Uses the first name only, which reads warmer in a personal message. */
export function firstName(fullName: string): string {
  return fullName.trim().split(/\s+/)[0] ?? fullName;
}

/** Fills {name} in the template with the contact's first name. */
export function buildMessage(template: string, fullName: string): string {
  return template.replaceAll("{name}", firstName(fullName));
}

/** wa.me link with a prefilled message. Phone must be E.164 (+233...). */
export function whatsappLink(phoneE164: string, message: string): string {
  const digits = phoneE164.replace(/^\+/, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Returns an error message, or null if the template is acceptable. */
export function validateTemplate(template: string): string | null {
  const t = template.trim();
  if (!t.includes("{name}")) return "The message must include {name} so the person's name is filled in.";
  if (t.length < 10) return "The message is too short.";
  if (t.length > 1000) return "The message is too long (max 1000 characters).";
  return null;
}
