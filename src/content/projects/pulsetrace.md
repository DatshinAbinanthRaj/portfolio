---
status: published
order: 4
group: ai
title: "PulseTrace: deepfake screening from facial blood flow"
summary: "Checks whether the forehead and both cheeks share one heartbeat, and sends clips it cannot judge to a human reviewer."
label: "Own work · AI-assisted"
role: "Built the pipeline, scoring, web UI and evaluation harness"
period: "November 2026"
stack: ["Python", "OpenCV", "NumPy", "SciPy", "Streamlit"]
evidence:
  - { label: "GitHub repository", href: "https://github.com/DatshinAbinanthRaj/pulsetrace-rppg-deepfake-screening" }
evidenceIds: "EV-063"
---

## Context

Each heartbeat changes skin colour very slightly. A camera can measure it (remote photoplethysmography, rPPG). Real faces usually show one consistent pulse across regions of the face; many generated or face-swapped videos do not. The idea comes from published research (FakeCatcher, Ciftci, Demir and Yin, 2020).

## What I built

- Face tracking with forehead and cheek regions, keeping only skin pixels.
- Three pulse-extraction methods (green channel, POS, CHROM), band-passed to 42–240 BPM.
- A 0–1 score from five kinds of evidence: pulse strength, BPM agreement, correlation, coherence and stability.
- Four outcomes: likely real, likely fake, needs review, or inconclusive when the clip is too short or the face is unstable.
- A web UI with reviewer labelling, a command-line tool and an evaluation harness that writes a human-review queue.

## Limits

Validated only on synthetic clips, with hand-set thresholds. The synthetic benchmark shows the pipeline works as designed; it does not show accuracy on real deepfakes. The next step is evaluation on a licensed dataset such as FaceForensics++. It is a screening aid, not a detector to rely on alone.
