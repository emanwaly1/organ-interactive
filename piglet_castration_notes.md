# Surgical Castration of Piglets Without Pain Relief — Notes, Brain Atlas, Claim-to-Source Table, and Licences

**Deliverables in `D:\1\BLENDER\animal\wfi_piglet_castration\`:**
1. [piglet_castration_wfi.html](file:///D:/1/BLENDER/animal/wfi_piglet_castration/piglet_castration_wfi.html) — single self-contained interactive 3D web piece (base64-embedded GLB, pinned Three.js `0.160.0` CDN only, zero audio, zero blood, zero close-up cutting; **5.11 MB**).
2. [pig_castration_schematic_v3.blend](file:///D:/1/BLENDER/animal/wfi_piglet_castration/pig_castration_schematic_v3.blend) & [pig_castration_schematic_v3.glb](file:///D:/1/BLENDER/animal/wfi_piglet_castration/pig_castration_schematic_v3.glb) (**3.78 MB**) — user's refined `pig_animated.glb` (intact textured skin, snout, eyes, mouth, sculpted muscles, full skeleton including hooves) + real CC0 1.0 4-week-old piglet magnetic resonance imaging brain atlas (v1.2) + schematic reproductive, vascular, and generic nerve anatomy. Earlier `v1` and `v2` versions preserved; original files untouched.
3. Verification renders in `renders/`: `view_solid_v2.png`, `view_caudal_v2.png`, `view_lateral_v2.png`, `brain_lateral.png`, `brain_peeled.png`, `brain_sagittal.png`.
4. [piglet_castration_notes.md](file:///D:/1/BLENDER/animal/wfi_piglet_castration/piglet_castration_notes.md) — this document.

---

## 1. What Is Well Supported (`VERIFIED`)

- **Welfare Footprint Institute definitions & foundational paper:** Exact definitions of *Annoying*, *Hurtful*, *Disabling*, and *Excruciating* come from `https://welfarefootprint.org/pain-intensities/`. Method paper: Alonso & Schuck-Paim (2021), *BMC Research Notes* 14(1):229 (doi:10.1186/s13104-021-05636-2). Foundational methods PDF (`https://welfarefootprint.org/pdfs/wff-foundational-methods-paper.pdf`), page 1 exact title: *"The Welfare Footprint Framework: Quantifying Animal Experience to Guide Ethical and Policy Decisions"*; authors: **Wladimir Jimenez Alonso, D.Phil. & Cynthia Schuck-Paim, D.Phil.** (Center for Welfare Metrics & Welfare Footprint Institute; **no publication date printed on page 1**, references run through 2025). The three castration segments and totals are **PUBLISHED BY THE INSTITUTE (VERIFIED)**; the authors explicitly state the estimate is **PROVISIONAL** (page 19).
- **Procedure, duration, vocalisation & traction:** Schmid, Genter, Heinemann & Steinhoff-Wagner (2021), *Porcine Health Management* 7:17 (doi:10.1186/s40813-021-00200-7, `PMC7883445`): piglets 2–7 days old (mean 4.18 ± 1.84 days); two ~1 cm vertical scrotal incisions parallel to scrotal raphe; per-piglet duration from first incision to second severing (both testes) averaged **23.64 ± 10.06 s** (tearing) vs **28.43 ± 10.03 s** (cutting); vocalisation averaged **25.33 ± 10.70 s** vs **28.91 ± 10.07 s**; pulling/severing evoked stronger vocalisations and movements than incision/extraction (`P < 0.01`); dead-piglet tearing force averaged **8.63 N**, transferring tension through the tunica vaginalis into the inguinal canal.
- **European Food Safety Authority opinions:**
  - **2004** (*EFSA Journal* 91:1–18; Scientific Report 1–100): castration is painful regardless of surgical procedure (p. 6/18); behavioural alterations persist beyond 24 h (Hay et al., 2003) and pain up to 5 days (Wemelsfelder & van Putten, 1985; p. 24/100).
  - **2022 Plain language summary** (*EFSA Journal* 20(8):e07421, doi:10.2903/j.efsa.2022.7421): *"Surgical castration without anaesthesia is painful at any age and has short and medium-term negative welfare consequences"* and should not be performed without anaesthesia and analgesia.
