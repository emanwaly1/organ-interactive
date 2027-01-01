# Surgical Castration of Piglets Without Pain Relief — Notes, Brain Atlas, Claim-to-Source Table, and Licences

**Repository deliverables (relative paths):**
1. `piglet_castration_welfare_viewer.html` — standalone interactive 3D viewer (loads `models/pig_animated.glb`, `models/piglet_castration_overlay.glb`, and `pain_audio.js` by relative path; pinned Three.js `0.160.0` CDN only; zero audio files, zero blood, zero close-up cutting).
2. `models/piglet_castration_overlay.glb` (**2.03 MB**) — 29 custom overlay meshes (10 brain atlas/landmark-anchored meshes, extended spinal cord, schematic reproductive, vascular, muscular, and generic nerve anatomy). Reuses the repository's `models/pig_animated.glb` (**13.61 MB / 14,269,728 bytes**; backup saved at `models/pig_animated.backup.glb`, 12.95 MB; `+0.66 MB` for 6 new schematic behaviour actions pushed to NLA tracks on `Pig_Armature`: `Behaviour_Stiffness`, `Behaviour_HuddledUp`, `Behaviour_Prostrated`, `Behaviour_TailWag`, `Behaviour_RumpScratch`, `Behaviour_Spasm`, with `Idle`, `Walking`, and `Lying` untouched). Procedural trembling is applied in code after `mixer.update()` to `Spine_Thoracic_1`, `Spine_Thoracic_2`, and `Neck_1` (**ASSUMPTION** — sources only define trembling as *"shivering as with cold"*, with no numerical amplitude; skipped when `prefers-reduced-motion: reduce` is active).
3. `pain_audio.js` — opt-in Web Audio API synthesized clinical pain-intensity cue module (zero audio files; OFF by default; shared across `piglet_castration_welfare_viewer.html`, `Life`, and `Pathology` tabs in `pig.html`).
4. `pig.html` — integrates the viewer inside the Featured tab (**`Castration: pain`**, full label *"Piglet castration: pain over time"*) via a lazy-loaded `<iframe>` that unloads on tab leave. Direct link: `pig.html#castration`.
5. `README.md` — concise repository overview, local run guide, credits, licences, and independent educational disclaimer.

> **Disclaimer:** Independent educational piece. Not produced, reviewed, or endorsed by the Welfare Footprint Institute.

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
  > *"In Exp.1, 18 male pigs from seven litters (two or three pigs per litter) were catheterized surgically into one jugular vein, under general anesthesia, at 5 or 6 d of age. Two days later, they were submitted either to bilateral castration, control handling, or no handling (n = 6 per group). Blood samples were collected before (- 15 and -2 min) and after (5, 15, 30, 60, 90, 180 min) the experimental treatment. ... Castration induced significant (P < 0.05) increases in adrenocorticotropin hormone (from 5 to 60 min), cortisol (from 15 to 90 min), and lactate (from 5 to 30 min). These variations are indicative of stress and tissue damage following castration."*
- **Reiser et al. (2022) — Electrode positions & nociception scope** (*Animals* 12(18):2309, doi:10.3390/ani12182309):
  - Five 27-gauge subcutaneous stainless steel needle electrodes: *"recording electrodes were placed supraorbitally in the area of the frontal bone on both sides of the head, two reference electrodes were placed side by side in the midline of the head at the highest point of the skull, and the ground electrode was placed in the neck."*
  - Shows **FOS protein expression in the dorsal horn of the spinal cord** and **biphasic electroencephalography reaction in the cerebral cortex** (exact cortical location unresolved) under light isoflurane anaesthesia designed *to exclude the affective component* — proves signal arrival, **not** conscious suffering.
- **Epididymis & ductus deferens orientation (ADULT boar only):** Evans, L. E. (2009), *Visual Guide to Porcine Reproduction: Testis and Epididymis*, University of Florida (`https://visgar.vetmed.ufl.edu/en_porrep/testis-epididymis/testis-epididymis.html`): *"In the boar the tail of the epididymis is located caudal-dorsal in the scrotum with the body running along the lateral side of the testes and the vas deferens on the medial side."*
- **Porcine testicular autonomic innervation (abstract):** Wrobel & Brandl (1998), *Annals of Anatomy* 180(2):145–156 (`PMID 9587638`): postganglionic sympathetic (dopamine beta-hydroxylase positive) innervation via funicular, caudal, and mesorchial routes.

