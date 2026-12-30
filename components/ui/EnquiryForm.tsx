"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import type { FormCopy } from "@/lib/translations";
import { validateEnquiry, type EnquiryKind, type FieldName, type FormErrors, type FormValues } from "@/lib/validation";
import { enquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import { buttonClass } from "./Button";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface EnquiryFormProps {
  kind: EnquiryKind;
  copy: FormCopy;
  /** First line of the WhatsApp message. */
  intro: string;
  productNames: string[];
}

interface FieldProps {
  id: string;
  name: FieldName;
  label: string;
  error?: string;
  hint?: string;
  /** Text shown after the label when the field can be left blank. */
  optional?: string;
  wide?: boolean;
  children: (control: {
    id: string;
    name: FieldName;
    className: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => ReactNode;
}

const fieldOrder: FieldName[] = ["name", "business", "phone", "email", "product", "quantity", "message"];

const controlClass =
  "mt-1 block w-full min-h-12 border-0 border-b border-olive bg-transparent px-0 py-2.5 text-lg text-charcoal transition-colors hover:border-forest focus:border-forest focus:shadow-[inset_0_-1px_0_var(--color-forest)] focus:outline-none aria-invalid:border-red-700 aria-invalid:shadow-[inset_0_-1px_0_var(--color-red-700)]";

function Field({ id, name, label, error, hint, optional, wide, children }: FieldProps) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="label text-forest">
        {label}
        {optional && <span className="font-normal text-charcoal"> ({optional})</span>}
      </label>
      {children({
        id,
        name,
        className: controlClass,
        "aria-invalid": Boolean(error),
        "aria-describedby": describedBy || undefined,
      })}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm({ kind, copy, intro, productNames }: EnquiryFormProps) {
  const [errors, setErrors] = useState<FormErrors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const wholesale = kind === "wholesale";

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(
      fieldOrder.map((name) => [name, String(data.get(name) ?? "").trim()]),
    ) as FormValues;

    const nextErrors = validateEnquiry(kind, values, copy.errors);
    setErrors(nextErrors);
    const firstInvalid = fieldOrder.find((name) => nextErrors[name]);
    if (firstInvalid) {
      setSentUrl(null);
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const url = whatsappUrl(
      enquiryMessage(
        intro,
        fieldOrder.map((name) => [copy[name], values[name]]),
      ),
    );
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  /** Clears a field's error, and any stale "message ready" notice, once it is edited. */
  const onEdit = (event: FormEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement;
    setSentUrl(null);
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const fieldProps = (name: FieldName) => ({
    id: `${kind}-${name}`,
    name,
    label: copy[name],
    error: errors[name],
  });

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form noValidate onSubmit={onSubmit} onChange={onEdit} className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      <Field {...fieldProps("name")}>
        {(control) => <input {...control} type="text" autoComplete="name" maxLength={100} required />}
      </Field>
      {wholesale && (
        <Field {...fieldProps("business")} optional={copy.optional}>
          {(control) => <input {...control} type="text" autoComplete="organization" maxLength={120} />}
        </Field>
      )}
      <Field {...fieldProps("phone")}>
        {(control) => <input {...control} type="tel" autoComplete="tel" maxLength={24} required />}
      </Field>
      <Field {...fieldProps("email")} optional={copy.optional} wide={!wholesale}>
        {(control) => <input {...control} type="email" autoComplete="email" maxLength={160} />}
      </Field>
      {wholesale && (
        <>
          <Field {...fieldProps("product")}>
            {(control) => (
              <select {...control} defaultValue="" required>
                <option value="" disabled>
                  {copy.productPlaceholder}
                </option>
                {[...productNames, copy.productSeveral].map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            )}
          </Field>
          <Field {...fieldProps("quantity")} hint={copy.quantityHint}>
            {(control) => <input {...control} type="text" maxLength={80} required />}
          </Field>
        </>
      )}
      <Field {...fieldProps("message")} optional={wholesale ? copy.optional : undefined} wide>
        {(control) => <textarea {...control} rows={4} maxLength={1000} required={!wholesale} />}
      </Field>

      <div className="sm:col-span-2">
        <button type="submit" className={buttonClass("green", "w-full sm:w-auto")}>
          <WhatsAppIcon />
          {copy.submit}
        </button>
        <p className="mt-4 max-w-prose text-sm">{copy.note}</p>
        <div role="status" className="mt-4">
          {hasErrors && <p className="font-medium text-red-700">{copy.errors.summary}</p>}
          {!hasErrors && sentUrl && (
            <div className="border-t-2 border-gold pt-4">
              <p className="font-medium text-forest">{copy.opened}</p>
              <a
                href={sentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-2 text-forest underline underline-offset-4"
              >
                {copy.openAgain}
              </a>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