- **Verified bibliographic details for Garcia (2023) & Coutant (2022):**
  - Garcia, A., Sutherland, M., Vasquez, G., Quintana, A., Thompson, G., Willis, J., Chandler, S., Niure, K., & McGlone, J. (2023). *An investigation of the use of ethyl chloride and meloxicam to decrease the pain associated with a single or double incision method of castration in piglets.* *Frontiers in Pain Research*, 4:1113039, doi:10.3389/fpain.2023.1113039 (`PMC10416629`, Study 2, 3-day-old piglets: cortisol 15 min `74.48 ± 9.50` vs `33.99 ± 9.89 ng/ml`, 30 min `102.01 ± 9.5` vs `47.81 ± 9.5 ng/ml`, 180 min `42.69 ± 9.50` vs `11.18 ± 9.90 ng/ml`, no significant difference at 24 h).
  - Coutant, M., Malmkvist, J., Kaiser, M., Foldager, L., & Herskin, M. S. (2022). *Piglets’ acute responses to procaine-based local anesthetic injection and surgical castration: Effects of two volumes of anesthetic.* *Frontiers in Pain Research*, 3:943138, doi:10.3389/fpain.2022.943138.
- **Prunier, Mounier & Hay (2005) — Verbatim PubMed Abstract (`PMID 15583062`, *Journal of Animal Science* 83(1):216–222, doi:10.2527/2005.831216x):**
  > *"In Exp.1, 18 male pigs from seven litters (two or three pigs per litter) were catheterized surgically into one jugular vein, under general anesthesia, at 5 or 6 d of age. Two days later, they were submitted either to bilateral castration, control handling, or no handling (n = 6 per group). Blood samples were collected before (- 15 and -2 min) and after (5, 15, 30, 60, 90, 180 min) the experimental treatment. ... Castration induced significant (P < 0.05) increases in adrenocorticotropin hormone (from 5 to 60 min), cortisol (from 15 to 90 min), and lactate (from 5 to 30 min). These variations are indicative of stress and tissue damage following castration."* *(Note: exact abbreviation expanded in prose elsewhere.)*
- **Reiser et al. (2022) — Electrode positions & nociception scope** (*Animals* 12(18):2309, doi:10.3390/ani12182309):
  - Five 27-gauge subcutaneous stainless steel needle electrodes: *"recording electrodes were placed supraorbitally in the area of the frontal bone on both sides of the head, two reference electrodes were placed side by side in the midline of the head at the highest point of the skull, and the ground electrode was placed in the neck."*
  - Shows **FOS protein expression in the dorsal horn of the spinal cord** and **biphasic electroencephalography reaction in the cerebral cortex** (exact cortical location unresolved) under light isoflurane anaesthesia designed *to exclude the affective component* — proves signal arrival, **not** conscious suffering.
- **Epididymis & ductus deferens orientation (ADULT boar only):** Evans, L. E. (2009), *Visual Guide to Porcine Reproduction: Testis and Epididymis*, University of Florida (`https://visgar.vetmed.ufl.edu/en_porrep/testis-epididymis/testis-epididymis.html`): *"In the boar the tail of the epididymis is located caudal-dorsal in the scrotum with the body running along the lateral side of the testes and the vas deferens on the medial side."* *(University of Minnesota large-animal chapter is NOT cited for scrotum position.)*
- **Porcine testicular autonomic innervation (abstract):** Wrobel & Brandl (1998), *Annals of Anatomy* 180(2):145–156 (`PMID 9587638`): postganglionic sympathetic (dopamine beta-hydroxylase positive) innervation via funicular, caudal, and mesorchial routes.

---

## 2. Real Piglet Magnetic Resonance Imaging Brain Atlas (`pig-brain-atlas-v1.2`)

