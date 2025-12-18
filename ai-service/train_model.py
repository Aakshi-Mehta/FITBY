# train_model.py
import os
import pandas as pd
import joblib
from sklearn.feature_extraction import DictVectorizer
from sklearn.preprocessing import MultiLabelBinarizer
from sklearn.ensemble import RandomForestClassifier
from sklearn.multiclass import OneVsRestClassifier

BASE = os.path.dirname(__file__)
DATA_PATH = os.path.join(BASE, "fitness_exercises_dataset.csv")
MODEL_OUT = os.path.join(BASE, "model_bundle.joblib")

# 1. Load dataset
df = pd.read_csv(DATA_PATH)

# 2. Prepare: ensure columns exist
required_cols = ["equipment", "experience_level", "category", "target_muscle"]
for c in required_cols:
    if c not in df.columns:
        raise ValueError(f"Missing column in dataset: {c}")

# 3. Convert target to list (multi-label format, even if single)
df["target_list"] = df["target_muscle"].apply(lambda x: [x] if pd.notna(x) else [])

# 4. Feature dicts
X_dict = df[["equipment", "experience_level", "category"]].to_dict(orient="records")

# 5. Vectorize features
vec = DictVectorizer(sparse=False)
X = vec.fit_transform(X_dict)

# 6. Binarize labels
mlb = MultiLabelBinarizer()
Y = mlb.fit_transform(df["target_list"])

# 7. Train a One-vs-Rest RandomForest (supports predict_proba)
base_clf = RandomForestClassifier(n_estimators=100, random_state=42)
clf = OneVsRestClassifier(base_clf)
clf.fit(X, Y)

# 8. Save bundle
bundle = {"vec": vec, "mlb": mlb, "clf": clf}
joblib.dump(bundle, MODEL_OUT)

print("✅ Trained and saved model bundle to:", MODEL_OUT)
