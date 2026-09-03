"use client";

import { useId, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { validateAll, type FieldSpec } from "@/lib/validate";
import { site } from "@/content/site";
import Button from "@/components/ui/Button";
import { Discord, Check, ArrowRight } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface Props {
  form: "apply" | "advertise" | "creator";
  fields: readonly FieldSpec[];
  submitLabel: string;
  successTitle: string;
  successBody: string;
  /** Small print rendered above the submit button. */
  consent?: string;
}

/**
 * Shared public form.
 *
 * Validation runs here for immediate feedback and again on the server, which
 * is the copy that decides. If the endpoint has nowhere to deliver to, the
 * form says so and points at Discord rather than faking a success state.
 */
export default function Form({
  form,
  fields,
  submitLabel,
  successTitle,
  successBody,
  consent,
}: Props) {
  const uid = useId();
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  const set = (name: string, v: string) => {
    setValues((s) => ({ ...s, [name]: v }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateAll(fields, values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`${uid}-${Object.keys(found)[0]}`)?.focus();
      return;
    }

    setStatus("sending");
    setMessage(null);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, form }),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus("done");
        return;
      }
      if (data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        return;
      }
      setStatus("error");
      setMessage(data.error ?? "Something went wrong.");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again, or post in the Discord.");
    }
  };

  if (status === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="clip-corner border border-gold/40 bg-gradient-to-b from-gold/[0.07] to-obsidian p-8 text-center sm:p-12"
        role="status"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center border border-gold/50 text-gold">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="display mt-7 text-[clamp(1.5rem,3.4vw,2.2rem)] text-parchment">
          {successTitle}
        </h3>
        <p className="mx-auto mt-4 max-w-md text-[0.9375rem] leading-relaxed text-fog">
          {successBody}
        </p>
        <div className="mt-8 flex justify-center">
          <Button
            href={site.discord.invite}
            variant="discord"
            icon={<Discord className="h-4 w-4" />}
          >
            Open the Discord
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      {fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const err = errors[f.name];
        const common = {
          id,
          name: f.name,
          value: values[f.name] ?? "",
          "aria-invalid": err ? true : undefined,
          "aria-describedby": err ? `${id}-err` : f.help ? `${id}-help` : undefined,
          placeholder: f.placeholder,
          className: cn(
            "w-full border bg-void/60 px-4 py-3.5 text-[0.9375rem] text-parchment transition-colors placeholder:text-fog/40",
            err
              ? "border-red-500/70 focus:border-red-400"
              : "border-stone focus:border-gold/70",
          ),
        };
        return (
          <div key={f.name} className={cn("flex flex-col gap-2", f.wide && "sm:col-span-2")}>
            <label htmlFor={id} className="label text-[0.5625rem] text-fog/70">
              {f.label}
              {f.required && <span className="ml-1.5 text-gold/70">*</span>}
            </label>

            {f.type === "textarea" ? (
              <textarea {...common} rows={5} onChange={(e) => set(f.name, e.target.value)} />
            ) : f.type === "select" ? (
              <select {...common} onChange={(e) => set(f.name, e.target.value)}>
                <option value="">Select…</option>
                {f.options?.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : (
              <input
                {...common}
                type={f.type === "email" ? "email" : f.type === "url" ? "url" : "text"}
                inputMode={f.type === "email" ? "email" : undefined}
                autoComplete={f.type === "email" ? "email" : "off"}
                onChange={(e) => set(f.name, e.target.value)}
              />
            )}

            {f.help && !err && (
              <p id={`${id}-help`} className="text-[0.75rem] leading-snug text-fog/60">
                {f.help}
              </p>
            )}
            <AnimatePresence>
              {err && (
                <motion.p
                  id={`${id}-err`}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-[0.75rem] leading-snug text-red-300"
                >
                  {err}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        );
      })}

      {/* honeypot — hidden, unfocusable, never announced */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          onChange={(e) => set("website", e.target.value)}
        />
      </div>

      {consent && (
        <p className="text-[0.75rem] leading-relaxed text-fog/60 sm:col-span-2">{consent}</p>
      )}

      {status === "error" && message && (
        <div
          role="alert"
          className="clip-corner-sm border border-red-500/40 bg-red-500/[0.06] p-4 text-[0.875rem] leading-relaxed text-red-200 sm:col-span-2"
        >
          {message}{" "}
          <a
            href={site.discord.invite}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-red-100"
          >
            Open Discord
          </a>
        </div>
      )}

      <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="clip-corner-sm group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden bg-gold px-8 py-4 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-void transition-colors hover:bg-gold-bright disabled:cursor-not-allowed disabled:opacity-60 focus-ring"
        >
          <span className="relative z-10">
            {status === "sending" ? "Sending…" : submitLabel}
          </span>
          <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
        </button>
        <p className="text-[0.75rem] leading-snug text-fog/60">
          Prefer Discord?{" "}
          <a
            href={site.discord.invite}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold underline underline-offset-4 hover:text-gold-bright"
          >
            Apply there instead
          </a>
          .
        </p>
      </div>
    </form>
  );
}
