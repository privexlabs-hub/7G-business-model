# AI Model Development & Post-Training Services — 7G

**Document ID:** DOC-CAT-D  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Category:** D — AI Model Development & Post-Training (Specialist Engineering Division)

---

## Critical Distinction

Foundation model development is **not** ordinary application development. It is research-intensive, capital-intensive, and requires feasibility assessment before accepting expensive model-training commitments. 7G treats it as a separate specialist division.

## Separation of Activities

| Activity | Description | Typical engagement type |
|---|---|---|
| Existing model API integration | Call third-party model APIs | Application development |
| Model selection & benchmarking | Compare models for task | Feasibility assessment |
| Dataset collection | Gather training/evaluation data | Data engineering |
| Dataset licensing & provenance review | Confirm rights to use data | Legal review |
| Data cleaning | Deduplicate, filter, format | Data engineering |
| Annotation | Label data for supervised training | Human-in-the-loop |
| Synthetic data generation | Generate training data via models | Data engineering |
| Instruction tuning | Supervised fine-tuning on instructions | Model engineering |
| Supervised fine-tuning | Labelled (input, output) pairs | Model engineering |
| Preference optimization | DPO/PPO/RLHF-style alignment | Model engineering |
| Reinforcement learning workflows | RL-based fine-tuning | Research |
| Vision model fine-tuning | Image classification, object detection | Model engineering |
| Object detection | Bounding boxes, instances | Vision engineering |
| Image classification | Single-label/multi-label | Vision engineering |
| Image generation customization | LoRA/fine-tuning on image gen models | Generative engineering |
| Video generation model adaptation | Video model tuning | Generative engineering |
| Text-to-image systems | Stable Diffusion/FLUX pipelines | Generative engineering |
| Image-to-video systems | Animation from still images | Generative engineering |
| Speech recognition (ASR) | Whisper or custom ASR | Speech engineering |
| Text-to-speech (TTS) | Voice synthesis | Speech engineering |
| Speaker adaptation | Voice cloning/fine-tuning | Speech engineering |
| Multimodal model adaptation | Vision+text+audio models | Model engineering |
| Custom inference pipelines | Optimized serving, batching, caching | Engineering |
| Model evaluation | Benchmarks, human eval, red teaming | QA/validation |
| Model deployment | Serving infrastructure, autoscaling | DevOps/MLOps |
| Model monitoring | Drift, latency, cost, quality | Operations |
| Foundation model research & pretraining | Train from scratch | Research & capital-intensive |

## Per-Task Disclosure Requirements

For every model development task, disclose:

- Required expertise (data engineer, ML engineer, researcher, etc.)
- Dataset requirements (size, condition, source)
- Data ownership & licensing (who owns, provenance review)
- Hardware requirements (GPU class, GPU hours)
- GPU cost estimate (pass-through + margin)
- Training duration assumption (days/weeks)
- Evaluation methods (benchmarks, holdout, human)
- Model artifacts (weights, configs, tokenizer)
- Deployment requirements (inference infra)
- Model limitations (known biases, failure modes)
- Safety considerations (red teaming, content policy)
- Maintenance (monitoring, retraining schedule)
- Intellectual property rights (client vs 7G vs open-source)

## Engagement Types

### A. Fine-tuning existing models
Adapt a base model to a specific task/style using supervised data. Lower cost than from-scratch training.

### B. Developing model components
Build adapters (LoRA), heads, pipelines around base models. Moderate cost.

### C. Training smaller models from scratch
Train a small model (e.g., distilled) on curated data. Higher cost, needs justification.

### D. Pretraining foundation models
Train a large model from scratch on broad corpus. **Capital-intensive.** Requires separate feasibility assessment, GPU cluster, research team. **Not quoted like ordinary application development.**

## Feasibility Assessment (mandatory before expensive commitments)

Before accepting any model-training engagement above an agreed threshold:

1. Confirm the problem cannot be solved by existing model API + prompting + RAG
2. Confirm dataset availability, volume, quality, and licensing
3. Confirm hardware availability and cost
4. Provide estimated training duration and cost
5. Provide evaluation plan and success criteria
6. Client signs off on feasibility report and cost estimate

## Risks

- Dataset licensing/proprietary issues (data provenance)
- Model does not converge or meet quality targets
- GPU cost overruns
- Training time longer than estimated
- Model drift requiring retraining
- Safety/bias issues in trained models
- Third-party model licence restrictions on fine-tuning

## Recurring Costs

- Model hosting/inference (GPU hours)
- Monitoring & evaluation
- Retraining on new data
- Dataset maintenance

## Validation

Model development pricing is not yet benchmarked against published Nigerian suppliers. All model development prices are **assumptions requiring validation** before customer-facing publication. GPU pricing (Runpod, Hugging Face, cloud providers) to be confirmed at engagement time.
