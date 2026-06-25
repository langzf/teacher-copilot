ARG PYTHON_BASE_IMAGE=docker.m.daocloud.io/library/python:3.13-slim
FROM ${PYTHON_BASE_IMAGE}

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV PYTHONPATH=/app/apps/api

WORKDIR /app

COPY pyproject.toml ./
RUN pip install --no-cache-dir .

COPY apps/api ./apps/api

EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
