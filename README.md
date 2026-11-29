# envisororg
## Company profile PDF

`Envisor-Company-Profile.pdf` (linked as "Company Profile" in the site header) is generated from
`company-profile.html`, which builds every page from `experts.js`. After changing experts or projects,
regenerate it with Playwright/Chromium installed:

```
node tools/build-company-profile.js
```
