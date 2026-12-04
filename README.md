# PatternCompile-AI

**PatternCompile-AI: Intelligent Garment Pattern Engineering and Manufacturing Optimization**

AetherMIND 2026 · Round 1 · Industry & Enterprise Automation · UN SDG 12, Target 12.5

PatternCompile-AI proposes a garment engineering workspace that turns paired front and back technical flats and a confirmed specification into editable, reviewable cutting patterns. The initial users are patternmakers and sample-room coordinators in Bangladesh’s knitwear factories.

**Round 1 static preview · prepared examples.** The exhibit and Pattern Studio present fixed drawings and review outcomes. The learned interpreter, compiler, independent checker and working exports are proposed for the authorized build.

[Public repository](https://github.com/saamibaae/patterncompile-ai) · [Official competition rules](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf)

**Live prototype.** The Round 1 frontend is deployed from GitHub `main` and is publicly accessible. [Open PatternCompile-AI](https://patterncompile-ai.vercel.app/)

## Judge walkthrough

1. Open the site to see the paired **Technical flats**. Select **Explore the preview** or **Pattern pieces**, then select a piece to see how it relates to the garment.
2. Select **Review**. **Width outside tolerance** shows the prepared 530 mm export at the chest against a 520 mm ± 5 mm flat-width target. The example is held before cutting.
3. Select **Missing back view**. The front drawing is supplied and the back view is required before drafting. **Inspect in Pattern Studio** opens the matching case for more detail.
4. Open **Technical plan** for the proposed architecture and **Validation** for the planned sew-and-measure test.

![Paired crew-neck T-shirt flats in the Round 1 landing exhibit](public/preview.jpg)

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

The first pilot covers one adult short-sleeve crew-neck tee, one measured cotton single-jersey body lot and one qualified rib neckband. The starter model, drafting approach, export formats and physical validation gates are described in the architecture and roadmap. Marker optimization is later work.

## AI assistance and license

OpenAI Codex and Antigravity assisted with frontend code, presentation components, documentation, prepared example data and original schematic vector artwork. OpenAI Codex assisted with the drafting-sheet redesign and verification. The social image is a browser capture of the authored exhibit. The published prototype uses React, TypeScript, Vite, Tailwind CSS, Lucide, and self-hosted `@fontsource-variable/space-grotesk`, `@fontsource-variable/inter`, and `@fontsource-variable/jetbrains-mono` typography (OFL-1.1), with Playwright used for local verification. GarmentCode and its dataset are cited as proposed build references. The current prototype ships no datasets, model weights, copied pattern assets or external API integrations.

Original project code is available under the [MIT License](LICENSE). Third-party dependencies retain their own terms. The team roster is pending publication approval.
