import type { FieldSpec } from "@/lib/validate";

/** Fields are declared once and used by both the UI and the API route. */

export const DYNASTIES = [
  "Overworld Kings — House of Crown",
  "Nether Lords — House of Fire",
  "End Lords — House of Void",
  "Undecided",
] as const;

export const applyFields: readonly FieldSpec[] = [
  {
    name: "ign",
    label: "Minecraft username",
    type: "text",
    required: true,
    min: 3,
    max: 16,
    placeholder: "Your exact Java IGN",
  },
  {
    name: "discord",
    label: "Discord username",
    type: "text",
    required: true,
    min: 2,
    max: 40,
    placeholder: "e.g. yourname",
  },
  {
    name: "timezone",
    label: "Timezone / region",
    type: "text",
    required: true,
    max: 60,
    placeholder: "e.g. IST, GMT+5:30",
  },
  {
    name: "dynasty",
    label: "Dynasty you want",
    type: "select",
    required: true,
    options: DYNASTIES,
  },
  {
    name: "experience",
    label: "How you play",
    type: "textarea",
    required: true,
    min: 40,
    max: 900,
    wide: true,
    placeholder:
      "Builder, fighter, trader, schemer? What do you actually want to do in the realm?",
    help: "Specific beats long. Two or three honest sentences is plenty.",
  },
  {
    name: "referral",
    label: "Who invited you",
    type: "text",
    max: 40,
    placeholder: "Optional — so they get the credit",
  },
] as const;

export const advertiseFields: readonly FieldSpec[] = [
  {
    name: "brand",
    label: "Brand or project",
    type: "text",
    required: true,
    min: 2,
    max: 80,
  },
  {
    name: "contactName",
    label: "Contact name",
    type: "text",
    required: true,
    min: 2,
    max: 80,
  },
  {
    name: "email",
    label: "Contact email",
    type: "email",
    required: true,
    max: 120,
  },
  {
    name: "discord",
    label: "Discord username",
    type: "text",
    max: 40,
    placeholder: "Optional but faster",
  },
  {
    name: "link",
    label: "Link",
    type: "url",
    required: true,
    max: 300,
    placeholder: "https://",
  },
  {
    name: "placement",
    label: "Placement",
    type: "select",
    required: true,
    options: [
      "Community spotlight",
      "Discord announcement",
      "Event sponsorship",
      "Not sure yet",
    ],
  },
  {
    name: "pitch",
    label: "What you want to run",
    type: "textarea",
    required: true,
    min: 40,
    max: 900,
    wide: true,
    placeholder: "What is it, who is it for, and why is it a fit for this community?",
  },
] as const;

export const creatorFields: readonly FieldSpec[] = [
  { name: "name", label: "Your name or handle", type: "text", required: true, max: 60 },
  { name: "channel", label: "Channel link", type: "url", required: true, max: 300, placeholder: "https://" },
  { name: "discord", label: "Discord username", type: "text", required: true, max: 40 },
  { name: "ign", label: "Minecraft username", type: "text", required: true, min: 3, max: 16 },
  {
    name: "pitch",
    label: "What you would make here",
    type: "textarea",
    required: true,
    min: 40,
    max: 900,
    wide: true,
    placeholder: "The kind of content you make and the story you would want to follow.",
  },
] as const;
