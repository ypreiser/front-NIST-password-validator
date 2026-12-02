const linkClass = "text-blue-600 hover:underline";

export default function DemoSection() {
  return (
    <header className="mb-6 rounded-md border border-gray-300 bg-gray-100 p-4 text-center">
      <p className="text-lg font-semibold">
        This site is a demo for the{" "}
        <a
          href="https://www.npmjs.com/package/nist-password-validator"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          nist-password-validator
        </a>{" "}
        library (v{__VALIDATOR_VERSION__}).
      </p>
      <p className="mt-2 text-lg">
        A lightweight, zero-dependency, open-source password validator following
        NIST guidelines.
      </p>
      <p className="mt-2 text-lg">
        Check out the{" "}
        <a
          href="https://github.com/ypreiser/NIST-password-ts"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          GitHub repository
        </a>{" "}
        for more information. Leave a star ⭐ if you like it!
      </p>
    </header>
  );
}
