import type { ValidationOptions } from "nist-password-validator";

/**
 * Raw form state for the options panel. Numeric fields are kept as strings so
 * that an empty or partially typed input never becomes `NaN` in React state.
 */
export type OptionsForm = {
  minLength: string;
  maxLength: string;
  hibpCheck: boolean;
  trimWhitespace: boolean;
  errorLimit: string;
  blocklist: string;
  matchingSensitivity: string;
  maxEditDistance: string;
};

export const DEFAULT_OPTIONS: OptionsForm = {
  minLength: "15",
  maxLength: "100000",
  hibpCheck: true,
  trimWhitespace: true,
  errorLimit: "",
  blocklist: "",
  matchingSensitivity: "0.25",
  maxEditDistance: "5",
};

/** Empty input -> `undefined` (library default). Anything else -> number. */
const toNumber = (value: string): number | undefined =>
  value.trim() === "" ? undefined : Number(value);

type NumericRule = {
  field: keyof OptionsForm;
  label: string;
  isValid: (value: number) => boolean;
  requirement: string;
};

const NUMERIC_RULES: NumericRule[] = [
  {
    field: "minLength",
    label: "Minimum length",
    isValid: (n) => Number.isInteger(n) && n >= 1,
    requirement: "a whole number of at least 1",
  },
  {
    field: "maxLength",
    label: "Maximum length",
    isValid: (n) => Number.isInteger(n) && n >= 1,
    requirement: "a whole number of at least 1",
  },
  {
    field: "errorLimit",
    label: "Error limit",
    isValid: (n) => Number.isInteger(n) && n >= 1,
    requirement: "a whole number of at least 1",
  },
  {
    field: "matchingSensitivity",
    label: "Matching sensitivity",
    isValid: (n) => n >= 0 && n <= 1,
    requirement: "a number between 0 and 1",
  },
  {
    field: "maxEditDistance",
    label: "Max edit distance",
    isValid: (n) => Number.isInteger(n) && n >= 0,
    requirement: "a whole number of at least 0",
  },
];

/**
 * Checks the numeric fields before they reach the library. The form uses
 * `noValidate`, so the inputs' `min`/`max` attributes are not enforced, and the
 * library treats some invalid values (such as a minimum length of 0) as
 * "not set" or applies them silently. Empty fields are fine: they mean the
 * library default.
 */
export function validateForm(form: OptionsForm): string[] {
  const errors: string[] = [];
  for (const { field, label, isValid, requirement } of NUMERIC_RULES) {
    const value = toNumber(String(form[field]));
    if (value !== undefined && !(Number.isFinite(value) && isValid(value))) {
      errors.push(`${label} must be ${requirement}.`);
    }
  }
  return errors;
}

/**
 * Builds the blocklist for a validation run. The current user name is always
 * included, so it is checked on the very first validation and a changed user
 * name replaces the old one instead of piling up in the text area.
 * Terms are trimmed and de-duplicated case-insensitively.
 */
export function buildBlocklist(
  rawBlocklist: string,
  userName: string,
): string[] {
  const seen = new Set<string>();
  const terms: string[] = [];
  for (const candidate of [userName, ...rawBlocklist.split(",")]) {
    const term = candidate.trim();
    const key = term.toLowerCase();
    if (term === "" || seen.has(key)) continue;
    seen.add(key);
    terms.push(term);
  }
  return terms;
}

export function buildValidationOptions(
  form: OptionsForm,
  userName: string,
): ValidationOptions {
  return {
    minLength: toNumber(form.minLength),
    maxLength: toNumber(form.maxLength),
    hibpCheck: form.hibpCheck,
    trimWhitespace: form.trimWhitespace,
    errorLimit: toNumber(form.errorLimit),
    blocklist: buildBlocklist(form.blocklist, userName),
    matchingSensitivity: toNumber(form.matchingSensitivity),
    maxEditDistance: toNumber(form.maxEditDistance),
  };
}
