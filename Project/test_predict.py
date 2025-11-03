import joblib
import pandas as pd
import numpy as np

print("1. Loading model...")
model = joblib.load("models/trained_model.pkl")
print("2. Model loaded!")

print("\n3. Creating test input...")
# Create a simple numpy array with the right number of features
X = np.zeros((1, 15))  # We had 15 features in training
print("4. Input shape:", X.shape)

print("\n5. Making prediction...")
pred = model.predict(X)
print("6. Prediction result:", pred)
print("Done!")