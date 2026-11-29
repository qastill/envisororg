# envisororg
## Company profile PDF

`Envisor-Company-Profile.pdf` (linked as "Company Profile" in the site header) is generated from
`company-profile.html`, which builds every page from `experts.js`. After changing experts or projects,
regenerate it with Playwright/Chromium installed:

```
node tools/build-company-profile.js
```

The basemaps in `assets/map-sea.svg` and `assets/map-world.svg` are static (Natural Earth via
`world-atlas`); `tools/build-profile-maps.js` regenerates them if ever needed. Project markers are
placed by `company-profile.html` itself from the project locations.
