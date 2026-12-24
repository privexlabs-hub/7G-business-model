# Model Development Pricing — 7G

**Document ID:** DOC-PRC-006  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** AI/ML Engineering Specialist / Financial & Pricing Analyst

---

## Principle

Compute costs are shown **separately** from engineering fees. Foundation model pretraining is treated as a separate research & capital-intensive engagement — not quoted like ordinary application development.

## Pricing Structure

| Component | Basis | Billing |
|---|---|---|
| Engineering fees | Role × day rate × days | One-time |
| GPU compute | GPU class × GPU hours | Pass-through + margin |
| Dataset preparation | Cleaning, annotation, synthetic | One-time |
| Evaluation | Benchmarks, human eval | One-time |
| Deployment | Inference setup | One-time |
| Retraining | Scheduled/triggered | Recurring |

## Indicative Model Development Fees (NGN — assumptions requiring validation)

| Engagement | Engineering fee | GPU cost basis | Timeline |
|---|---|---|---|
| Model selection & benchmarking | ₦300,000 – ₦800,000 | Minimal (inference only) | 1–2 weeks |
| Dataset collection & cleaning | ₦500,000 – ₦1,500,000 | — | 1–3 weeks |
| Annotation | ₦500,000 – ₦3,000,000 | — | 2–6 weeks |
| Fine-tuning existing model | ₦1,500,000 – ₦6,000,000 | GPU hours (pass-through) | 3–8 weeks |
| Custom model component (LoRA, adapters) | ₦3,000,000 – ₦10,000,000 | GPU hours (pass-through) | 6–12 weeks |
| Small model from scratch | ₦8,000,000 – ₦25,000,000 | Significant GPU cluster | 8–16 weeks |
| Foundation model pretraining | Capital-intensive | Very large GPU cluster | 6+ months |

## GPU Cost Assumptions (to be validated against supplier)

| GPU class | Est. hourly rate (USD) | Typical use |
|---|---|---|
| T4-class | $0.50 – $1.00 | Inference, light fine-tuning |
| A10-class | $1.00 – $2.00 | Moderate fine-tuning |
| A100/H100-class | $3.00 – $8.00+ | Large fine-tuning, pretraining |

> GPU pricing not yet validated against Runpod, Hugging Face, or cloud providers. Confirm at engagement time.

## Feasibility Assessment (mandatory)

Before accepting model-training engagements above threshold:

1. Confirm problem not solvable via existing model API + prompting + RAG
2. Confirm dataset availability, volume, licensing
3. Confirm hardware availability & cost
4. Provide training duration & cost estimate
5. Provide evaluation plan & success criteria
6. Client signs feasibility report

## Risks

- Dataset licensing / provenance issues
- Model fails to converge or meet quality targets
- GPU cost overruns
- Training time overruns
- Model drift requiring retraining
- Third-party model licence restrictions on fine-tuning

## Recurring Costs (post-training)

- Model hosting / inference (GPU hours)
- Monitoring & evaluation
- Retraining on new data
- Dataset maintenance

## Cross-References

- Model engineering services: `/docs/catalogue/model-engineering.md`
- Infrastructure cost benchmark: `/docs/research/infrastructure-cost-benchmark.md`
- Pricing methodology: `/docs/pricing/pricing-methodology.md`
