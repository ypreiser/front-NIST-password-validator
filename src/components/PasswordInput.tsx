import { useId, type FormEvent } from "react";
import type { ValidationResult } from "nist-password-validator";

type PasswordInputProps = {
  password: string;
  onPasswordChange: (value: string) => void;
  userName: string;
  onUserNameChange: (value: string) => void;
  showPassword: boolean;
  onToggleShowPassword: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  isValidating: boolean;
  result: ValidationResult | null;
};

const inputClass =
  "w-full rounded-md border border-gray-300 px-3 py-2 shadow-xs focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-hidden";

export default function PasswordInput({
  password,
  onPasswordChange,
  userName,
  onUserNameChange,
  showPassword,
  onToggleShowPassword,
  onSubmit,
  isValidating,
  result,
}: PasswordInputProps) {
  const userNameId = useId();
  const userNameHintId = useId();
  const passwordId = useId();

  return (
    <div className="rounded-lg bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold">Password Input</h2>

      <div className="mb-4 rounded-md border border-gray-300 bg-gray-50 p-4 text-gray-700">
        <p>
          <b>Strong Passwords, Simplified</b>
          <br />
          NIST has updated its password guidelines to prioritize simplicity and
          security. <b>Forget complex rules and focus on length.</b>
        </p>
        <ul className="list-disc pl-5">
          <li>
            <b>Length is Key:</b> At least 15 characters when the password is
            your only login factor (8 is the minimum only alongside multi-factor
            authentication). Longer is better.
          </li>
          <li>
            <b>Creative Freedom:</b> Use any printable characters: letters,
            numbers, symbols, spaces, emojis 😁, or other languages (
            <span lang="he">אפילו עברית</span>).
          </li>
          <li>
            <b>Unique and Unpredictable:</b> Avoid dictionary words, personal
            information, or anything related to the app or service.
          </li>
          <li>
            <b>Memorability Matters:</b> Use memorable passphrases that are easy
            for you to remember but difficult for others to guess.
          </li>
        </ul>
        <p>For more information see below 👇</p>
      </div>

      <form className="space-y-4" onSubmit={onSubmit} noValidate>
        <div className="space-y-1">
          <label
            htmlFor={userNameId}
            className="block text-sm font-medium text-gray-700"
          >
            User Name
          </label>
          <p id={userNameHintId} className="text-sm text-gray-500">
            Personal information is always added to the blocklist when you
            validate.
          </p>
          <input
            id={userNameId}
            aria-describedby={userNameHintId}
            value={userName}
            onChange={(e) => onUserNameChange(e.target.value)}
            type="text"
            name="username"
            autoComplete="username"
            className={inputClass}
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor={passwordId}
            className="block text-sm font-medium text-gray-700"
          >
            Password
          </label>
          <div className="relative">
            <input
              id={passwordId}
              type={showPassword ? "text" : "password"}
              name="password"
              value={password}
              onChange={(e) => onPasswordChange(e.target.value)}
              placeholder="Enter your password"
              autoComplete="new-password"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              className={`${inputClass} pr-11`}
            />
            <button
              type="button"
              onClick={onToggleShowPassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              aria-controls={passwordId}
              className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-gray-600 hover:text-gray-900"
            >
              <EyeIcon crossed={showPassword} />
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isValidating}
          className="w-full cursor-pointer rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isValidating ? "Validating..." : "Validate Password"}
        </button>
      </form>

      <div aria-live="polite">
        {result && (
          <div
            role="status"
            className={`mt-4 rounded-md p-4 ${
              result.isValid
                ? "bg-green-50 text-green-800"
                : "bg-red-50 text-red-800"
            }`}
          >
            <p className="font-medium">
              {result.isValid ? "Password is valid" : "Password is invalid"}
            </p>
            {result.errors.length > 0 && (
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {result.errors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function EyeIcon({ crossed }: { crossed: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
      focusable="false"
    >
      {crossed ? (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
        />
      ) : (
        <>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </>
      )}
    </svg>
  );
}
