# Site Intelligence & Asset Manifest: Instagram
**Source URL:** https://www.instagram.com/babalrayan.res/?hl=en
**Extracted Brand Title:** Instagram

## Analyzed Media Assets & Dimension Specifications
| Category | Local Path (use in img src) | Alt / Context | Dimensions | Aspect Ratio | Recommended Fit & Styling |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **LOGO** | `./assets/scraped/rzWiSjZRxk5.webp` | Favicon Logo | 32×32px | `1:1` | `h-12 w-auto object-contain` |
| **LOGO** | `./assets/scraped/f01UdNyJjJj.webp` | Favicon Logo | 76×76px | `1:1` | `h-12 w-auto object-contain` |
| **LOGO** | `./assets/scraped/mMvhX4currF.webp` | Favicon Logo | 120×120px | `1:1` | `h-12 w-auto object-contain` |
| **LOGO** | `./assets/scraped/5OCV_xUyQ5h.webp` | Favicon Logo | 152×152px | `1:1` | `h-12 w-auto object-contain` |
| **LOGO** | `./assets/scraped/MptwNl-B2pS.webp` | Favicon Logo | 167×167px | `1:1` | `h-12 w-auto object-contain` |
| **LOGO** | `./assets/scraped/icwX0xAk0pz.webp` | Favicon Logo | 180×180px | `1:1` | `h-12 w-auto object-contain` |
| **LOGO** | `./assets/scraped/QaBlI0OZiks.ico.png` | Favicon Logo | 32×32px | `1:1` | `h-12 w-auto object-contain` |

### Developer & Designer Directives for Ingested Assets:
1. **Use Relative `./assets/scraped/...` Paths**: Because `vite.config.ts` uses `base: './'`, always reference local scraped assets as `./assets/scraped/<filename>` (NEVER `/assets/...`).
2. **Logos (`logo`)**: Use in `Navbar.tsx` and `Footer.tsx` with `className="h-12 w-auto object-contain"`.
3. **Hero Images (`hero`)**: Use as full-bleed backgrounds or primary hero visuals with `className="w-full h-full object-cover"`.
4. **Cards & Showcase (`showcase` / `general`)**: Use in feature grids or menu/product cards with `className="w-full aspect-[4/3] object-cover rounded-xl"`.
5. **Zero Layout Shift**: Always preserve aspect ratio containers so images never distort or stretch.