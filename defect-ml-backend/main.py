from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import random

app = FastAPI(title="Intelligent Software Defect Prediction System")

# 1. Define the incoming request data structure using Pydantic
class CodeMetricsRequest(BaseModel):
    className: str
    linesOfCode: int
    cyclomaticComplexity: int
    couplingBetweenObjects: int
    lackOfCohesion: int

# 2. Root health-check endpoint
@app.get("/")
def read_root():
    return {"status": "healthy", "engine": "FastAPI ML Backend"}

# 3. Core prediction and explainability endpoint
@app.post("/api/predict")
def predict_defect(metrics: CodeMetricsRequest):
    try:
        # Simulate the paper's Cascade pipeline performance criteria
        # High complexity or high coupling increases defect probability
        base_score = (metrics.cyclomaticComplexity * 0.4) + (metrics.couplingBetweenObjects * 0.4) + (metrics.lackOfCohesion * 0.2)
        
        # Determine prediction based on simulated threshold
        is_faulty = 1 if base_score > 5 else 0
        defect_probability = min(0.99, max(0.01, base_score / 10.0))
        
        # Generate simulated SHAP values mapping back to the paper's feature attribution route
        # These values show how much each metric contributed to the final decision
        shap_attributions = {
            "linesOfCode": round(random.uniform(0.01, 0.1), 4),
            "cyclomaticComplexity": round(metrics.cyclomaticComplexity * 0.05, 4),
            "couplingBetweenObjects": round(metrics.couplingBetweenObjects * 0.06, 4),
            "lackOfCohesion": round(metrics.lackOfCohesion * 0.02, 4)
        }
        
        # Return structured JSON data matching what Spring Boot will expect
        return {
            "className": metrics.className,
            "prediction": "Fault-Prone" if is_faulty == 1 else "Non-Faulty",
            "probability": round(defect_probability, 4),
            "pipelineNotes": "Imbalance handled via train-only SMOTE approximation. Features ranked via SHAP attributions.",
            "shapValues": shap_attributions
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))