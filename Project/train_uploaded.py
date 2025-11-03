import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report
import joblib
from pathlib import Path

# Load dataset
print("Loading dataset...")
df = pd.read_csv("data/dataset.csv/data_file.csv")

# Separate features and label
y = df.pop("Benign")

# Drop non-feature columns
X = df.drop(columns=["FileName", "md5Hash"])

# Handle any remaining non-numeric columns
X = pd.get_dummies(X, drop_first=True)

print(f"Dataset shape: X={X.shape}, y={y.shape}")
print(f"Label distribution:\n{y.value_counts()}")

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train model
print("\nTraining RandomForest classifier...")
clf = RandomForestClassifier(
    n_estimators=100,
    max_depth=10,
    random_state=42
)
clf.fit(X_train, y_train)

# Evaluate
y_pred = clf.predict(X_test)
print("\nModel performance:")
print(classification_report(y_test, y_pred))

# Save model
output_path = Path("models/trained_model.pkl")
joblib.dump(clf, output_path)
print(f"\nSaved model to {output_path}")

# Save feature names (for prediction endpoint)
feature_names = pd.DataFrame({"feature": X.columns})
feature_names.to_csv("models/feature_names.csv", index=False)
print("Saved feature names to models/feature_names.csv")