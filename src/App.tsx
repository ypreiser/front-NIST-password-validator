import { useRef, useState, type FormEvent } from "react";
import {
  validatePassword,
  type ValidationResult,
} from "nist-password-validator";
import DemoSection from "./components/DemoSection";
import PasswordInput from "./components/PasswordInput";
import ValidationOptions from "./components/ValidationOptions";
import GuidelinesSection from "./components/GuidelinesSection";
import {
  buildValidationOptions,
  DEFAULT_OPTIONS,
  validateForm,
  type OptionsForm,
} from "./lib/options";

export default function App() {
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("username");
  const [showPassword, setShowPassword] = useState(false);
  const [options, setOptions] = useState<OptionsForm>(DEFAULT_OPTIONS);
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  // Each run gets an id; a run only publishes its result if no newer run or
  // input change has happened since. This prevents a slow HIBP response from
  // showing a verdict for a password that is no longer in the field.
  const runIdRef = useRef(0);
  const invalidate = () => {
    runIdRef.current += 1;
    setResult(null);
    setIsValidating(false);
  };

  const updatePassword = (value: string) => {
    invalidate();
    setPassword(value);
  };
  const updateUserName = (value: string) => {
    invalidate();
    setUserName(value);
  };
  const updateOptions = (patch: Partial<OptionsForm>) => {
    invalidate();
    setOptions((prev) => ({ ...prev, ...patch }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const id = ++runIdRef.current;
    // Reject invalid option values up front, without a HIBP request.
    const formErrors = validateForm(options);
    if (formErrors.length > 0) {
      setResult({ isValid: false, errors: formErrors });
      setIsValidating(false);
      return;
    }
    setIsValidating(true);
    let next: ValidationResult;
    try {
      next = await validatePassword(
        password,
        buildValidationOptions(options, userName),
      );
    } catch (error) {
      next = {
        isValid: false,
        errors: [error instanceof Error ? error.message : String(error)],
      };
    }
    if (id !== runIdRef.current) return;
    setResult(next);
    setIsValidating(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <DemoSection />
      <main className="mx-auto max-w-7xl space-y-8">
        <h1 className="text-center text-3xl font-bold text-indigo-600">
          NIST Password Validator
        </h1>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <PasswordInput
            password={password}
            onPasswordChange={updatePassword}
            userName={userName}
            onUserNameChange={updateUserName}
            showPassword={showPassword}
            onToggleShowPassword={() => setShowPassword((v) => !v)}
            onSubmit={handleSubmit}
            isValidating={isValidating}
            result={result}
          />
          <ValidationOptions options={options} onChange={updateOptions} />
        </div>

        <GuidelinesSection />
      </main>
    </div>
  );
}
