# Teacher Copilot

AI teaching support system for classroom evidence review, support-need analysis, and teacher decision assistance.

## Main Languages

| Area | Directory | Main language | Runtime |
| --- | --- | --- | --- |
| Teacher web app | `apps/web` | TypeScript | Next.js / React |
| Admin console | `apps/admin` | TypeScript | Next.js / React |
| API backend | `apps/api` | Python | FastAPI |
| AI worker | `apps/worker` | Python | Worker pipeline |
| Shared schemas | `packages/schemas` | TypeScript | npm workspace |
| Prompt assets | `packages/prompts` | Markdown / JSON | npm workspace |
| Infrastructure | `infra` | YAML | Docker Compose |

## First MVP

The first implementation targets the Teacher Copilot post-class review loop:

```text
Create lesson
→ Upload transcript
→ Run analysis job
→ Generate events, evidence, support needs, and teaching actions
→ Review report
→ Teacher confirms or corrects AI output
```

See [MVP implementation docs](docs/implementation/README.md).

## Local Development

Install JavaScript dependencies:

```bash
npm install
```

Create a Python virtual environment and install backend dependencies:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
```

Run local infrastructure:

```bash
docker compose -f infra/docker-compose.yml up -d
```

Run apps:

```bash
npm run dev:web
npm run dev:admin
PYTHONPATH=apps/api python -m uvicorn app.main:app --host 127.0.0.1 --port 8010 --reload
python -m worker.main
```