---

> **Update, 1 January 2027: the brain was replaced.** The model now uses the PNI50 average magnetic resonance image of 50 adolescent male Large White pigs of 25–50 kg (Benn et al., 2020, bioRxiv 2020.10.13.337436, MIT licence), with region labels adapted from Saikali et al. (2010), doi:10.1016/j.jneumeth.2010.07.041. Every brain region now follows an atlas label, so none of them is a landmark-anchored approximation any more. Each position still rests on one atlas. The pain evidence tiers did not change. Where the older text and tables below (section 2, rows on the v1.2 atlas) say something else about the brain's source, age or position, this note replaces them.

## 2. Real Piglet Magnetic Resonance Imaging Brain Atlas (`pig-brain-atlas-v1.2`)

- **Atlas & Citation:** Conrad, M. S., Sutton, B. P., Dilger, R. N., & Johnson, R. W. (2014). *An in vivo three-dimensional magnetic resonance imaging-based averaged brain collection of the neonatal piglet (Sus scrofa).* *PLOS ONE* 9(9):e107650, doi:10.1371/journal.pone.0107650. Repository: `https://github.com/Nutrition-Health-Neuroscience-DilgerLab/pig-brain-atlas-v1.2` (updated 12 December 2016; `160 × 200 × 160` voxels, `0.5 mm` isotropic).
- **Age Caveat:** This is a **4-week-old piglet** brain atlas, **not** a 1–7-day-old neonatal piglet.
- **Licence Verification:** `CC0 1.0 Universal Public Domain` (*"These files are freely distributed and fall under the CC0 License... You may use them for any purpose without restriction."*).
  - **Why Illinois v2.0 & v2.1 were excluded:** Both `pig-brain-atlas-v2.0` (26 regions) and `pig-brain-atlas-v2.1` (29 regions) are licensed under **`CC BY-NC-ND 4.0`** (NonCommercial-NoDerivatives), which prohibits creating/distributing derivative 3D surface meshes.
  - **Saikali et al. (2010):** Not downloaded or embedded (6-month adult size and unclear redistribution terms).
- **All 19 Labeled Regions in v1.2:** Caudate, Cerebellum, Left cortex, Right cortex, Lateral ventricle, Third ventricle, Cerebral aqueduct, Fourth ventricle, Left hippocampus, Right hippocampus, Medulla, Midbrain, Pons, Putamen and globus pallidus, Hypothalamus, Thalamus, Olfactory bulb, Corpus callosum, Internal capsule.
- **Pain Regions — Found vs Missing in v1.2:**

| Target Region | Present in v1.2? | How Built in `models/piglet_castration_overlay.glb` | Evidence Tier |
|---|---|---|---|
| **Cerebral cortex (left & right)** | **FOUND** (`Lt_Cortex`, `Rt_Cortex`) | Exact atlas mask + averaged volume contours | **Tier A** (whole cortex unresolved; Reiser 2022) |
| **Cerebellum** | **FOUND** (`Cerebellum`) | Exact atlas mask | Anatomical context (Casey 1999) |
| **Brainstem** | **FOUND** (`Midbrain`, `Pons`, `Medulla`) | Exact union of 3 atlas masks; bridged to spinal cord | Relay context |
| **Thalamus** | **FOUND** (`Thalamus`) | Exact atlas mask | **Tier C** (inferred from other mammals) |
| **Primary somatosensory cortex** | **MISSING** | Smooth landmark-anchored dorsolateral strip (**ASSUMPTION**) | **Tier B** (different pig test: Meijs 2024; Hilgart 2023) |
| **Insular cortex** | **MISSING** | Smooth patch lateral to real `Putamen_GP` / `Internal_Capsule` (**ASSUMPTION**) | **Tier C** (inferred) |
| **Anterior cingulate cortex** | **MISSING** | Smooth medial band dorsal-rostral to real `Corpus_Callosum` (**ASSUMPTION**) | **Tier C** (inferred; Vogt 2005) |
| **Periaqueductal grey** | **MISSING** | Smooth sleeve around real `Cerebral_Aqueduct` inside `Midbrain` (**ASSUMPTION**) | **Tier C** (inferred) |
| **Amygdala** | **MISSING** | Smooth bilateral ovoids rostral-ventral to real `Hippocampus` tips (**ASSUMPTION**) | **Tier C?** (unclear for acute pain; mainly chronic models) |

