/**
 * Small, dependency-free field validation for the public forms.
 * Everything here runs on the server as well as the client — the client copy
 * is a convenience, the server copy is the one that counts.
 */

export type FieldType = "text" | "email" | "url" | "textarea" | "select";

export interface FieldSpec {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  min?: number;
  max?: number;
  options?: readonly string[];
  placeholder?: string;
  help?: string;
  /** Rendered full width in the grid. */
  wide?: boolean;
}

const CONTROL_CHARS = /[\u0000-\u001F\u007F-\u009F]/g;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(spec: FieldSpec, raw: unknown): string | null {
  const value = typeof raw === "string" ? raw.trim() : "";

  if (!value) return spec.required ? `${spec.label} is required.` : null;

  if (spec.min && value.length < spec.min)
    return `${spec.label} must be at least ${spec.min} characters.`;
  if (spec.max && value.length > spec.max)
    return `${spec.label} must be ${spec.max} characters or fewer.`;

  if (spec.type === "email" && !EMAIL.test(value))
    return "Enter a valid email address.";

  if (spec.type === "url") {
    try {
      const u = new URL(value);
      if (u.protocol !== "https:" && u.protocol !== "http:")
        return "Links must start with http:// or https://";
    } catch {
      return "Enter a valid link, including https://";
    }
  }

  if (spec.type === "select" && spec.options && !spec.options.includes(value))
    return "Choose one of the listed options.";

  return null;
}

export function validateAll(
  specs: readonly FieldSpec[],
  data: Record<string, unknown>,
) {
  const errors: Record<string, string> = {};
  for (const spec of specs) {
    const err = validateField(spec, data[spec.name]);
    if (err) errors[spec.name] = err;
  }
  return errors;
}

/** Strip control characters and cap length before anything is relayed onward. */
export function clean(value: unknown, max = 2000) {
  if (typeof value !== "string") return "";
  return value
    .replace(CONTROL_CHARS, "")
    .trim()
    .slice(0, max);
}
