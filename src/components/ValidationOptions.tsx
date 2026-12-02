import { useId, type ReactNode } from "react";
import type { OptionsForm } from "../lib/options";

type ValidationOptionsProps = {
  options: OptionsForm;
  onChange: (patch: Partial<OptionsForm>) => void;
};

const controlClass =
  "w-full rounded-md border border-gray-300 px-2 py-1 text-sm shadow-xs focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-hidden";

export default function ValidationOptions({
  options,
  onChange,
}: ValidationOptionsProps) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-lg font-bold">Validation Options</h2>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Minimum Length">
          {(id) => (
            <input
              id={id}
              type="number"
              inputMode="numeric"
              value={options.minLength}
              onChange={(e) => onChange({ minLength: e.target.value })}
              min={1}
              placeholder="15 (default)"
              className={controlClass}
            />
          )}
        </Field>

        <Field label="Maximum Length">
          {(id) => (
            <input
              id={id}
              type="number"
              inputMode="numeric"
              value={options.maxLength}
              onChange={(e) => onChange({ maxLength: e.target.value })}
              min={1}
              placeholder="100000 (default)"
              className={controlClass}
            />
          )}
        </Field>

        <Field label="HIBP Check">
          {(id) => (
            <BooleanSelect
              id={id}
              value={options.hibpCheck}
              onChange={(hibpCheck) => onChange({ hibpCheck })}
            />
          )}
        </Field>

        <Field label="Trim Whitespace">
          {(id) => (
            <BooleanSelect
              id={id}
              value={options.trimWhitespace}
              onChange={(trimWhitespace) => onChange({ trimWhitespace })}
            />
          )}
        </Field>

        <Field
          label="Error Limit"
          hint="Number of errors to collect before stopping. Empty means no limit."
        >
          {(id) => (
            <input
              id={id}
              type="number"
              inputMode="numeric"
              value={options.errorLimit}
              onChange={(e) => onChange({ errorLimit: e.target.value })}
              min={1}
              placeholder="No limit"
              className={controlClass}
            />
          )}
        </Field>

        <fieldset className="col-span-2 rounded-lg border-4 border-gray-200 bg-gray-100 p-3">
          <legend className="px-1 text-sm font-semibold text-gray-800">
            Blocklist Options
          </legend>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Blocklist (comma-separated)" className="col-span-2">
              {(id) => (
                <textarea
                  id={id}
                  value={options.blocklist}
                  onChange={(e) => onChange({ blocklist: e.target.value })}
                  placeholder="e.g., password, admin, website name"
                  rows={2}
                  className={controlClass}
                />
              )}
            </Field>

            <Field label="Matching Sensitivity">
              {(id) => (
                <input
                  id={id}
                  type="number"
                  inputMode="decimal"
                  value={options.matchingSensitivity}
                  onChange={(e) =>
                    onChange({ matchingSensitivity: e.target.value })
                  }
                  min={0}
                  max={1}
                  step={0.05}
                  placeholder="0.25 (default)"
                  className={controlClass}
                />
              )}
            </Field>

            <Field label="Max Edit Distance">
              {(id) => (
                <input
                  id={id}
                  type="number"
                  inputMode="numeric"
                  value={options.maxEditDistance}
                  onChange={(e) =>
                    onChange({ maxEditDistance: e.target.value })
                  }
                  min={0}
                  placeholder="5 (default)"
                  className={controlClass}
                />
              )}
            </Field>
          </div>
        </fieldset>
      </div>
    </div>
  );
}

type FieldProps = {
  label: string;
  hint?: string;
  className?: string;
  children: (id: string) => ReactNode;
};

function Field({ label, hint, className = "", children }: FieldProps) {
  const id = useId();
  return (
    <div className={`space-y-1 ${className}`}>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      {hint && <p className="text-xs text-gray-500">{hint}</p>}
      {children(id)}
    </div>
  );
}

type BooleanSelectProps = {
  id: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

function BooleanSelect({ id, value, onChange }: BooleanSelectProps) {
  return (
    <select
      id={id}
      value={String(value)}
      onChange={(e) => onChange(e.target.value === "true")}
      className={controlClass}
    >
      <option value="true">Enabled</option>
      <option value="false">Disabled</option>
    </select>
  );
}
