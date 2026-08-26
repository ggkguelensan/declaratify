# Responsive projects

## Preserve one semantic journey

Mobile and desktop often present different controls for the same user action.
That is a page-object implementation detail when the person's sequence and
outcome remain the same.

```ts
await journey.openAccountFromHome();
```

The owning UI module may use a visible desktop navigation link or open a mobile
menu. Do not branch the `.spec.ts` by project name for this difference.

Create separate scenario steps only when the user-visible workflow truly
changes: different required information, different ordering, a platform-native
handoff, or a capability that is absent on one project.

## Choose projects by risk and audience

Use a small, explicit matrix that represents:

- the browser engines that matter;
- a representative narrow touch viewport;
- a representative iOS/WebKit viewport when iOS is supported;
- a desktop Chromium project when desktop remains a supported experience.

Prefer Playwright's built-in device descriptors. Do not copy a descriptor and
rewrite only its user agent to impersonate a different device. A custom profile
is justified only when viewport, input, scale, and user agent are all deliberate
test requirements.

Document that desktop/mobile emulation and WebKit approximate device classes;
they do not replace selective testing on real hardware.

## Keep scenario meaning aligned across projects

- Run the main happy path across the supported project matrix.
- Run a secondary scenario on every project only when its risk is responsive or
  browser-specific; otherwise choose representative coverage.
- Keep expectations semantic so layout changes do not fork the test.
- Put viewport-specific locators and navigation behavior inside page/region
  modules.
- Do not assert pixel positions or mobile-only markup when the contract is an
  action or outcome.

When a screenshot set is required, name artifacts by project and checkpoint so
evidence cannot be confused between viewports.
