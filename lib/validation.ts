import type { FormCopy } from "./translations";

export type FieldName = "name" | "business" | "phone" | "email" | "product" | "quantity" | "message";
export type FormValues = Record<FieldName, string>;
export type FormErrors = Partial<Record<FieldName, string>>;
export type EnquiryKind = "wholesale" | "contact";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function phoneError(phone: string, copy: FormCopy["errors"]): string | undefined {
  if (!phone) return copy.phoneRequired;
  const digits = phone.replace(/\D/g, "");
  const allowed = /^\+?[\d\s().-]+$/.test(phone);
  return allowed && digits.length >= 10 && digits.length <= 15 ? undefined : copy.phoneInvalid;
}

export function validateEnquiry(kind: EnquiryKind, values: FormValues, copy: FormCopy["errors"]): FormErrors {
  const errors: FormErrors = {};
  if (!values.name) errors.name = copy.name;
  const phone = phoneError(values.phone, copy);
  if (phone) errors.phone = phone;
  if (values.email && !emailPattern.test(values.email)) errors.email = copy.email;
  if (kind === "wholesale") {
    if (!values.product) errors.product = copy.product;
    if (!values.quantity) errors.quantity = copy.quantity;
  } else if (!values.message) {
    errors.message = copy.message;
  }
  return errors;
}
