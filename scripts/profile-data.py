#!/usr/bin/env python3
"""Quick profile of a tabular file (CSV/Parquet/JSON).

Usage: python scripts/profile-data.py <path>

Reports: shape, dtypes, null counts, numeric describe, sample rows.
Requires: pandas (pyarrow for parquet).
"""
from __future__ import annotations

import sys
from pathlib import Path


def load(path: Path):
    import pandas as pd
    ext = path.suffix.lower()
    if ext == ".csv":
        return pd.read_csv(path)
    if ext in (".parquet", ".pq"):
        return pd.read_parquet(path)
    if ext == ".json":
        return pd.read_json(path, lines=path.read_text().lstrip().startswith("{"))
    if ext in (".xlsx", ".xls"):
        return pd.read_excel(path)
    raise SystemExit(f"Unsupported extension: {ext}")


def main() -> int:
    if len(sys.argv) < 2:
        print("usage: profile-data.py <path>", file=sys.stderr)
        return 1
    path = Path(sys.argv[1])
    if not path.exists():
        print(f"not found: {path}", file=sys.stderr)
        return 1

    df = load(path)
    print(f"# Profile: {path}\n")
    print(f"Shape: {df.shape[0]:,} rows x {df.shape[1]} cols\n")
    print("## Dtypes")
    print(df.dtypes.to_string())
    print("\n## Nulls")
    print(df.isna().sum().to_string())
    print("\n## Numeric describe")
    print(df.describe(include="number").to_string())
    print("\n## Sample (5 rows)")
    print(df.head().to_string())
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
