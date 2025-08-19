# CivicNetra FastAPI backend
# Use this file for deploying on Render or similar platforms

# Start command for Render (if main.py is in backend/):
# uvicorn backend.main:app --host 0.0.0.0 --port 10000

# If you move main.py to the root, use:
# uvicorn main:app --host 0.0.0.0 --port 10000

# requirements.txt should be in the same folder as main.py

# To add new dependencies, update requirements.txt and push to GitHub

# For local dev:
# python -m venv .venv
# source .venv/bin/activate (Linux/Mac) or .venv\Scripts\activate (Windows)
# pip install -r requirements.txt
# uvicorn main:app --reload
