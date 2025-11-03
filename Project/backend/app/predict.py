from fastapi import APIRouter, HTTPException, Request, UploadFile, File
from fastapi.responses import JSONResponse
from .schemas import PredictRequest, PredictResponse
import pandas as pd
import json
import io
import re
import logging
from typing import Dict, Any
from PyPDF2 import PdfReader

router = APIRouter()

# Simple stopwords set for basic cleanup (avoid heavy deps)
STOPWORDS = {
    'the','and','is','in','to','of','for','on','a','an','with','by','at','or','as','be','are','was','were','it','this','that','from'
}

# Required PE feature columns
REQUIRED_COLUMNS = [
    'Machine', 'DebugSize', 'DebugRVA', 'MajorImageVersion', 'MajorOSVersion',
    'ExportRVA', 'ExportSize', 'IatVRA', 'MajorLinkerVersion', 'MinorLinkerVersion',
    'NumberOfSections', 'SizeOfStackReserve', 'DllCharacteristics', 'ResourceSize',
    'BitcoinAddresses'
]

# Some loose aliases to help parse text inputs
ALIASES = {
    'machine': 'Machine',
    'debugsize': 'DebugSize',
    'debug_rva': 'DebugRVA', 'debugrva': 'DebugRVA',
    'majorimageversion': 'MajorImageVersion',
    'majorosversion': 'MajorOSVersion',
    'exportrva': 'ExportRVA',
    'exportsize': 'ExportSize',
    'iatvra': 'IatVRA',
    'majorlinkerversion': 'MajorLinkerVersion',
    'minorlinkerversion': 'MinorLinkerVersion',
    'numberofsections': 'NumberOfSections', 'sections': 'NumberOfSections',
    'sizeofstackreserve': 'SizeOfStackReserve', 'stackreserve': 'SizeOfStackReserve',
    'dllcharacteristics': 'DllCharacteristics',
    'resourcesize': 'ResourceSize',
    'bitcoinaddresses': 'BitcoinAddresses', 'btc': 'BitcoinAddresses'
}

def _log(step: str, meta: Dict[str, Any] | None = None) -> None:
    logging.info(f"[predict-upload] {step} :: {meta or {}}")

def _clean_text(text: str) -> str:
    text = text.lower()
    text = re.sub(r"[^a-z0-9:\n,._\- ]+", " ", text)
    tokens = [t for t in re.split(r"\s+", text) if t and t not in STOPWORDS]
    return " ".join(tokens)

def _extract_kv_candidates(text: str) -> Dict[str, str]:
    """Extract simple key:value style pairs from text lines."""
    result: Dict[str, str] = {}
    for line in text.splitlines():
        if ':' in line:
            k, v = line.split(':', 1)
            k = re.sub(r"[^a-z0-9]", "", k.lower())
            v = v.strip()
            if k and v:
                result[k] = v
        else:
            # Also support CSV-like k,v lines
            parts = [p.strip() for p in line.split(',')]
            if len(parts) == 2:
                k = re.sub(r"[^a-z0-9]", "", parts[0].lower())
                v = parts[1]
                if k and v:
                    result[k] = v
    return result

def _features_from_text(text: str) -> pd.DataFrame:
    cleaned = _clean_text(text)
    _log("text cleaned", {"length": len(cleaned)})
    kv = _extract_kv_candidates(cleaned)
    _log("kv extracted", {"keys": list(kv.keys())[:10]})
    values: Dict[str, Any] = {}
    for req in REQUIRED_COLUMNS:
        key_norm = re.sub(r"[^a-z0-9]", "", req.lower())
        # direct
        if key_norm in kv:
            values[req] = kv[key_norm]
            continue
        # alias
        for alias, canon in ALIASES.items():
            if canon == req and alias in kv:
                values[req] = kv[alias]
                break
    # Cast numerics where appropriate (BitcoinAddresses may be numeric count)
    numeric_cols = [c for c in REQUIRED_COLUMNS]
    for c in numeric_cols:
        if c in values:
            try:
                values[c] = float(str(values[c]).strip())
            except Exception:
                pass
    missing = [c for c in REQUIRED_COLUMNS if c not in values]
    if missing:
        raise HTTPException(status_code=400, detail=f"Missing required features in text: {missing}")
    return pd.DataFrame([values])

def _normalize_and_validate_csv(df: pd.DataFrame) -> pd.DataFrame:
    """Strip whitespace and lowercase column names, map to canonical required names,
    validate presence, and return DataFrame reordered to REQUIRED_COLUMNS."""
    # Build mapping from normalized -> canonical
    canon_map = {re.sub(r"[^a-z0-9]", "", c.lower()): c for c in REQUIRED_COLUMNS}
    # Normalize incoming columns
    new_cols: Dict[str, str] = {}
    for col in df.columns:
        norm = re.sub(r"[^a-z0-9]", "", str(col).strip().lower())
        if norm in canon_map:
            new_cols[col] = canon_map[norm]
        else:
            new_cols[col] = col  # keep as-is for now
    df = df.rename(columns=new_cols)
    missing = [c for c in REQUIRED_COLUMNS if c not in df.columns]
    if missing:
        # Format as requested: Missing columns: A, B
        msg = "Missing columns: " + ", ".join(missing)
        _log("csv missing cols", {"missing": missing})
        raise ValueError(msg)
    # Reorder
    df = df[REQUIRED_COLUMNS]
    return df

