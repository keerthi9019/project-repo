import pandas as pd
from pathlib import Path
from typing import Tuple


def load_dataset(path: str, label_column: str = "label") -> Tuple[pd.DataFrame, pd.Series]:
    """Load a CSV or Parquet dataset and return (X, y).

    Conventions:
    - Drops columns named `id` or `filepath`.
    - Treats remaining numeric/bool columns as features.
    - One-hot encodes non-numeric columns.
    - Expects a `label` column by default.
    """
    p = Path(path)
    if not p.exists():
        raise FileNotFoundError(f"Dataset not found: {path}")

    if p.suffix in (".parquet", ".pq"):
        df = pd.read_parquet(p)
    else:
        df = pd.read_csv(p)

    if label_column not in df.columns:
        raise KeyError(f"Label column '{label_column}' not found in dataset columns: {list(df.columns)}")

    df = df.copy()
    for c in ["id", "filepath"]:
        if c in df.columns:
            df = df.drop(columns=[c])

    y = df.pop(label_column)

    # Separate numeric and object columns
    numeric_cols = df.select_dtypes(include=["number", "bool"]).columns.tolist()
    object_cols = [c for c in df.columns if c not in numeric_cols]

    X_numeric = df[numeric_cols]
    if object_cols:
        X_obj = pd.get_dummies(df[object_cols].astype(str), drop_first=True)
        X = pd.concat([X_numeric, X_obj], axis=1)
    else:
        X = X_numeric

    # Coerce column names to safe strings
    X.columns = [str(c) for c in X.columns]

    return X, y
