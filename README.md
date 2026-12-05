# PatternCompile-AI

**PatternCompile-AI: Intelligent Garment Pattern Engineering and Manufacturing Optimization**

AetherMIND 2026 · Round 1 · Industry & Enterprise Automation · UN SDG Target 12.5 (primary), 12.2 (supporting), 9.4 (secondary)

PatternCompile-AI proposes a garment engineering workspace that turns paired front and back technical flats and a confirmed specification into editable, reviewable cutting patterns. The initial users are patternmakers and sample-room coordinators in Bangladesh’s knitwear factories.

**Round 1 static preview · prepared examples.** The exhibit and Pattern Studio present fixed drawings and review outcomes. The learned interpreter, compiler, independent checker and working exports are proposed for the authorized build.

[Public repository](https://github.com/saamibaae/patterncompile-ai) · [Official competition rules](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf)

**Live prototype.** The Round 1 frontend is deployed from GitHub `main` and is publicly accessible. [Open PatternCompile-AI](https://patterncompile-ai.vercel.app/)

## Judge walkthrough

1. Scroll the opening film. The 3.0 version starts with one tee, then peels off the paperwork behind it, gathers it into one **Confirmed Garment Record** (a prepared example, ST-014), and walks six stations, one per module. The stage bar and header links jump to any of them; details in [docs/WEBSITE_3_0.md](docs/WEBSITE_3_0.md). Module 06 then continues the original film: one crew-neck tee goes from a product shot to stitch lines, paired front and back flats, proposed AI cues, a confirmed specification, exploded layers, flat cut pieces on a drafting table, a pattern sheet, and an independent check. The stage controls and chapter rail jump straight to any step. **Watch the walkthrough** starts it, and a text transcript sits under the film.
2. The film's check shows the prepared HOLD case: a 530 mm export at the chest against 520 mm ± 5 mm, 5 mm beyond the upper limit. The deviation is drawn four times larger and labelled. The prepared correction follows. The **release gate** section then compares three prepared outcomes: HOLD, needs review (missing back view) and to patternmaker.
3. **Open Pattern Studio** shows the same pieces on one millimetre sheet. Select a piece to see the seams it joins and its release state. The width-outside-tolerance example draws the HOLD overlay.
4. Further down: a modeled economics tape (scenarios, not measurements), the component architecture (one tee now, other families planned), Bangladesh export context, a searchable Research & Evidence Centre (every source labelled by type and how far it was checked, with its limits; inventory in [docs/EVIDENCE_INVENTORY.md](docs/EVIDENCE_INVENTORY.md)) and the roadmap, a resource and SDG plate (12.5 primary, 12.2 supporting, 9.4 secondary), and **Impact**, where the same five pieces move from a row to a nested placement on one roll for UN Target 12.5. That diagram is schematic and claims no saving.

All drawings come from one prepared geometry in millimetres (`src/film/geometry.ts`). Nothing on the site drafts, measures or exports.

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
- **Claude (Anthropic)** assisted with project coordination, consistency audits of the repository, site, and proposal claims, and documentation edits. In the Dec 5 final refinement pass it also wrote and edited frontend code and CSS: the story-chapter rail (`src/components/ActRail.tsx`), `src/final-ascension.css` (reading thread, chapter stitch seams, hero depth, caption backing), the verification overshoot callout, a compiler label and export-tag fix, and the documentation screenshots and QA runs. In the Dec 5 Black Label rebuild it wrote the scroll film (`src/film/`), the prepared millimetre drawing geometry, click navigation (`src/nav.ts`), the colour system (`src/sections.css`), the release gate section, the Pattern Studio sheet (`src/studio/`), and the redrawn component, marker and closing plates, plus QA scripts and screenshots. All of this is static presentation code: the geometry is a fixed illustration, not drafting. Claude wrote no AI, drafting, verification or export logic. In the Dec 6 3.0 pass ("Ascension") it also wrote the paperwork, confirmed-record and six-station scenes inside the film (`src/film/ascension.ts`, `Ascension.tsx`, `ascension.css`), the economics chapter and its scenario arithmetic (`src/components/Economics.tsx`, `src/content/`), the resource, SDG and finale plates, the content check (`scripts/check-content.mjs`) and the documentation for them. These are again static, prepared illustrations and modeled scenarios; see [docs/WEBSITE_3_0.md](docs/WEBSITE_3_0.md).

Humans reviewed and directed all of this work. The social image is a browser capture of the authored exhibit. Open-source browser QA tools include Playwright and axe-core. The published prototype uses React, TypeScript, Vite, Tailwind CSS, Lucide, and self-hosted `@fontsource-variable/space-grotesk`, `@fontsource-variable/inter`, and `@fontsource-variable/jetbrains-mono` typography (OFL-1.1). GarmentCode and its dataset are cited as proposed build references. The current prototype ships no datasets, model weights, copied pattern assets or external API integrations.

Original project code is available under the [MIT License](LICENSE). Third-party dependencies retain their own terms. The team roster is pending publication approval.