@router.post("/", response_model=PredictResponse)
async def predict(request: Request, payload: PredictRequest = None, file: UploadFile = File(None)):
    model_wrapper = request.app.state.model
    if model_wrapper is None:
        raise HTTPException(status_code=503, detail="Model not loaded")

    # Convert single-row feature dict to DataFrame
    features = payload.features
    if isinstance(features, dict):
        df = pd.DataFrame([features])
    else:
        raise HTTPException(status_code=400, detail="features must be an object mapping feature names to values")

    try:
        prediction, probability = model_wrapper.predict_with_probability(df)
        return PredictResponse(
            prediction=int(prediction[0]),
            probability=float(probability[0]),
            model_used="RandomForest"  # Default model name
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/batch")
async def predict_batch(request: Request, file: UploadFile = File(...)):
    model_wrapper = request.app.state.model
    if model_wrapper is None:
        raise HTTPException(status_code=503, detail="Model not loaded")

    # Check file type
    if not file.filename.endswith(('.csv', '.json')):
        raise HTTPException(status_code=400, detail="Only CSV and JSON files are allowed")

    try:
        # Read file content
        content = await file.read()
        
        if file.filename.endswith('.csv'):
            df = pd.read_csv(io.StringIO(content.decode('utf-8')))
            try:
                df = _normalize_and_validate_csv(df)
            except ValueError as ve:
                return JSONResponse(status_code=400, content={"error": str(ve)})
        else:  # JSON
            data = json.loads(content.decode('utf-8'))
            if isinstance(data, list):
                df = pd.DataFrame(data)
            else:
                df = pd.DataFrame([data])

        # Validate required columns for JSON too, after normalization
        df = _normalize_and_validate_csv(df)

        # Make predictions
        predictions = []
        for i in range(len(df)):
            row_df = df.iloc[[i]]
            prediction, probability = model_wrapper.predict_with_probability(row_df)
            predictions.append({
                "prediction": int(prediction[0]),
                "probability": float(probability[0]),
                "model_used": "RandomForest"
            })

        # Calculate summary
        ransomware_count = sum(1 for p in predictions if p["prediction"] == 0)
        benign_count = len(predictions) - ransomware_count
        avg_confidence = sum(p["probability"] for p in predictions) / len(predictions)

        return {
            "results": predictions,
            "summary": {
                "total_files": len(predictions),
                "ransomware_detected": ransomware_count,
                "benign_files": benign_count,
                "average_confidence": avg_confidence,
                "model_used": "RandomForest"
            }
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")


@router.post("/upload")
async def predict_upload(request: Request, file: UploadFile = File(...)):
    """
    Accept a single CSV, TXT, or PDF file (<=10MB).
    - CSV: parse with pandas; must contain the 15 required columns; use first row.
    - TXT/PDF: extract text, preprocess, parse required features via simple key:value extraction.
    Returns: { filename, prediction }
    """
    model_wrapper = request.app.state.model
    if model_wrapper is None:
        raise HTTPException(status_code=503, detail="Model not loaded")

    filename = file.filename or "uploaded"
    content_type = (file.content_type or '').lower()
    _log("upload received", {"filename": filename, "content_type": content_type})

    # Size check: read up to 10MB
    raw = await file.read()
    size = len(raw)
    _log("bytes read", {"size": size})
    if size > 10 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large. Max 10MB")

    ext = filename.lower().rsplit('.', 1)[-1] if '.' in filename else ''
    if ext not in { 'csv', 'txt', 'pdf' }:
        raise HTTPException(status_code=400, detail="Only CSV, TXT, or PDF files are allowed")

    try:
        if ext == 'csv':
            _log("parsing csv")
            df = pd.read_csv(io.BytesIO(raw))
            if len(df) == 0:
                raise HTTPException(status_code=400, detail="CSV has no rows")
            try:
                df = _normalize_and_validate_csv(df)
            except ValueError as ve:
                return JSONResponse(status_code=400, content={"error": str(ve)})
            _log("csv validated", {"columns": list(df.columns)})
            # Predict on all rows and return labels list
            labels: list[str] = []
            probs: list[float] = []
            for i in range(len(df)):
                row_df = df.iloc[[i]]
                pred, prob = model_wrapper.predict_with_probability(row_df)
                labels.append("Ransomware" if int(pred[0]) == 0 else "Benign")
                probs.append(float(prob[0]))
            _log("prediction done", {"count": len(labels)})
            return {"filename": filename, "prediction": labels}
        elif ext == 'txt':
            _log("parsing txt")
            text = raw.decode('utf-8', errors='ignore')
            row_df = _features_from_text(text)
        else:  # pdf
            _log("parsing pdf")
            pdf_reader = PdfReader(io.BytesIO(raw))
            pages_text = []
            for i, page in enumerate(pdf_reader.pages[:10]):  # limit pages to avoid huge docs
                try:
                    pages_text.append(page.extract_text() or '')
                except Exception as ex:
                    _log("pdf page extract failed", {"page": i, "error": str(ex)})
            text = "\n".join(pages_text)
            row_df = _features_from_text(text)

        _log("predicting", {"columns": list(row_df.columns)})
        prediction, probability = model_wrapper.predict_with_probability(row_df)
        label = "Ransomware" if int(prediction[0]) == 0 else "Benign"
        _log("prediction done", {"label": label, "prob": float(probability[0])})
        return {"filename": filename, "prediction": label}
    except HTTPException:
        raise
    except Exception as e:
        _log("error", {"error": str(e)})
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")