- **Excluded Brain Study:** **Malbert et al. (2019, `PMC6417219`)** is **NOT** used as pain evidence (vagus-nerve stimulation in obese adult minipigs under isoflurane).

---

## 3. What Is Estimated (`PROVISIONAL / ASSUMPTION`) & What Would Be Verified Next

- **Provisional published Welfare Footprint estimates** (Alonso & Schuck-Paim, undated PDF, Figure 4 p. 13, pp. 17–20):
  - Segment I (`30 s – 2 min`): Excruciating `50%`, Disabling `50%` (No Pain, Annoying, Hurtful rejected).
  - Segment II (`2–6 h` in Fig. 4 / `"typically 2–5 hours"` p. 18): Disabling `60%`, Hurtful `20%`, Excruciating `20%` (cannot be ruled out).
  - Segment III (`2–7 d` = `32–112 waking h`, ~8 h sleep/day subtracted): Hurtful `60%`, Annoying `30%`, Disabling `10%` (No Pain and Excruciating rejected).
  - Cumulative probability-weighted expected hours: Excruciating `0.4–1.22 h`, Disabling `4.4–14.8 h`, Hurtful `19.6–68.4 h` *(footnote: Fig. 4B arithmetic gives `68.4 h`; text p. 17 prints `67.2 h`)*, Annoying `9.6–33.6 h`.
- **With more time:** (1) primary veterinary textbook pages for **1–7-day-old piglet** scrotal position and pig-specific nerve names; (2) full texts of paywalled Hay et al. (2003), Llamas Moya et al. (2008), and Prunier et al. (2005, 2006); (3) final peer-reviewed publication date of the Welfare Footprint foundational methods paper and resolution of `67.2` vs `68.4 h`; (4) true 1–7-day-old piglet body mesh and brain magnetic resonance imaging atlas; (5) late wound healing and pain beyond day 5.

---

## 4. Claim-to-Source Verification Table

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
| 16 | Amygdala activation mainly in chronic pain models | Da Silva & Seminowicz (2019, `PMC6728006`) | **UNVERIFIED in piglets — Tier C? (unclear for acute pain, inferred)** |
| 17 | Conscious unpleasantness & circuit maturity at 1–7 days old | No direct measurement available | **UNVERIFIED — Tier D (Unknown)** |
| 18 | Real 4-week-old piglet cortex, cerebellum, brainstem, thalamus meshes | Conrad et al. (2014), `pig-brain-atlas-v1.2`, **CC0 1.0 Public Domain** | **VERIFIED (4-week age caveat)** |
| 19 | Scrotum position (perineal, ventral to anus) | Whitman College covers **fetal pig** only | **ASSUMPTION (weak evidence for 1–7-day piglet)** |
| 20 | Epididymis tail caudal-dorsal, body lateral, ductus deferens medial | Evans, L. E. (2009), University of Florida Visual Guide to Porcine Reproduction | **VERIFIED (adult boar only)** |
| 21 | Porcine testicular sympathetic innervation (dopamine beta-hydroxylase positive) | Wrobel & Brandl (1998), *Annals of Anatomy* 180(2):145–156 (`PMID 9587638`) | **VERIFIED (abstract only)** |
| 22 | Specific nerve names (pudendal, genitofemoral, testicular plexus) in pigs | Skade et al. (2021) cites general texts in Discussion only | **UNVERIFIED for pigs (generic labels used)** |
| 23 | Malbert et al. (2019, `PMC6417219`) & 2009 mortality meta-analysis | Vagus stimulation (not pain); 2010 conference abstract (not meta-analysis) | **OMITTED** |

---

## 5. Credits, Assets, and Licences

