import joblib
import pandas as pd

# Load the model
print("Loading model...")
model = joblib.load("models/trained_model.pkl")

# Create a sample input (using the first row from our training data)
sample_features = {
    "Machine": 332,
    "DebugSize": 0,
    "DebugRVA": 0,
    "MajorImageVersion": 0,
    "MajorOSVersion": 4,
    "ExportRVA": 0,
    "ExportSize": 0,
    "IatVRA": 8192,
    "MajorLinkerVersion": 8,
    "MinorLinkerVersion": 0,
    "NumberOfSections": 3,
    "SizeOfStackReserve": 1048576,
    "DllCharacteristics": 34112,
    "ResourceSize": 672,
    "BitcoinAddresses": 0
}

# Convert to DataFrame
X = pd.DataFrame([sample_features])
print("\nMaking prediction...")
prediction = model.predict(X)[0]
probability = model.predict_proba(X)[0].max()

print(f"\nPrediction: {'Benign' if prediction == 1 else 'Malware'}")
print(f"Confidence: {probability:.2%}")