from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from inference_sdk import InferenceHTTPClient
import shutil
import os

app = FastAPI()

# List of allowed origins (your frontend URL)
# Use ["*"] to allow all origins during development, but be more specific in production
origins = [
    "https://civicnetra.netlify.app/", # Your frontend URL
    "http://localhost:3000", # If you're still testing locally
    "http://localhost:5173", # Common Vite port
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://civicnetra.netlify.app"],
    allow_credentials=True,
    allow_methods=["*"], # Allows all methods (GET, POST, etc.)
    allow_headers=["*"], # Allows all headers
)

CLIENT = InferenceHTTPClient(
    api_url="https://serverless.roboflow.com",
    api_key="LeryPyYKCIVdgOe6y01R"
)

@app.post("/predict/")
async def predict(file: UploadFile = File(...)):
    temp_file = f"temp_{file.filename}"
    with open(temp_file, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    try:
        result = CLIENT.infer(temp_file, model_id="new-pothole-detection/1")
    finally:
        os.remove(temp_file)
    return result

@app.get("/")
def root():
    return {"message": "CivicNetra ML Inference API running"}
