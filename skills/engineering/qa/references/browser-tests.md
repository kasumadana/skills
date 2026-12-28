# Browser tests

Use the runner the project has. Without one, Playwright; its [best practices](https://playwright.dev/docs/best-practices) say the same in detail.

- **Look first.** Open the page, take a screenshot and read the accessibility tree before writing a selector.
- **Find things as a user does:** role and name, label, text. A test id when there is no such handle. Class names and XPath break on every redesign.
- **Wait for a state**, with assertions that retry. A fixed sleep is slow when it works and flaky when it doesn't.
- **Isolate:** fresh storage and own data per test; any order, in parallel. Log in once through setup and reuse the session.
- **Assert what the user sees**, then what must be true behind it.
- **Third parties** are stubbed at the network. One separate, scheduled test checks the real one.
- **On failure** keep trace, screenshot and console. Record traces on the first retry.
- **Few.** Ten journeys that always run beat two hundred that sometimes do.
- **Visual comparison** needs fixed fonts, data, time and machine.