| Asset / Dependency | Author / Source | Licence | Redistribution / Adaptation |
|---|---|---|---|
| Base pig model (`models/pig_animated.glb`) | Model adaptation, skin, and muscles by Dr. Eman Waly; skeleton adapted from **Z-Anatomy** (Gauthier Kervyn, Marcin Zielinski, Lluis Vinent) | **CC BY-SA 4.0** (Z-Anatomy), incorporating *"Sus domestica (Domestic pig)"* (Mammal Research Institute, Polish Academy of Sciences, `https://skfb.ly/otZCu`, **CC BY 4.0**); bones of all four feet sculpted new from the photographic plates of Sisson 1914, *The Anatomy of the Domestic Animals* (public domain) | Permitted with attribution and ShareAlike. |
| Piglet brain magnetic resonance imaging atlas (`v1.2`) | Conrad, Sutton, Dilger & Johnson (2014), *PLOS ONE* 9(9):e107650 (`https://github.com/Nutrition-Health-Neuroscience-DilgerLab/pig-brain-atlas-v1.2`) | **CC0 1.0 Universal Public Domain** | Unrestricted (4-week-old piglet age caveat). |
| Schematic overlay (`models/piglet_castration_overlay.glb`) | Original procedural geometry created for this educational viewer | **CC BY-NC-SA 4.0** (shared alongside adapted skeleton) | Permitted non-commercially with attribution and ShareAlike. |
| Three.js `0.160.0` (jsDelivr CDN) | Three.js contributors | **MIT Licence** | Permitted unrestricted use; only external runtime library fetched. |
| Audio cues (`pain_audio.js`) | Synthesized in-browser via Web Audio API | Original code (zero audio files) | Off by default; stops on tab leave. |

---

## 6. Integration into `pig.html` & Sagittal-Clip Visual Fixes

- **Dual-file reuse:** `piglet_castration_welfare_viewer.html` reuses the repository's existing `models/pig_animated.glb` (68,580-triangle clean quad `Pig_Body`, lossless PNG normal map, refined hooves, muscles, skeleton) plus the compact `models/piglet_castration_overlay.glb` (2.03 MB, 29 custom meshes).
- **Featured tab & deep link:** Placed first in `#tabs` with burgundy accent (`#9e2a4b`), `Featured` pill badge, subtle one-time soft glow (disabled under `prefers-reduced-motion: reduce`), content note bar, lazy-loaded `<iframe>` (`about:blank` on leave), cross-links in `Welfare`, and direct fragment routing (`pig.html#castration`).
- **Glowing brain regions & open-canvas UI:** Default cortex opacity `28%` reveals deep glowing Evidence-Tier regions immediately on load; clicking **Brain view** ghosts the skull and shows clickable 3D-projected tier callout pins. Right Layers drawer starts collapsed on laptops (`<=1420px`) for maximum unobstructed 3D space.
- **Sagittal-clip fixes:** Enforced `THREE.FrontSide` on exterior skin and skeleton primitives; added a smooth matte `THREE.BackSide` inner shell liner (`#dccfc8`, roughness `0.92`, no spots, no normal map) shown only in Solid sagittal-clip mode; automatically hides mouth meshes (`Pig_Mouth_Lower`, `Pig_Mouth_Upper`, `MouthInterior`, `LipSkin`) whenever Sagittal clip is active.
- **Opt-in pain cues (`pain_audio.js`):** Shared Web Audio API cue module added to the Featured castration viewer, `Life` tab, and `Pathology` tab. Stops automatically when switching tabs or hiding the page. **ASSUMPTION (design choice):** cue pitches (`240, 330, 440, 660 Hz`) and pulse counts (`1, 2, 3, 5`) are a design choice sitting below `1000 Hz` so they do not imitate piglet pain calls; no study supports them. On-screen notice: *"Sound cue is a symbol for the category, not a recording or a model of piglet sounds."*

---

## 7. Behaviour, Vocalisation, Sound-Cue & Flash-Safety Sources (Groups A–E)

Every URL below was checked directly where accessible; labels reflect what was actually observed (not copied blindly).

