# Local checks

English | [Русский](README.ru.md)

From the repository root, run `node tests/links.cjs` with Node.js 20 or later. It checks local inline links, simple anchors, version labels and example IDs. It does not request external URLs.

For the form check, use Node.js 24 as in CI and install Playwright and Chrome separately. The test checks DOCX entries, checksums, document XML, multilingual text and report notices in all four languages. Run `node tests/form.cjs` with the Playwright module available to Node. The check uses a temporary browser context and fictional input. It checks structure, browser behavior and the license notices in the form and reports. A person still needs to review translation meaning and exported files in the target office software.
