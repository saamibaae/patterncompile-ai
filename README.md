# PatternCompile-AI

**PatternCompile-AI: Intelligent Garment Pattern Engineering and Manufacturing Optimization**

AetherMIND 2026 · Round 1 · Industry & Enterprise Automation · UN SDG 12, Target 12.5

PatternCompile-AI proposes a garment engineering workspace that turns paired front and back technical flats and a confirmed specification into editable, reviewable cutting patterns. The initial users are patternmakers and sample-room coordinators in Bangladesh’s knitwear factories.

**Round 1 static preview · prepared examples.** The exhibit and Pattern Studio present fixed drawings and review outcomes. The learned interpreter, compiler, independent checker and working exports are proposed for the authorized build.

[Public repository](https://github.com/saamibaae/patterncompile-ai) · [Official competition rules](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf)

**Live prototype.** The Round 1 frontend is deployed from GitHub `main` and is publicly accessible. [Open PatternCompile-AI](https://patterncompile-ai.vercel.app/)

## Judge walkthrough

1. Select **Explore the compiler** from the opening textile study. Scroll in either direction to follow the same crew-neck tee from paired flats through proposed learned cues, operator confirmation, the five-piece transformation, planned exports and independent review. Stage buttons and a reading transcript provide direct access.
2. At **Verification**, the prepared HOLD case shows a 530 mm export at the chest against a 520 mm ± 5 mm target. Compare the illustrative accepted digital review and missing-back-flat case. Select **Inspect in Pattern Studio** to open that case in the original exhibit.
3. Review the expansion diagrams and FY2025–26 export context. **Research** links to public studies, model and data choices, and the authorized build roadmap. **Impact** moves the same five pieces between two prepared placements for UN Target 12.5. Use the baseline and compact controls to inspect either arrangement directly. The closing drafting poster brings the prepared pieces back together for inspection.

![PatternCompile-AI concept preview with a technical tee illustration](public/preview.jpg)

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

AI and research tools used in this project, and what each did:

- **OpenAI Codex** wrote and edited frontend code, presentation components, prepared example data, documentation and original schematic vector artwork. It also did the scroll-directed redesign, technical diagrams, textile-study and pattern-plate animation, closing inspection artwork, and local verification.
- **Google Antigravity** assisted with frontend code, presentation components, documentation, prepared example data and vector artwork.
- **ChatGPT** assisted with project research synthesis, planning, and drafting and revising proposal text and prompts. The proposal document is maintained outside this repository.
- **Elicit** was used for literature and evidence searches on models, datasets, and industry context. Its reports are research summaries, not measurements from this project.
- **Claude (Anthropic)** assisted with project coordination, consistency audits of the repository, site, and proposal claims, and documentation edits. In the Dec 5 final refinement pass it also wrote and edited frontend code and CSS: the story-chapter rail (`src/components/ActRail.tsx`), `src/final-ascension.css` (reading thread, chapter stitch seams, hero depth, caption backing), the verification overshoot callout, a compiler label and export-tag fix, and the documentation screenshots and QA runs. All of this is static presentation code. Claude wrote no AI, geometry, verification or export logic.

Humans reviewed and directed all of this work. The social image is a browser capture of the authored exhibit. Open-source browser QA tools include Playwright and axe-core. The published prototype uses React, TypeScript, Vite, Tailwind CSS, Lucide, and self-hosted `@fontsource-variable/space-grotesk`, `@fontsource-variable/inter`, and `@fontsource-variable/jetbrains-mono` typography (OFL-1.1). GarmentCode and its dataset are cited as proposed build references. The current prototype ships no datasets, model weights, copied pattern assets or external API integrations.

Original project code is available under the [MIT License](LICENSE). Third-party dependencies retain their own terms. The team roster is pending publication approval.
