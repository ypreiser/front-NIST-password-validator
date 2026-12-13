import InfoCard from "./InfoCard";

export default function GuidelinesSection() {
  return (
    <section className="rounded-lg bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold">Password Security Guidelines</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <InfoCard title="HIBP (Have I Been Pwned)">
          <p className="text-gray-600">
            HIBP (Have I Been Pwned) checks whether your password appears in
            known data breaches, aligning with NIST guidelines. These guidelines
            recommend verifying passwords against breach databases to prevent
            the reuse of compromised passwords.
          </p>
          <p className="text-gray-600">
            The HIBP database contains nearly 1 billion unique passwords. While
            this number might seem large, an attacker with a modern computer can
            try them all within seconds. Avoid using passwords found in such
            databases to enhance your security.
          </p>
          <p className="text-gray-600">
            Your password never leaves the browser: only the first 5 characters
            of its SHA-1 hash are sent (k-anonymity).
          </p>
        </InfoCard>

        <InfoCard title="Context-Specific Password Blocklists">
          <p className="text-gray-600">
            Context-specific password blocklists, in compliance with NIST
            guidelines, help ensure stronger password choices by disallowing
            predictable or commonly used passwords.
          </p>
          <ul className="list-disc pl-5 text-gray-600">
            <li>Common dictionary words</li>
            <li>Company-specific terms</li>
            <li>Context-specific phrases (e.g., project names)</li>
            <li>
              Users&apos; personal information (e.g., name, email, date of
              birth)
            </li>
          </ul>
        </InfoCard>

        <InfoCard title="NIST Guidelines Key Points (SP 800-63B-4)">
          <ul className="list-disc pl-5 text-gray-600">
            <li>
              <a
                href="https://pages.nist.gov/800-63-4/sp800-63b.html#password"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                View NIST Guidelines
              </a>
            </li>
            <li>
              Passwords used as the only authentication factor must be at least
              15 characters long. Passwords used as part of multi-factor
              authentication must be at least 8 characters.
            </li>
            <li>Allow passwords up to at least 64 characters.</li>
            <li>Support all printable ASCII characters and spaces.</li>
            <li>
              Unicode characters should be accepted, with each code point
              counted as one character.
            </li>
            <li>
              Do not enforce composition rules (e.g., requiring a mix of
              character types).
            </li>
            <li>
              Do not require periodic password changes unless there is evidence
              of compromise.
            </li>
            <li>
              Do not allow password hints accessible to unauthenticated users.
            </li>
            <li>
              Do not use knowledge-based authentication (KBA) or security
              questions.
            </li>
            <li>
              Always validate the full password as submitted; do not truncate
              it.
            </li>
            <li>
              Leading and trailing whitespace may be removed to prevent user
              errors; length is then validated after trimming.
            </li>
          </ul>
        </InfoCard>
      </div>
    </section>
  );
}