- **Atlas & Citation:** Conrad, M. S., Sutton, B. P., Dilger, R. N., & Johnson, R. W. (2014). *An in vivo three-dimensional magnetic resonance imaging-based averaged brain collection of the neonatal piglet (Sus scrofa).* *PLOS ONE* 9(9):e107650, doi:10.1371/journal.pone.0107650. Repository: `https://github.com/Nutrition-Health-Neuroscience-DilgerLab/pig-brain-atlas-v1.2` (updated 12 December 2016; `160 × 200 × 160` voxels, `0.5 mm` isotropic).
- **Age Caveat:** This is a **4-week-old piglet** brain atlas, **not** a 1–7-day-old neonatal piglet.
- **Licence Verification:** `CC0 1.0 Universal Public Domain` (verified directly in `LICENSE` and `ReadMe.txt`: *"These files are freely distributed and fall under the CC0 License... You may use them for any purpose without restriction."*).
  - **Why Illinois v2.0 & v2.1 were excluded:** Both `pig-brain-atlas-v2.0` (26 regions) and `pig-brain-atlas-v2.1` (29 regions) are licensed under **`CC BY-NC-ND 4.0`** (NonCommercial-NoDerivatives), which prohibits creating/distributing derivative 3D surface meshes.
  - **Saikali et al. (2010):** Not downloaded/embedded (6-month adult size and unclear redistribution terms).
- **All 19 Labeled Regions in v1.2:** Caudate, Cerebellum, Left cortex, Right cortex, Lateral ventricle, Third ventricle, Cerebral aqueduct, Fourth ventricle, Left hippocampus, Right hippocampus, Medulla, Midbrain, Pons, Putamen and globus pallidus, Hypothalamus, Thalamus, Olfactory bulb, Corpus callosum, Internal capsule.
- **Pain Regions — Found vs Missing in v1.2:**

| Target Region | Present in v1.2? | How Built in `pig_castration_schematic_v3.glb` | Evidence Tier |
|---|---|---|---|
| **Cerebral cortex (left & right)** | **FOUND** (`Lt_Cortex`, `Rt_Cortex`) | Exact atlas mask + averaged volume contours | **Tier A** (whole cortex unresolved; Reiser 2022) |
| **Cerebellum** | **FOUND** (`Cerebellum`) | Exact atlas mask | Anatomical context (Casey 1999) |
| **Brainstem** | **FOUND** (`Midbrain`, `Pons`, `Medulla`) | Exact union of 3 atlas masks; bridged to spinal cord | Relay context |
| **Thalamus** | **FOUND** (`Thalamus`) | Exact atlas mask | **Tier C** (inferred from other mammals) |
| **Primary somatosensory cortex** | **MISSING** | Smooth landmark-anchored dorsolateral strip (**ASSUMPTION**) | **Tier B** (different pig test: Meijs 2024; Hilgart 2023) |
| **Insular cortex** | **MISSING** | Smooth patch lateral to real `Putamen_GP` / `Internal_Capsule` (**ASSUMPTION**) | **Tier C** (inferred) |
| **Anterior cingulate cortex** | **MISSING** | Smooth medial band dorsal-rostral to real `Corpus_Callosum` (**ASSUMPTION**) | **Tier C** (inferred; Vogt 2005) |
| **Periaqueductal grey** | **MISSING** | Smooth sleeve around real `Cerebral_Aqueduct` inside `Midbrain` (**ASSUMPTION**) | **Tier C** (inferred) |
| **Amygdala** | **MISSING** | Smooth bilateral ovoids rostral-ventral to real `Hippocampus` tips (**ASSUMPTION**) | **Tier C** (unclear for acute pain; mainly chronic models) |

- **Excluded Brain Study:** **Malbert et al. (2019, `PMC6417219`)** is **NOT** used as pain evidence (vagus-nerve stimulation in obese adult minipigs under isoflurane).

---

## 3. What Is Estimated (`PROVISIONAL / ASSUMPTION`) & What I Would Verify With More Time

