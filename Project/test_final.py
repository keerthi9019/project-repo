import joblib
import pandas as pd
import numpy as np

print("1. Loading model and feature names...")
model = joblib.load("models/trained_model.pkl")
feature_names = pd.read_csv("models/feature_names.csv")["feature"].tolist()
print("2. Feature names:", feature_names)

print("\n3. Creating test input with correct features...")
test_data = {}
for feature in feature_names:
    test_data[feature] = 0  # Default all features to 0

# Set some realistic values
test_data.update({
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
})

X = pd.DataFrame([test_data])
print("4. Input shape:", X.shape)

print("\n5. Making prediction...")
prediction = model.predict(X)[0]
probability = model.predict_proba(X)[0].max()

print("6. Results:")
print(f"   Prediction: {'Benign' if prediction == 1 else 'Malware'}")
print(f"   Confidence: {probability:.2%}")
print("Done!")