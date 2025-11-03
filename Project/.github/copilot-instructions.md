## Project overview

This repository is an ML project for classifying ransomware samples. The workspace currently contains a small training scaffold (under `src/`) that expects a dataset to be uploaded later. The primary training pipeline is `src/train.py` and the dataset loader is `src/data_loader.py`.

Use these instructions to help you be productive immediately when coding in this repo.

### Big picture
- Single-service repository: a small, self-contained ML training pipeline (no microservices or infra-as-code in repo).
- Data flow: CSV/Parquet dataset -> `src/data_loader.py` (pandas) -> feature matrix (X) and labels (y) -> `src/train.py` trains a scikit-learn model and saves a joblib artifact under `.dist/`.

### Key files
- `src/data_loader.py` — dataset parsing, basic validation, and feature/label extraction. Expects a tabular file (CSV/Parquet). Look here for dataset shape/column expectations.
- `src/train.py` — training entrypoint. Loads dataset via `data_loader`, trains a RandomForest (default), saves model and prints metrics.
- `requirements.txt` — pinned minimal Python dependencies used by the scripts.
- `.github/copilot-instructions.md` — this file (merge/extend if it's updated in the future).

### Project-specific conventions
- Dataset format: the loader looks for a `label` column (binary or multi-class). If your dataset uses a different label name, modify `src/data_loader.py` or provide a `--label-column` argument to `train.py`.
- Feature discovery: the loader will automatically drop any column named `id` or `filepath` and treat remaining numeric/boolean columns as features. Non-numeric columns are one-hot encoded by default.
- Output artifacts: model artifacts are written to `.dist/` by default (`.dist/model.joblib`). Tests and quick experiments assume this location.

### Developer workflows
- Install dependencies (recommended in a virtualenv). Example (PowerShell):
```
python -m venv .venv; .\.venv\Scripts\Activate.ps1; python -m pip install -r requirements.txt
```
- Run training locally (after uploading dataset as `data/dataset.csv`):
```
python src/train.py --data data/dataset.csv --output .dist/model.joblib
```
- Quick checks: the scripts print shapes and a small classification report (accuracy, precision/recall) so you can validate the pipeline without a full experiment system.

### Patterns and tips for contributors / AI agents
- Keep changes small and testable. The repo intentionally uses scikit-learn + joblib to avoid heavy GPU dependencies.
- When changing `data_loader.py`, include a small synthetic CSV (under `tests/fixtures/`) to make unit tests deterministic.
- Look for column-handling logic in `src/data_loader.py` before adding new preprocessing; follow its pattern for nullable columns and dtype coercion.
- Use `.dist/` for outputs and `data/` for raw uploads. The repo does not yet include a dataset management system—treat uploads as local files.

### Integration points & external dependencies
- No cloud / DB integration in repo. If you add integrations (S3, GCS, DB), centralize credentials reading in a single helper and avoid leaking secrets.
- External deps are in `requirements.txt` and intentionally minimal: `pandas`, `scikit-learn`, `joblib`.

### When to ask the maintainers
- If the dataset has a different schema (for example, features embedded in JSON or raw binaries), ask for a sample. The loader assumes tabular features.
- If you need GPU-backed deep learning, confirm whether the project should migrate to PyTorch/TF and add CI/infra for GPU tests.

If anything in this file is unclear or incomplete (dataset schema, desired model family, evaluation metrics), tell me and I'll update the instructions.
