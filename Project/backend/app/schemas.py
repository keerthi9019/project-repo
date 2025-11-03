from pydantic import BaseModel
from typing import Dict, Any, List


class PredictRequest(BaseModel):
    # features should be a mapping from feature name to value
    features: Dict[str, Any]


class PredictResponse(BaseModel):
    prediction: int  # 0 for malware, 1 for benign
    probability: float  # confidence score between 0 and 1
    model_used: str  # name of the model used
