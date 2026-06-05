import os
import json
import logging
from fastapi import FastAPI, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables from .env file, allowing override of pre-existing vars
load_dotenv(override=True)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("nimitai-signal-detector")

def get_clean_api_key():
    api_key = os.getenv("GEMINI_API_KEY")
    if api_key:
        return api_key.strip().strip("'").strip('"')
    return None

# Initialize Gemini SDK
GEMINI_API_KEY = get_clean_api_key()
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
else:
    logger.warning("GEMINI_API_KEY is not set in environment variables.")

app = FastAPI(
    title="NimitAI Signal Detector Backend",
    description="FastAPI backend for analyzing sales transcripts and detecting signals using Gemini AI",
    version="1.0.0"
)

# Enable CORS for frontend requests (configurable in production)
cors_origins_raw = os.getenv("CORS_ORIGINS", "http://localhost:5173")
cors_origins = [origin.strip() for origin in cors_origins_raw.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic request model
class AnalyseRequest(BaseModel):
    transcript: str = Field(..., description="The sales meeting transcript to analyze")

# Pydantic response models for documentation
class Signal(BaseModel):
    type: str
    quote: str
    tip: str

class AnalyseResponse(BaseModel):
    signals: list[Signal]

@app.post("/analyse", response_model=AnalyseResponse)
async def analyse_transcript(request: AnalyseRequest):
    # 1. Validation
    if not request.transcript or not request.transcript.strip():
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            content={"detail": "Transcript cannot be empty."}
        )
    
    # 2. Check if API Key is configured
    api_key = get_clean_api_key()
    if not api_key:
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={
                "error": "AI call failed",
                "detail": "Gemini API key is not configured on the server. Please add GEMINI_API_KEY to your .env file."
            }
        )

    # 3. Build structured prompt
    prompt = f"""You are a sales coach AI. Analyze the following meeting transcript and extract signals.

For each signal found, return a JSON object with:
- "type": one of "buying_interest", "objection", "confusion", "positive_sentiment", "stall_tactic"
- "quote": the exact short phrase from the transcript that triggered this signal
- "tip": a one-line actionable coaching tip for the sales rep

Respond ONLY with valid JSON in this exact shape — no markdown, no explanation:
{{"signals": [{{"type": "...", "quote": "...", "tip": "..."}}]}}

Transcript:
{request.transcript}"""

    # 4. Call Gemini API
    try:
        # Re-configure on request to ensure it detects any runtime changes to the API key
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel("gemini-2.5-flash")
        
        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        
        # 5. Parse response content
        if not response.text:
            raise ValueError("No response received from Gemini model.")
            
        data = json.loads(response.text)
        
        # Validate that the parsed JSON has the expected 'signals' array
        if "signals" not in data or not isinstance(data["signals"], list):
            raise ValueError("Model response did not contain a 'signals' array as expected.")
            
        # Formulate response object ensuring all required keys are present
        signals_list = []
        for item in data["signals"]:
            signals_list.append({
                "type": item.get("type", "confusion"),
                "quote": item.get("quote", ""),
                "tip": item.get("tip", "")
            })
            
        return {"signals": signals_list}

    except Exception as e:
        logger.error(f"Error during Gemini API call: {str(e)}")
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={
                "error": "AI call failed",
                "detail": str(e)
            }
        )
