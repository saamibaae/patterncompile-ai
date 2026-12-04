# Proposed architecture

## Product scope

PatternCompile-AI starts with a narrow knit-top workflow. The intended input is a front flat sketch, accompanied by units, measurement definitions, desired ease and basic fabric constraints. The outputs would be editable panel geometry, an independent check report and a clear review or abstention state. Patternmaker approval remains a release gate. The Round 1 workspace uses original, hand-specified vector shapes and fixed data.

## Proposed system

| Stage | Proposed behavior | Evaluation or gate |
| --- | --- | --- |
| Input specification | Capture garment family, body and finished measurements, ease, construction assumptions and fabric constraints. | Check units and required fields. Resolve conflicting finished and body specifications with the patternmaker. |
| Perception | Fine-tune a lightweight MobileNetV3-class encoder with separate heads for garment family, sleeve style and neckline. Optional sparse landmarks require a supported annotation set. | Compare against a small baseline and report macro-F1 by head, confusion matrices, and coverage versus selective error on held-out styles. |
| Parametric drafting | Map the approved attributes to a restricted GarmentCode template family. Keep seams, stitch correspondence, grain and editable design parameters explicit. | Require successful construction for approved attribute combinations. Provide a manual route for ambiguous or unsupported sketches. |
| Measurement-aware fitting | Optimize allowed template parameters against the agreed finished measurements and ease, subject to hard geometry and seam constraints. | Report residuals per measurement. Flag infeasible specifications and require human review when thresholds are missed. |
| Independent verification | Read the candidate drawing and original specification using a separate check path. Report each check with units, tolerances and affected pieces. | Review deliberately invalid cases and known-good reviewed patterns. Prevent an automatic release when any required check fails or is inconclusive. |
| Handoff | Present editable geometry and validation evidence. Prioritize one export for the sprint, with DXF, SVG and printable PDF as planned formats. | Test DXF dialect and units in a target CAD tool, or validate SVG units and PDF calibration before promising interoperability. |

### Model and validation methodology

Begin with a transfer-learning backbone whose weights and training terms are recorded. Use garment category, neckline and sleeve labels with an explicit unknown or unsupported routed outcome. Compare a frozen feature baseline and a fine-tuned model. Build eligible synthetic technical flats from compatible templates only after the build window opens, and reserve independently drawn flats to probe the synthetic-to-real gap. Preserve attribution and avoid leakage by grouping template variants, garment identities and authors before splitting. Use validation data to calibrate thresholds and reserve a held-out set with ambiguous and unsupported styles for final evaluation. A later factory trial would capture reviewer agreement and failure reasons. Round 1 contains no training or inference results.

## Data availability and rights

| Candidate | Availability and terms | Planned use and caveat |
| --- | --- | --- |
| GarmentCodeData v2, Korosteleva et al. | ETH Zürich provides a public catalog, file access and dataset documentation. The publisher declares CC BY 4.0. [Catalog and downloads](https://www.research-collection.ethz.ch/items/9d16a4da-0d30-4963-8842-af20fcf82899) · [License](https://creativecommons.org/licenses/by/4.0/) | Candidate geometry and paired parametric references. Record dataset version, subset, attribution, modifications and any file-specific terms. Synthetic 3D simulation data does not provide independently drawn Bangladesh factory sketches. |
| GarmentCode software | MIT-licensed upstream code. [Repository and license](https://github.com/maria-korosteleva/GarmentCode) | Evaluate selected templates and their compatibility in the authorized sprint. Keep code and data licensing records separate. |
| DeepFashion2, Ge et al. | Authors publish data access instructions. Commercial training and redistribution rights for the underlying photos were not independently confirmed. [Author download instructions](https://github.com/switchablenorms/DeepFashion2#download-the-data) · [Dataset paper](https://openaccess.thecvf.com/content_CVPR_2019/papers/Ge_DeepFashion2_A_Versatile_Benchmark_for_Detection_Pose_Estimation_Segmentation_and_Re-Identification_of_Clothing_Images_paper.pdf) | Annotation precedent only. Photos differ from technical sketches and the current proposal does not depend on acquiring them. |
| Original or consented flats and specifications | No factory data are secured. Obtain written terms for any sample-room data, including reuse, retention, evaluation and publication. | Build a small held-out review set if consent and sufficient coverage are available. Otherwise describe external validation as pending. |

## Mathematical verification strategy

- Use physical units and a documented curve-length approximation tolerance. Verify closure and detect self-intersections using a method with a stated geometric error bound. Include degenerate edges and ambiguous cases in review.
- Measure paired sewing lines along their curves after accounting for seam allowances, intentional ease and corresponding notch locations. Compare the absolute residual against tolerances set for the garment or seam, then report the expected and observed values.
- Trace each finished measurement to the relevant seam or dimension. Report deviations in centimeters and applicability of each check. Check consistent grain definitions, notch correspondence, and proper offset orientation wherever a pattern includes allowances.
- Test candidate errors at the tolerance boundary and validate against a patternmaker-reviewed reference. Geometric acceptance cannot establish fit, drape, wash behavior, stretch recovery or cutting-machine compatibility. These need physical or end-tool validation.

## Optional fabric nesting

A downstream module could receive approved, immutable piece geometry, piece counts, usable width, grain and rotation allowances, piece spacing and directional fabric rules. A simple strip-packing baseline could be compared with a bounded constraint-aware search. A separate checker would confirm containment, separation, grain and required quantities. Hold the geometry, piece demand, roll width and time budget constant for comparisons. Pattern review and planned exports can work independently of nesting, and the sprint can finish with this module deferred.

## Open engineering risks

Sketch ambiguity, domain shift, sparse category coverage, template defects, fabric stretch and shrinkage, buyer-specific tolerances, DXF dialect differences, and access to independent factory reference patterns all limit early generalization. Measure reliability by construction family and document the failure modes before widening scope.