- **Provisional published Welfare Footprint estimates** (Alonso & Schuck-Paim, undated PDF, Figure 4 p. 13, pp. 17–20): Segment I (`30 s – 2 min`: Excruciating 50%, Disabling 50%), Segment II (`2–6 h` in Fig. 4 / `"typically 2–5 hours"` p. 18: Disabling 60%, Hurtful 20%, Excruciating 20% not ruled out), Segment III (`2–7 d` = `32–112 waking h`: Hurtful 60%, Annoying 30%, Disabling 10%). Cumulative probability-weighted expected hours: Excruciating `0.4–1.22 h`, Disabling `4.4–14.8 h`, Hurtful `19.6–68.4 h` *(footnote: Fig. 4B arithmetic gives `68.4 h`; text p. 17 prints `67.2 h`)*, Annoying `9.6–33.6 h`.
- **With more time I would verify:** (1) primary veterinary textbook pages for **1–7-day-old piglet** scrotal position and pig-specific nerve names (pudendal branches, genital branch of genitofemoral nerve, testicular plexus); (2) full texts of paywalled Hay et al. (2003), Llamas Moya et al. (2008), and Prunier et al. (2005, 2006); (3) final peer-reviewed publication date/DOI of the Welfare Footprint foundational methods paper and resolution of `67.2` vs `68.4 h`; (4) true 1–7-day-old piglet body mesh and brain magnetic resonance imaging atlas; (5) late wound healing and pain beyond day 5.

---

## Updated Claim-to-Source Verification Table

| # | On-Screen Claim | Source (Author, Year, Page / Figure / Table) | Status |
|---|---|---|---|
| 1 | Definitions of Annoying, Hurtful, Disabling, Excruciating pain | Welfare Footprint Institute, *Pain intensities* | **VERIFIED** |
| 2 | Pain-Track time-series & Cumulative Pain framework | Alonso & Schuck-Paim (2021), *BMC Research Notes* 14(1):229 | **VERIFIED** |
| 3 | Segment I (30 s – 2 min): Excruciating 50% / Disabling 50%; others rejected | Alonso & Schuck-Paim (undated PDF, refs through 2025), Fig. 4A p. 13, pp. 17–19 | **PUBLISHED BY THE INSTITUTE (VERIFIED); estimate PROVISIONAL** |
| 4 | Segment II (2–6 h Fig. 4; "typically 2–5 h" p. 18): Disabling 60% / Hurtful 20% / Excruciating 20% (not ruled out) | Alonso & Schuck-Paim (undated PDF), Fig. 4A p. 13, p. 18, Table 1 pp. 19–20 | **PUBLISHED BY THE INSTITUTE (VERIFIED); estimate PROVISIONAL** |
| 5 | Segment III (2–7 d = 32–112 waking h): Hurtful 60% / Annoying 30% / Disabling 10% | Alonso & Schuck-Paim (undated PDF), Fig. 4A p. 13, p. 18, Table 1 p. 20 | **PUBLISHED BY THE INSTITUTE (VERIFIED); estimate PROVISIONAL** |
| 6 | Expected totals: Excruciating 0.4–1.22 h, Disabling 4.4–14.8 h, Hurtful 19.6–68.4 h (text p. 17 prints 67.2 h), Annoying 9.6–33.6 h | Alonso & Schuck-Paim (undated PDF), Fig. 4B p. 13 vs text p. 17 | **PUBLISHED BY THE INSTITUTE (VERIFIED); estimate PROVISIONAL; inconsistency footnoted** |
| 7 | Two ~1 cm vertical incisions; both testes per piglet 23.64 ± 10.06 s (tearing) / 28.43 ± 10.03 s (cutting); vocalisation 25.33 ± 10.70 s / 28.91 ± 10.07 s; age 2–7 d (mean 4.18 d); 8.63 N force | Schmid et al. (2021), *Porcine Health Management* 7:17 (`PMC7883445`) | **VERIFIED** |
| 8 | Castration painful regardless of procedure; behavioural changes >24 h (Hay 2003) and up to 5 d (Wemelsfelder & van Putten 1985) | European Food Safety Authority (2004), *EFSA Journal* 91, pp. 6/18 & 24/100 | **VERIFIED** |
| 9 | Surgical castration without anaesthesia is painful at any age and should not be performed without anaesthesia and analgesia | European Food Safety Authority (2022), **Plain language summary**, *EFSA Journal* 20(8):e07421 (doi:10.2903/j.efsa.2022.7421) | **VERIFIED (plain language summary)** |
| 10 | Acute vocalisations, foreleg resistance movements, and saliva cortisol | Coutant et al. (2022), *Frontiers in Pain Research* 3:943138; von Borell et al. (2009), *Animal* 3(11):1488–1496 | **VERIFIED** |
| 11 | Cortisol in 3-day-old piglets: 15 min 74.48 vs 33.99, 30 min 102.01 vs 47.81, 180 min 42.69 vs 11.18 ng/ml; baseline at 24 h | Garcia et al. (2023), *Frontiers in Pain Research* 4:1113039 (`PMC10416629`, Study 2) | **VERIFIED (single study)** |
| 12 | Adrenocorticotropic hormone 5–60 min, cortisol 15–90 min, lactate 5–30 min in 7–8-day-old piglets | Prunier, Mounier & Hay (2005), *Journal of Animal Science* 83(1):216–222 (`PMID 15583062`) | **VERIFIED (verbatim abstract pasted above)** |
| 13 | FOS expression in spinal dorsal horn & biphasic cortical electroencephalography under anaesthesia (frontal supraorbital + vertex electrodes; excludes affective component) | Reiser et al. (2022), *Animals* 12(18):2309 | **VERIFIED — Tier A (signal arrival only)** |
| 14 | Primary somatosensory cortex changes after peripheral nerve injury in pigs (not castration) | Meijs et al. (2024, `PMC11442301`); Hilgart et al. (2023, `PMC10530261`); human locating role: Casey (1999) | **VERIFIED (different pig test) — Tier B; atlas position ASSUMPTION** |
| 15 | Thalamus, insular cortex, anterior cingulate cortex, periaqueductal grey activation in acute pain imaging | Casey (1999); Vogt (2005); Da Silva & Seminowicz (2019, `PMC6728006` — zero pig studies) | **UNVERIFIED in piglets — Tier C (inferred)** |
| 16 | Amygdala activation mainly in chronic pain models | Da Silva & Seminowicz (2019, `PMC6728006`) | **UNVERIFIED in piglets — Tier C (unclear for acute pain, inferred)** |
| 17 | Conscious unpleasantness & circuit maturity at 1–7 days old | No direct measurement available | **UNVERIFIED — Tier D (Unknown)** |
| 18 | Real 4-week-old piglet cortex, cerebellum, brainstem, thalamus meshes | Conrad et al. (2014), `pig-brain-atlas-v1.2`, **CC0 1.0 Public Domain** | **VERIFIED (4-week age caveat)** |
| 19 | Scrotum position (perineal, ventral to anus) | Whitman College covers **fetal pig** only | **ASSUMPTION (weak evidence for 1–7-day piglet)** |
| 20 | Epididymis tail caudal-dorsal, body lateral, ductus deferens medial | Evans, L. E. (2009), University of Florida Visual Guide to Porcine Reproduction | **VERIFIED (adult boar only)** |
| 21 | Porcine testicular sympathetic innervation (dopamine beta-hydroxylase positive) | Wrobel & Brandl (1998), *Annals of Anatomy* 180(2):145–156 (`PMID 9587638`) | **VERIFIED (abstract only)** |
| 22 | Specific nerve names (pudendal, genitofemoral, testicular plexus) in pigs | Skade et al. (2021) cites general texts in Discussion only | **UNVERIFIED for pigs (generic labels used)** |
| 23 | Malbert et al. (2019, `PMC6417219`) & 2009 mortality meta-analysis | Vagus stimulation (not pain); 2010 conference abstract (not meta-analysis) | **OMITTED** |

