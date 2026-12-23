# Envisor Consulting logo

The spiral wind-turbine mark with a lightning bolt, plus the ENVISOR / CONSULTING wordmark.
`original/` keeps the four source designs (blue on white and on navy, stacked and horizontal).

The files in this folder are vector traces of `original/3.jpg`, in the original white and blue.
Keep them here; every page loads its logo from this folder.

| File | Use on | Colours |
|---|---|---|
| `envisor-logo.svg` / `.png` | light backgrounds (ivory, white headers) | blue `#0049AB`, sky `#54AEE6` |
| `envisor-logo-white.svg` / `.png` | dark backgrounds (navy or black headers, PDF cover) | white `#FFFFFF`, sky `#54AEE6` |
| `envisor-mark.svg` / `.png` | symbol only, light backgrounds | blue, sky `#54AEE6` |
| `envisor-mark-white.svg` / `.png` | symbol only, dark backgrounds | white, sky `#54AEE6` |
| `/favicon.svg` | browser tab icon | white and sky mark on a blue rounded square |

Header usage: `<img class="brand-logo" src="assets/brand/envisor-logo.svg" alt="Envisor Consulting">`, 44 px high (36 px on phones).
Pages with a dark header (home, home-audit, maps, transformer) use `envisor-logo-white.svg`.

To re-trace from a new source image: `python3 tools/brand/trace_logo.py <image> <out.json>`
(needs numpy, Pillow, scipy and potracer).
