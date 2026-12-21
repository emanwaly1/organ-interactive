# Pig Virtual Lab — Interactive 3D Anatomy, Welfare & Piglet Castration Viewer

> **Disclaimer:** The *"Piglet castration: pain over time"* section is an **independent educational piece**. It is **not** produced, reviewed, or endorsed by the Welfare Footprint Institute.

## Live Links
- **Main Pig Virtual Lab:** https://emanwaly1.github.io/organ-interactive/pig.html
- **Direct link to the Featured tab:** https://emanwaly1.github.io/organ-interactive/pig.html#castration
- **Standalone castration viewer:** https://emanwaly1.github.io/organ-interactive/piglet_castration_welfare_viewer.html

## What It Is
An interactive 3D veterinary educational web page built with Three.js (`0.160.0`):
- **Main tabs (`pig.html`):** Life stages, Anatomy, Eating, Walking, Crowding, Pens, Breathing, Pathology, Welfare, and Play.
- **Featured tab (`Castration: pain` / `piglet_castration_welfare_viewer.html`):** Explores surgical castration of piglets without pain relief using schematic, non-graphic 3D diagrams (no blood, no graphic wound imagery), showing:
  - Internal reproductive, vascular, muscular, and generic nerve anatomy routed to the spinal cord and a 4-week-old piglet brain atlas.
  - The three published **provisional** Welfare Footprint Institute pain segments (cutting/tearing `30 s–2 min`, acute inflammation `2–6 h`, healing/recovery `2–7 days`) with probability bars and cumulative expected hours footnoted (`Hurtful 68.4 h` in Figure 4B vs `67.2 h` printed in text p. 17).
  - Honest **Brain Evidence Tiers (A–D)** using non-pain glow colours: Tier A (signal arrival under anaesthesia in piglets), Tier B (other pig nerve-injury tests), Tier C (inferred from humans, rodents, and monkeys), Tier C? (amygdala unclear for acute pain), and Tier D (conscious unpleasantness unknown).
- **Opt-in synthesized sound cues (`pain_audio.js`):** Pure Web Audio API clinical cues (zero audio files added) available on the Featured castration viewer, `Life` tab, and `Pathology` tab. **Off by default**; stops automatically on tab leave or page hide.

## How to Run Locally
Serve the repository folder with any static HTTP server (needed for ES modules and GLB loading):

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/pig.html` or `http://localhost:8000/pig.html#castration`.

## Scientific Sources & Notes
Full citations, grouped A–E behaviour/vocalisation/Welfare Footprint/sound-cue/motion-safety sources (with direct verification status), verbatim abstract excerpts, brain atlas region table (found vs missing), and the claim-to-source verification table are documented in [`piglet_castration_notes.md`](piglet_castration_notes.md).
- **Behaviour definitions** (Hansson, Lundeheim, Nyman & Johansson 2011, *Acta Veterinaria Scandinavica* 53(1):34 Table 1; Viscardi & Turner 2018, *BMC Veterinary Research* 14(1):318 Table 2; Robles et al. 2023): **Well supported (`VERIFIED`)**.
- **Behaviour timing & Welfare Footprint segments**: **Estimated (`PROVISIONAL`)**. Entering Segment II auto-plays behaviours (`Trembling → Stiffness → Huddled up → Prostrated → Spasm`, 6 s each with smooth pill progress bar); Segment III auto-plays `Huddled up → Prostrated → Tail wagging → Rump scratching`. Clicking any pill stops auto-play; `Auto` and `Pause animation` controls provided.
- **Synthesized sound cues** (`240, 330, 440, 660 Hz`; `1, 2, 3, 5` pulses; **OFF by default**, one-shot via `pain_audio.js` with `Hear this cue` replay; Segment I plays `[2, 3]`, Segment II `2`, Segment III `1`) and **trembling amplitude**: **ASSUMPTION (design choice)** — *"Sound cue is a symbol for the category, not a recording or a model of piglet sounds."* Cues sit below `1000 Hz` and do not imitate piglet pain calls.
- **Flash & reduced-motion safety**: Zero flashing anywhere — scrotal tint fades in once over `1.5 s` and holds steady, static phase colour dot, and `Behaviour` card carries a phase-coloured left border + category badge. Under `prefers-reduced-motion: reduce`, auto-play and trembling are disabled and static mid-hold poses (`action.time = clip.duration * 0.5`) are shown immediately.
- **Schematic body-language animations (`models/pig_animated.glb`, 13.61 MB)**: Six new pose-hold actions (`Behaviour_Stiffness`, `Behaviour_HuddledUp`, `Behaviour_Prostrated`, `Behaviour_TailWag`, `Behaviour_RumpScratch`, `Behaviour_Spasm`) pushed to NLA tracks without modifying `Idle`, `Walking`, or `Lying`, plus procedural dual-sine trembling on `Spine_Thoracic_1`, `Spine_Thoracic_2`, and `Neck_1` (**ASSUMPTION**, skipped under `prefers-reduced-motion: reduce`). No animation of the surgical procedure is shown.

## Credits and Licences
| Asset / Library | Author / Source | Licence |
|---|---|---|
| Base pig model (`models/pig_animated.glb`) | Model adaptation, skin, and muscles by Dr. Eman Waly; skeleton adapted from **Z-Anatomy** (Gauthier Kervyn, Marcin Zielinski, Lluis Vinent) incorporating *"Sus domestica (Domestic pig)"* (Mammal Research Institute, Polish Academy of Sciences, `https://skfb.ly/otZCu`, CC BY 4.0) and *"Pied postérieur Cochon"* (Tavernier Amaury, `https://skfb.ly/oPHM9`, CC BY-NC-SA 4.0) | **CC BY-SA 4.0 / CC BY-NC-SA 4.0** (non-commercial ShareAlike) |
| Piglet brain magnetic resonance imaging atlas (`v1.2`) | Conrad, Sutton, Dilger & Johnson (2014), *PLOS ONE* 9(9):e107650 — [Dilger Lab GitHub](https://github.com/Nutrition-Health-Neuroscience-DilgerLab/pig-brain-atlas-v1.2). **Age caveat: 4-week-old piglet, not 1–7 days old.** | **CC0 1.0 Universal Public Domain** |
| Schematic castration overlay (`models/piglet_castration_overlay.glb`) | Original procedural geometry created for this viewer | **CC BY-NC-SA 4.0** |
| Three.js `0.160.0` (jsDelivr CDN) | Three.js contributors | **MIT Licence** |
| Synthesized cues (`pain_audio.js`) | Web Audio API (no audio files) | Original code |