---

## Asset, Library & Licence Record

| Asset / Dependency | Author / Source | Licence | Notes |
|---|---|---|---|
| Refined base pig mesh (`pig_animated.glb`) | User-uploaded local file (`media_1797800356992_80382abc.glb`) | User's own asset | Skin, hooves, snout, eyelids, mouth, sculpted muscles & skeleton preserved. Textures resized for web budget (`1024/512/256`). |
| Piglet brain MRI atlas v1.2 | Conrad et al. (2014), University of Illinois (`pig-brain-atlas-v1.2`) | **CC0 1.0 Universal Public Domain** | 4-week-old piglet. Full `LICENSE` and `ReadMe.txt` saved in `atlas_v1_2/`. |
| Schematic reproductive/vessel/nerve meshes | Created in Blender (`build_castration_anatomy.py`) | User's own asset | Pure procedural geometry. |
| Three.js `0.160.0` (CDN) | Three.js contributors | MIT Licence | Only external runtime fetch. |

---

## 7. Integration into `pig.html` (Featured Tab & Dual-File Reuse)

- **Repository:** `D:\1\Zbrush\organ-interactive` (`origin https://github.com/emanwaly1/organ-interactive.git`)
- **Backup created before editing:** `D:\1\Zbrush\organ-interactive\pig.backup.html` (identical copy of original `pig.html`, SHA256 `D0C4EDAA548D60C5CFC29D78AF39072F2353C0727191C0FA05F6B7DD57A6F5A8`).
- **Framing & disclaimer:** Independent educational piece, not produced, reviewed, or endorsed by the Welfare Footprint Institute. This disclaimer is displayed visibly both inside the viewer header badges and at the top of the Sources and confidence modal.
- **Neutral filenames & architecture:**
  - `piglet_castration_welfare_viewer.html` (80.3 KB) — standalone viewer loaded via lazy `<iframe>` inside the Featured tab (**`Piglet castration: pain over time`**). When the user leaves the tab, the iframe source is reset to `about:blank` to release the WebGL context and memory, and the main `pig.html` animation loop pauses rendering while the Featured tab is open.
  - Reuses the repository's existing **`models/pig_animated.glb`** (13.57 MB, full-resolution 68,580-triangle clean quad `Pig_Body`, lossless normal map, refined hooves, 5 `Pig_Muscles_*` groups, and skeleton) — **zero** duplicate full-pig base mesh added.
  - **`models/piglet_castration_overlay.glb`** (2.03 MB) — contains only the 29 custom overlay meshes (10 `Brain_*` atlas/landmark-anchored meshes, extended `Nervous_SpinalCord`, 9 `Repro_*` meshes, 4 `Vessel_*` meshes, 2 `Nerve_*` generic meshes, `Muscle_InguinalWall`, and 2 `Muscle_Cremaster_*` meshes).
  - Unrelated meshes in `models/pig_animated.glb` (`Organ_*`, `Pig_Body_Fuzz`, `*_Affected`, `Pig_Claw_Hind_Left`, `Skeleton_Hindfoot_Tarsus_Left`) are hidden inside the castration viewer without modifying the original GLB.
