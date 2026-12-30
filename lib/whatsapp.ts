import { site } from "./constants";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Fills "{name}" style tokens in a dictionary string. */
export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

/** Builds a "Label: value" message, leaving out fields the visitor left blank. */
export function enquiryMessage(intro: string, rows: Array<[label: string, value: string]>): string {
  const lines = rows
    .filter(([, value]) => value.trim() !== "")
    .map(([label, value]) => `${label}: ${value.trim()}`);
  return [intro, "", ...lines].join("\n");
}