### A. Piglet Pain Behaviours & Vocalisations
| # | Source | Used for | Verified Status & Short Quote (<15 words) |
|---|---|---|---|
| 1 | Hansson, M., Lundeheim, N., Nyman, G., & Johansson, G. (2011), *Acta Veterinaria Scandinavica* 53(1):34, Table 1 (`https://pmc.ncbi.nlm.nih.gov/articles/PMC3123560/table/T1/`) | Definitions: huddled up, spasms, rump-scratching, stiffness, prostrated, trembling *(note: tail wagging is in source 2, not Table 1)* | **VERIFIED (definitions)** — *"Lying with at least three legs tucked under the body"* |
| 2 | Viscardi, A. V., & Turner, P. V. (2018), *BMC Veterinary Research* 14(1):318, Table 2 (`https://bmcvetres.biomedcentral.com/articles/10.1186/s12917-018-1643-5/tables/2`) | Definitions: trembling, spasms, scratching, tail wagging, stiffness | **VERIFIED (definitions)** — *"Tail’s movements from side to side (or up and down)"* |
| 3 | Robles et al. (2023), *PLOS ONE* 18(4):e0284218 (Unesp-Botucatu Pig Composite Acute Pain Scale) (`https://pmc.ncbi.nlm.nih.gov/articles/PMC10101451/`) | Six behavioural items of a validated pig acute pain scale | **VERIFIED** — *"six behavioral items: posture, interaction and interest in surroundings, activity..."* |
| 4 | Hay et al. (2003), *Applied Animal Behaviour Science* 82:201–218 | Timing of behaviours after castration | **UNVERIFIED** (paywalled; seen via secondary citation); timing is **ESTIMATED** |
| 5 | Park et al. (2023), *Animal Welfare* | Measured scratching, spasms, stiffness, tail wagging, trembling | **UNVERIFIED** (full text not opened) |
| 6 | Yun et al. (2019), University of Helsinki repository | Inactive standing or sitting and tail wagging differed after castration | **UNVERIFIED** (full text not opened) |
| 7 | Lou et al. (2022), *Journal of Applied Animal Welfare Science* 25(4):410–417 | High-frequency calls 23.6 vs 18.6 per minute, castrated vs sham | **UNVERIFIED** (abstract not directly opened) |
| 8 | Weary, Braithwaite & Fraser (1998) (`https://core.ac.uk/download/480649863.pdf`) | High-frequency calls above 1000 Hz; most while severing spermatic cords | **UNVERIFIED direct PDF (HTTP 403)**; confirmed via web summary |
| 9 | Taylor & Weary (2000) (`https://core.ac.uk/download/357292003.pdf`) | Pulling and severing spermatic cords evoked the most calling | **UNVERIFIED direct PDF (HTTP 403)**; confirmed via web summary |
| 10 | Špinka et al. (2018) (`https://pmc.ncbi.nlm.nih.gov/articles/PMC6140939/`) | Screams occur with pain, restraint, and isolation | **VERIFIED** — *"situations of urgent discomfort such as pain, restraint, prolonged isolation"* |

### B. Welfare Footprint
| # | Source | Used for | Verified Status & Short Quote (<15 words) |
|---|---|---|---|
| 11 | Welfare Footprint Institute (`https://welfarefootprint.org/pain-intensities/`) | Annoying, Hurtful, Disabling, Excruciating definitions | **VERIFIED** — *"overt expression of Pain behaviors, which is less likely in prey species"* |
| 12 | Alonso & Schuck-Paim (`https://welfarefootprint.org/pdfs/wff-foundational-methods-paper.pdf`, Fig. 4, Table 1, Table 4B) | Segment durations and probabilities; estimates PROVISIONAL | **VERIFIED (published by the Institute; estimate PROVISIONAL)** |

### C. Not Yet Directly Confirmed
| # | Source | Used for | Status |
|---|---|---|---|
| 13 | University of Minnesota West Central Research and Outreach Center (`https://wcroc.cfans.umn.edu/node/966`) | Claim: piglets are prey animals and often hide pain | **UNVERIFIED** (HTTP 403 on direct script fetch; prey-species point independently **VERIFIED** in source 11) |

### D. Sound Cues (`ASSUMPTION` — Design Choice)
- Cue pitches (`240, 330, 440, 660 Hz`) and pulse counts (`1, 2, 3, 5`) are a **design choice (`ASSUMPTION`)** with no supporting study.
- All cues sit below `1000 Hz` so they do not imitate piglet pain calls.
- On-screen notice: *"Sound cue is a symbol for the category, not a recording or a model of piglet sounds."*
- Behaviour timing = **Estimated**; trembling amplitude = **ASSUMPTION**; behaviour ethogram definitions (rows 1–3) = **Well supported (`VERIFIED`)**.

### E. Flash and Motion Safety
| # | Source | Used for | Status & Short Quote (<15 words) |
|---|---|---|---|
| 14 | Web Content Accessibility Guidelines 2.3.1 (`https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html`) | No flashing anywhere: scrotal tint fades in once over 1.5 s and holds steady; static phase colour dot; static mid-hold poses under `prefers-reduced-motion: reduce` | **VERIFIED via W3C summary (HTTP 403 on direct script fetch)** — *"nothing that flashes more than three times in any one second period"* |
