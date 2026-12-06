# Proposed architecture

## Product scope

The first garment is one adult short-sleeve, set-in crew-neck knit tee made with one cotton single-jersey body lot to be measured and one rib neckband to be qualified. The operator confirms the construction choices, finished measurements and material profile. Fit, hidden construction and fabric behavior require separate evidence. The Round 1 exhibit and workspace use original schematic drawings and prepared outcomes.

## Proposed system

| Stage | Proposed behavior | Evaluation or gate |
| --- | --- | --- |
| Specification | Pair the front and back technical flats. Record construction choices, measurement units and conventions, and the material profile. | Check that both views and required dimensions are present. Resolve conflicts with the operator. |
| Perception | Use frozen MobileNetV3-Small with lightweight heads to suggest visible construction attributes. DINOv2 is a possible research challenger. An optional frontier multimodal API extension may be evaluated for complex or ambiguous designs only; it is not required, and its use depends on measured accuracy, cost, privacy and latency. Its output would still go to operator confirmation and could not invent hidden construction, measurements or material properties. | Compare suggestions with simpler alternatives at comparable coverage. Examine errors and abstentions by construction attribute. |
| Parametric drafting | Use a CPU-based compiler and a rights-cleared reference block. Trial GarmentCode against engineering gates, with a smaller parametric implementation as fallback. | Verify that the initial tee can be constructed, edited and exported with explicit seam and notch correspondence. |
| Independent verification | A separate reader checks scale, closed contours, seam pairing, notches, grain, allowances and digitally observable dimensions against the confirmed spec. | Use deliberately invalid inputs and patternmaker-reviewed references. A hold routes to operator review before cutting. |
| Handoff | Plan versioned JSON, editable SVG and an actual-size tiled PDF with a print-scale check. | Check schema versioning, unit preservation and print calibration. Industrial DXF is later scope. |

Use independently drawn flats where available to probe the synthetic-to-real gap. Group template variants, garment identities and authors before splitting. Use validation data to calibrate confidence thresholds and reserve held-out cases to test ambiguity and missing views. Measure how often the operator accepts or corrects the suggestions. Round 1 shows prepared records.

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
- Trace each finished measurement to the relevant seam or dimension. Report in the confirmed units. The prepared chest example uses finished width measured flat in millimeters. Check consistent grain definitions, notch correspondence, and proper offset orientation wherever a pattern includes allowances.
- Test candidate errors at the tolerance boundary and validate against a patternmaker-reviewed reference. Geometric acceptance cannot establish fit, drape, wash behavior, stretch recovery or cutting-machine compatibility. These need physical or end-tool validation.

## Gated marker optimization

Marker optimization is optional and runs only if the earlier physical and verification gates pass (Rev4, Dec 17–18 at the earliest). A downstream module could receive approved, immutable piece geometry, piece counts, usable width, grain and rotation allowances, piece spacing and directional fabric rules. A simple strip-packing baseline could be compared with a bounded constraint-aware search. A separate checker would confirm containment, separation, grain and required quantities. Hold the geometry, piece demand, roll width and time budget constant for comparisons. If the gate is not met, marker work stays a proposal. No fabric savings have been measured.

## Open engineering risks

Sketch ambiguity, domain shift, sparse category coverage, template defects, fabric stretch and shrinkage, buyer-specific tolerances, DXF dialect differences, and access to independent factory reference patterns all limit early generalization. Measure reliability by construction family and document the failure modes before widening scope.
