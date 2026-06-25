#!/usr/bin/env bash
set -euo pipefail

python3 -m py_compile \
  apps/api/app/main.py \
  apps/api/app/core/config.py \
  apps/api/app/core/logging.py \
  apps/api/app/db.py \
  apps/api/app/models/contracts.py \
  apps/api/app/routers/health.py \
  apps/api/app/routers/lessons.py \
  apps/api/app/storage/__init__.py \
  apps/api/app/storage/lesson_store.py \
  apps/worker/worker/main.py \
  apps/worker/worker/pipeline/stages.py \
  apps/worker/worker/providers/mock_llm.py
