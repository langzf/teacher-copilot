ARG PYTHON_BASE_IMAGE=docker.m.daocloud.io/library/python:3.13-slim
FROM ${PYTHON_BASE_IMAGE}

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV PYTHONPATH=/app/apps/worker

WORKDIR /app

COPY pyproject.toml ./
RUN pip install --no-cache-dir .

COPY apps/worker ./apps/worker
COPY packages/prompts ./packages/prompts

CMD ["python", "-m", "worker.main"]
