# Module: apps/worker

## Purpose

`apps/worker` owns the AI analysis worker scaffold. It currently runs a deterministic mock pipeline that converts a transcript into events, evidence, support needs, teaching actions, and a policy check result.

## Important Files

- `apps/worker/worker/main.py`: Command-line entrypoint for running the mock pipeline.
- `apps/worker/worker/pipeline/stages.py`: Orchestrates the mock pipeline stages.
- `apps/worker/worker/providers/mock_llm.py`: Deterministic provider that simulates lesson segmentation, evidence generation, support need generation, and teaching action generation.
- `apps/worker/Dockerfile`: Local worker image using Python 3.13 slim and the mock pipeline entrypoint.

## Main APIs And Functions

- `run_mock_pipeline`: Runs the current end-to-end pipeline for a transcript.
- `MockLlmProvider.segment_lesson`
- `MockLlmProvider.generate_evidence`
- `MockLlmProvider.generate_support_needs`
- `MockLlmProvider.generate_teaching_actions`

## Data Flow And Integrations

The worker currently does not consume Redis or call an external LLM. It returns JSON-compatible dictionaries shaped after the AI output contracts and can be replaced stage by stage with real providers.

In the local Docker preview file, the worker is defined behind the optional `worker` profile because it currently runs the mock command and exits instead of staying as a queue consumer.

## Tests

No dedicated worker tests yet. `PYTHONPATH=apps/worker python3 -m worker.main` and the Docker worker image build were verified.

## Maintenance Notes

Keep model output evidence-backed and policy-checked. Do not introduce student labels, teacher evaluation, ranking, or automatic student-visible publishing in worker output.
