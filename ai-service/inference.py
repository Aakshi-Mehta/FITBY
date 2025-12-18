# inference.py
from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import os

BASE = os.path.dirname(__file__)
MODEL_PATH = os.path.join(BASE, "model_bundle.joblib")

app = FastAPI(title="AI Muscle Inference Service")

# Load model bundle once at startup
bundle = joblib.load(MODEL_PATH)
vec, mlb, clf = bundle["vec"], bundle["mlb"], bundle["clf"]

class InputData(BaseModel):
    equipment: str
    primary_movement: str   # maps to category/bodyPart in dataset
    experience_level: str
    injury_history: str = None

@app.post("/infer")
def infer(data: InputData):
    # Map incoming fields to the keys used when training (equipment, experience_level, category)
    record = {
        "equipment": data.equipment,
        "experience_level": data.experience_level,
        "category": data.primary_movement
    }

    X = vec.transform([record])  # shape (1, n_features)
    # For OneVsRestClassifier with RandomForest, predict_proba returns array (n_classes,)
    y_prob = clf.predict_proba(X)[0]  # array of probabilities for each class
    threshold = 0.5
    muscles = [mlb.classes_[i] for i, p in enumerate(y_prob) if p >= threshold]
    # If none exceed threshold, return top-1 to avoid empty response
    if not muscles:
        top_i = int(y_prob.argmax())
        muscles = [mlb.classes_[top_i]]
    conf = float(y_prob.max())
    return {"muscles": muscles, "confidence": conf}
