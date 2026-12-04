# PatternCompile-AI

**Intelligent Garment Pattern Engineering and Manufacturing Optimization**

AetherMIND 2026 · Round 1 · Industry and Enterprise Automation · UN SDG 12, Target 12.5

PatternCompile-AI proposes a garment engineering workspace that turns flat sketches and measurement specifications into editable, reviewable cutting patterns. The initial users are patternmakers and sample-room coordinators in Bangladesh’s knitwear factories.

**Illustrative prototype — functional AI and manufacturing algorithms will be developed during the authorized competition build period.**

[Public repository](https://github.com/saamibaae/patterncompile-ai) · [Official competition rules](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf)

**Live prototype.** The Round 1 frontend is deployed from GitHub `main` and is publicly accessible. [Open PatternCompile-AI](https://patterncompile-ai.vercel.app/)

## Judge walkthrough

1. Open the prototype and select **Crew-neck tee**. Review the prepared sketch, fabric constraints and measurement specification.
2. Highlight the **Front**, **Back**, **Sleeve pair** and **Neckband** to inspect the prepared pattern drawing. Switch to **Verification** to see example check results.
3. Select **Chest discrepancy** and open **Verification**. The prepared finished chest of 106 cm exceeds the example tolerance around the 104 cm target. Select **Asymmetric drape** to see abstention and manual referral.
4. Return to the crew-neck or long-sleeve example. Open **Optional nesting** for a fictional marker and cost comparison, then **Planned exports** for the DXF, SVG and printable PDF handoff.

Every garment, result and comparison is predefined. The demo has four examples and runs locally in the browser. The prototype records no measurements or user inputs outside the current page state.

## Screenshots

Actual renders captured from the production build.

![Desktop landing page showing a flat sketch and sample pattern drawing](docs/screenshots/home-desktop.png)

[Desktop workspace](docs/screenshots/workspace-desktop.png) · [Tablet workspace](docs/screenshots/workspace-tablet.png) · [Mobile workspace](docs/screenshots/workspace-mobile.png) · [Measurement discrepancy](docs/screenshots/verification-desktop.png) · [Optional nesting](docs/screenshots/nesting-desktop.png) · [Export preview](docs/screenshots/export-desktop.png)

## Run locally

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production build runs TypeScript checking and emits static assets to `dist`. The connected Vercel project uses the Vite preset, `main` for production, `npm ci` for installation, and `npm run build` for the build. Vercel deploys pushes to the production branch through its Git integration. [Vercel Git deployment documentation](https://vercel.com/docs/git)

## Proposal and compliance

- [Architecture, model, datasets and independent verification](docs/ARCHITECTURE.md)
- [Industry application, business model and SDG measurement](docs/INDUSTRY_AND_IMPACT.md)
- [Ten-day build roadmap and development gates](docs/ROADMAP.md)
- [Round 1 competition compliance](docs/COMPETITION_COMPLIANCE.md)
- [Third-party tools, datasets and notices](THIRD_PARTY_NOTICES.md)
- [Contribution guidelines](CONTRIBUTING.md)

The initial build proposes a lightweight transfer-learned multi-task vision model, GarmentCode templates, measurement-aware fitting and independent geometric checks. The optional nesting module starts after pattern review. Commercial adoption, model performance, compatibility and waste impact remain unmeasured.

## AI assistance and license

OpenAI Codex and Antigravity assisted with frontend code, scroll-choreographed presentation components, documentation, prepared example data, and original vector illustration code. The on-site artwork credits and disclosures identify the assistance. Screenshots are direct browser captures. The published prototype uses React, TypeScript, Vite, Tailwind CSS, Lucide, and self-hosted `@fontsource-variable/space-grotesk`, `@fontsource-variable/inter`, and `@fontsource-variable/jetbrains-mono` typography (OFL-1.1), with Playwright used for local verification. GarmentCode and its dataset are cited as proposed build references. The current prototype ships no datasets, model weights, copied pattern assets or external API integrations.

Original project code is available under the [MIT License](LICENSE). Third-party dependencies retain their own terms. The team roster is pending publication approval.
