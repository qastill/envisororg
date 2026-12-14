# Envisor Consulting logo

The spiral wind-turbine mark with a lightning bolt, plus the ENVISOR / CONSULTING wordmark.
`original/` keeps the four source designs (blue on white and on navy, stacked and horizontal).

The files in this folder are vector traces of `original/3.jpg`, recoloured to the website palette.
Keep them here; every page loads its logo from this folder.

| File | Use on | Colours |
|---|---|---|
| `envisor-logo.svg` / `.png` | light backgrounds (ivory, white headers) | navy `#0E1726`, gold `#A8843F` |
| `envisor-logo-white.svg` / `.png` | dark backgrounds (navy or black headers, PDF cover) | ivory `#F4EFE4`, gold `#C5A15A` |
| `envisor-mark.svg` / `.png` | symbol only, light backgrounds | navy, gold `#A8843F` |
| `envisor-mark-white.svg` / `.png` | symbol only, dark backgrounds | ivory, gold `#C5A15A` |
| `/favicon.svg` | browser tab icon | ivory and gold mark on a navy rounded square |

Header usage: `<img class="brand-logo" src="assets/brand/envisor-logo.svg" alt="Envisor Consulting">`, 44 px high (36 px on phones).
Pages with a dark header (home, home-audit, maps, transformer) use `envisor-logo-white.svg`.

To re-trace from a new source image: `python3 tools/brand/trace_logo.py <image> <out.json>`
(needs numpy, Pillow, scipy and potracer).
