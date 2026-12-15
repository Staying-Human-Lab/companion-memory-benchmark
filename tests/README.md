# Local checks

[Русский](#ru)

From the repository root, run `node tests/links.cjs` with Node.js 20 or later. It checks local inline links, simple anchors, version labels and example IDs. It does not request external URLs.

For the form check, install Playwright and Chrome separately. Run `node tests/form.cjs` with the Playwright module available to Node. The check uses a temporary browser context and fictional input. It checks structure, browser behavior and the license notices in the form and reports. A person still needs to review translation meaning and exported files in the target office software.

<a id="ru"></a>
## Локальные проверки

Из корня проекта запустите `node tests/links.cjs` в Node.js 20 или новее. Скрипт проверяет локальные ссылки в тексте, простые якоря, версии и номера примеров. Внешние адреса не запрашиваются.

Для проверки формы нужны Chrome и модуль Playwright. Запустите `node tests/form.cjs` из корня проекта. Скрипт использует отдельный сеанс браузера и вымышленные данные. Он проверяет структуру, поведение формы и сведения о лицензиях в форме и отчётах. Смысл переводов и отображение выгрузок в офисных программах проверяются отдельно.
