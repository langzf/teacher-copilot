# Module: scripts

## Purpose

`scripts` contains lightweight repository verification helpers.

## Important Files

- `scripts/check-python.sh`: Compiles API and worker Python entrypoints and modules with `py_compile`.

## Main Commands

- `./scripts/check-python.sh`

## Data Flow And Integrations

The script does not modify project data. It is intended for quick local verification before deeper tests exist.

## Tests

The script itself was executed successfully after the Python files were added.

## Maintenance Notes

Add small, deterministic checks here when they are useful across local development and CI.
