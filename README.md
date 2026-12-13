# NIST Password Validator Demo

An interactive React app that demonstrates the
[`nist-password-validator`](https://www.npmjs.com/package/nist-password-validator)
package. Use it to try passwords against the
[NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html#password)
rules and to see how each validator option changes the result.

## Features

- Validation on submit (button or <kbd>Enter</kbd>)
- Length checks (default minimum 15, maximum 100,000)
- Breach check against [Have I Been Pwned](https://haveibeenpwned.com/Passwords)
  using k-anonymity: only the first 5 characters of the password's SHA-1 hash
  leave the browser
- Context-specific blocklist with fuzzy matching; the user name is always
  included
- Every library option is adjustable from the UI

## Getting started

Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

## Scripts

| Script                 | What it does                                 |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start the Vite dev server                    |
| `npm run build`        | Type-check and build for production (`dist`) |
| `npm run preview`      | Serve the production build locally           |
| `npm test`             | Run the test suite (Vitest)                  |
| `npm run lint`         | Lint with ESLint                             |
| `npm run typecheck`    | Type-check with TypeScript                   |
| `npm run format`       | Format with Prettier                         |
| `npm run format:check` | Check formatting                             |

## Security

The production build ships a strict Content-Security-Policy as a `<meta>` tag
(see `vite.config.ts`). The only third-party origin the page can contact is
`api.pwnedpasswords.com`.

`netlify.toml` adds the headers a `<meta>` tag cannot set:
`Content-Security-Policy: frame-ancestors 'none'` (blocks framing),
`X-Content-Type-Options: nosniff` and `Referrer-Policy: no-referrer`. If you
host the build elsewhere, send the same headers from that server.

Dependencies and GitHub Actions are kept up to date by Dependabot
(`.github/dependabot.yml`), and Actions are pinned to commit SHAs.

## Built with

- [React](https://react.dev/) and TypeScript
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [nist-password-validator](https://www.npmjs.com/package/nist-password-validator)

## Contributing

Contributions are welcome. Please make sure `npm run lint`, `npm run typecheck`,
`npm test` and `npm run format:check` pass before opening a pull request.

## License

MIT. See [LICENSE](LICENSE).

## Related links

- [nist-password-validator on npm](https://www.npmjs.com/package/nist-password-validator)
- [nist-password-validator on GitHub](https://github.com/ypreiser/NIST-password-ts)
- [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html)

## Author

Yehoshua Preiser
