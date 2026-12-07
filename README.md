# Frank Armand — Portfolio

An editorial developer portfolio built with HTML, CSS, and JavaScript. No build step or runtime dependencies.

## Local preview

Serve the repository with `python3 -m http.server 4173`, then open `http://localhost:4173`.

## Experience

- Asymmetric hero, dimensional portrait collage, and a color/monochrome portrait control
- Actual WellFinder dashboard login screenshot, captured from the deployed web application, with a full-size viewer
- Filterable project gallery and keyboard-accessible case-study dialogs with original design images
- Interactive working-process narrative and expanded personal notes
- Local Frank.exe terminal with help, about, projects, stack, now, principles, roast, and clear commands
- Terminal command history, bounded output, composition-aware input, and text-only rendering
- Persistent light/dark themes, Guimaras clock, active-section navigation, and quick navigation with Ctrl/Cmd + K or /
- Optional after-hours personality copy, restrained entrance effects, and reduced-motion support

## Content and design

The academic biography and project context come from Frank’s existing portfolio and instructions. Design concepts are labeled. The WellFinder image is an actual login-page screenshot, without live monitoring or evaluation claims. Private contact details and repository contents are excluded.

`design-system/frank-portfolio/MASTER.md` records the generated UI/UX Pro Max guidance. `pages/home.md` records the intentional dark editorial overrides. The implementation uses semantic CSS tokens and preserves complete reading order without motion effects.

## Validation

JavaScript syntax, HTML anchor/asset checks, and browser interaction checks cover project filters, screenshot viewer, dialogs, process controls, terminal behavior and command history, quick navigation, themes, and portrait control. User input in the terminal renders as text. Browser iframe checks at 320, 375, 768, 1024, and 1440px found no horizontal document overflow after layout corrections. These are browser viewport checks, not physical-device tests.

## Deployment

Vercel project: `frankportfolio`. Repository: `Frankoy01/my-portfolio`. Work is saved on `portfolio-refresh` and deployed to a preview. Production publication remains pending owner approval.
