# Site Intelligence & Asset Manifest: Google Maps
**Source URL:** https://www.google.com/maps/place/Bab+Al+Rayan+Restaurant+%26+Cafeteria/@24.4717364
**Extracted Brand Title:** خرائط ‪Google‬‏‏
**Meta Description:** Find local businesses, view maps and get driving directions in Google Maps.

## Analyzed Media Assets & Dimension Specifications
| Category | Local Path (use in img src) | Alt / Context | Dimensions | Aspect Ratio | Recommended Fit & Styling |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **LOGO** | `./assets/scraped/staticmap.png` | Brand Hero | 900×900px | `1:1` | `h-12 w-auto object-contain` |
| **LOGO** | `./assets/scraped/web_maps_icon_32dp.ico.png` | Favicon Logo | 32×32px | `1:1` | `h-12 w-auto object-contain` |

### Developer & Designer Directives for Ingested Assets:
1. **Use Relative `./assets/scraped/...` Paths**: Because `vite.config.ts` uses `base: './'`, always reference local scraped assets as `./assets/scraped/<filename>` (NEVER `/assets/...`).
2. **Logos (`logo`)**: Use in `Navbar.tsx` and `Footer.tsx` with `className="h-12 w-auto object-contain"`.
3. **Hero Images (`hero`)**: Use as full-bleed backgrounds or primary hero visuals with `className="w-full h-full object-cover"`.
4. **Cards & Showcase (`showcase` / `general`)**: Use in feature grids or menu/product cards with `className="w-full aspect-[4/3] object-cover rounded-xl"`.
5. **Zero Layout Shift**: Always preserve aspect ratio containers so images never distort or stretch.