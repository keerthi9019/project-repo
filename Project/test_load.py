import joblib
print("Starting model load test...")
print("Loading model from models/trained_model.pkl...")
model = joblib.load("models/trained_model.pkl")
print("Model loaded successfully!")
print("Model type:", type(model))
print("Done!")