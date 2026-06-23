# Module: packages/prompts

## Purpose

`packages/prompts` owns prompt and schema assets for AI lesson analysis.

## Important Files

- `packages/prompts/lesson-analysis/system.md`: System prompt constraints for evidence-backed, non-labeling classroom analysis.
- `packages/prompts/lesson-analysis/output-schema.json`: JSON Schema for structured lesson analysis output.
- `packages/prompts/package.json`: npm workspace manifest for prompt assets.

## Main Assets

- Lesson analysis system prompt.
- Lesson analysis output JSON Schema.

## Data Flow And Integrations

The worker does not yet load these assets at runtime. Future LLM provider adapters should use these prompt and schema files instead of hard-coded prompt text.

## Tests

`python3 -m json.tool packages/prompts/lesson-analysis/output-schema.json` verified that the JSON Schema file is valid JSON.

## Maintenance Notes

Prompt updates must preserve the product boundary: AI is a support assistant, not a student or teacher evaluator.