- **Featured tab placement & styling (`pig.html`):**
  - Placed **first** in `#tabs` so it is immediately visible on both desktop and mobile without scrolling; all 10 existing tabs (`Life`, `Anatomy`, `Eating`, `Walking`, `Crowding`, `Pens`, `Breathing`, `Pathology`, `Welfare`, `Play`) stay in their exact original order.
  - Distinct deep burgundy accent (`#9e2a4b`), `Featured` pill badge, subtle one-time soft glow (`featGlow`, 2 iterations, disabled when `prefers-reduced-motion: reduce` is enabled), and content note bar (`"This tab covers a painful farm procedure. It uses diagrams only, with no blood and no graphic images."`).
  - Dynamic viewport height `calc(100dvh - var(--itop, 64px))` with zero double scrollbars.
  - Added cross-links labelled **`See how pain is measured over time`** inside the `Welfare` tab (top bar, result modal footer, and written details panel).
- **Sagittal-clip visual fixes (`piglet_castration_welfare_viewer.html`):**
  - **Skin and texture:** Switched from the decimated v3 base mesh to the untouched full-resolution `models/pig_animated.glb` (68,580 triangles + lossless PNG normal map). Enforced `THREE.FrontSide` on exterior skin primitives (eliminating double-sided translucent blotches and inverted-normal interior shading) and added a smooth matte `THREE.BackSide` inner shell liner (`#dccfc8`, roughness `0.92`, no spots, no normal map, excluded from picking) visible only in Solid sagittal-clip mode.
  - **Mouth hidden in sagittal clip:** Automatically hides `Pig_Mouth_Lower`, `Pig_Mouth_Upper`, and any `Pig_Body` sub-mesh whose material name contains `MouthInterior` whenever Sagittal clip is active, restoring them when Sagittal clip is turned off.
- **Exact repository files added/changed:**
  - Added: `pig.backup.html` (untouched backup copy of original `pig.html`)
  - Modified: `pig.html`
  - Added: `piglet_castration_welfare_viewer.html`
  - Added: `models/piglet_castration_overlay.glb`
  - Added: `piglet_castration_notes.md`
  - No other repository files were touched.
