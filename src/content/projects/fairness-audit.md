---
status: published
order: 2
group: ai
title: "Fairness audit of an income model under the EU AI Act"
summary: "An 85.2%-accurate model that never saw sex as an input still widened the gap between women and men. Two mitigation methods fixed different things."
label: "Team project · my part stated"
role: "Model, per-group audit, mitigation tests and charts. The team wrote the legal and governance analysis."
period: "Autumn 2026, Haaga-Helia course Applied Artificial Intelligence"
stack: ["Python", "scikit-learn", "Fairlearn", "pandas", "Google Colab"]
evidence:
  - { label: "GitHub repository", href: "https://github.com/DatshinAbinanthRaj/eu-ai-act-fairness-audit" }
evidenceIds: "EV-061"
---

## Context

Income prediction stands in for hiring and credit scoring, which are high-risk uses under Annex III of the EU AI Act. The question: can a model be accurate, never see sex or race, and still be unfair?

## What I did

I trained a logistic regression model on the open Adult Census Income dataset (48,842 people) and audited it per group with Fairlearn. Then I tested two post-processing mitigation methods (Hardt et al., 2016).

## Result

| Test set (14,653 people) | Women | Men | Ratio |
|---|---|---|---|
| Actually earn over 50K | 11.1% | 30.4% | 0.36 |
| Model predicts over 50K | 7.6% | 25.3% | 0.30 |

Relationship and marital status acted as proxies for sex, so the model widened the relative gap from 0.36 to 0.30.

| Variant | Accuracy | Parity ratio (sex) | Equalized odds gap |
|---|---|---|---|
| Baseline | 85.2% | 0.30 | 0.099 |
| Demographic parity | 83.1% | 0.97 | 0.297 |
| Equalized odds | 83.7% | 0.56 | 0.041 |

Equal selection rates made error rates more unequal, and the other way round. Choosing a definition of fairness is a governance decision, not a technical one.

## Limits

1994 US data, sex recorded as two categories, small groups for some races, and a teaching model. The numbers show the audit method, not the fairness of any real product. Student work, not legal advice.
