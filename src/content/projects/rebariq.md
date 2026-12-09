---
# DRAFT. Not rendered until status is "published". Publish only after:
#  1. FORGE's Milestone 3 package is received and reviewed (source, tests, docs),
#  2. real application screenshots are placed in public/images/rebariq/,
#  3. Datshin approves publication (Directive 007).
status: planned
order: 0
group: engineering
title: "RebarIQ: rebar and BIM quality checks with a human in the loop"
summary: "A working prototype that checks reinforcement data in IFC models and bar schedules, and sends what it is unsure about to a human reviewer."
label: "Own work · AI-assisted · Working prototype"
role: "Product owner and domain expert; built with AI assistance"
period: "2026, in development"
stack: ["Python", "IFC", "pytest"]
evidence: []
evidenceIds: "EV-088"
---

## Context

Reinforcement errors are expensive because they are found late, on site. For ten years I checked rebar drawings and bar bending schedules by hand. RebarIQ is my attempt to make the routine part of that checking repeatable, while keeping an engineer in charge of the decision.

## What it does today

<!-- Fill from FORGE M3 README and code review. List only features confirmed in the code and covered by tests. -->

- Reads reinforcement bars from IFC models.
- Compares bar schedule revisions.
- Records reviewer decisions in an audit history.

## How it was tested

<!-- Replace with figures from the M3 test run. Keep the split explicit. -->

The test suite combines RebarIQ's own tests with validator tests reused from my earlier bar bending schedule validator, and they are reported separately. Regression checks run against synthetic models I generated. They show the checks behave consistently; they are **not** a measure of real-world accuracy.

## Screenshots

<!-- ![Review queue](/images/rebariq/review-queue.png) -->
<!-- ![Findings on a model](/images/rebariq/findings.png) -->

## Limits

- Synthetic and public sample data only; not validated on a live project.
- Not a commercial product and not a substitute for an engineer's check.

## What is next

Testing on a real authored model export, and a pilot with a detailer reviewing its findings.
