# Security Policy

English | [Русский](SECURITY.ru.md)

## Supported versions

Security and privacy fixes target the `main` branch and the latest published pre-release (`0.1.0-pre.x`). Earlier pre-releases are not maintained.

## Scope

Report issues affecting:

- the browser form (`user-edition/web/index.html`) or offline launcher (`START.html`), such as XSS in report rendering or HTML/DOCX export, or unintended data exposure in `localStorage`;
- test scripts (`tests/`) or GitHub Actions workflows (`.github/workflows/checks.yml`);
- any accidental inclusion of private conversation records, credentials, or unintended personal metadata in the repository or release archives.

Memory-accuracy failures in third-party AI systems and methodological disagreements are out of scope for security reporting; use normal repository discussions or Issues once the repository is public.

## Reporting a vulnerability

**Please do not open a public GitHub Issue for security or privacy vulnerabilities.**

Report them privately using one of these channels:

1. **GitHub Private Vulnerability Reporting** in the repository's Security tab (when enabled).
2. Email to the organization's public contact address: `Nesertes@icloud.com`.

Include a brief description of the issue, reproduction steps, and the affected file or line if known. Do not send private companion conversations, raw chat archives, or third-party personal data.

## Response expectations

CMB is maintained by an independent researcher (`Nesertes`), so there is no guaranteed response SLA. Confirmed security or privacy issues are prioritized before public releases.
