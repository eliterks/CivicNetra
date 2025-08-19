# CivicNetra Backend - Render Deployment

# Start command for Render (if main.py is in backend/):
# uvicorn backend.main:app --host 0.0.0.0 --port 10000

# requirements.txt must be in backend/ with all dependencies listed.
# main.py should be in backend/ for clarity and future changes.

# To add new dependencies:
# 1. Add to requirements.txt
# 2. Push changes to GitHub
# 3. Redeploy on Render

# For local development:
# python -m venv .venv
# .venv\Scripts\activate (Windows) or source .venv/bin/activate (Linux/Mac)
# pip install -r requirements.txt
# uvicorn main:app --reload
