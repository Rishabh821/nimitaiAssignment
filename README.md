# NimitAI · Signal Detector

NimitAI Signal Detector is a full-stack intelligence tool that analyzes sales call transcripts to automatically detect crucial buying signals, customer objections, points of confusion, positive sentiment, and stall tactics. It leverages state-of-the-art AI to instantly surface actionable coaching tips to help sales reps close more deals.

## Stack & Technologies

* **Backend**: FastAPI (Python 3.8+), Uvicorn, Google Gemini API via official `google-generativeai` SDK, Python-dotenv, Pydantic.
* **Frontend**: React (Vite), Tailwind CSS v4.
* **LLM Model**: Google Gemini 2.5 Flash (`gemini-2.5-flash`) utilizing structured JSON generation (`response_mime_type="application/json"`).

## Project Structure

```text
/
├── backend/
│   ├── main.py             # FastAPI backend implementation
│   ├── requirements.txt    # Python dependencies
│   └── .env.example        # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── App.jsx         # Main application controller
│   │   ├── App.css         # Minimal styling override
│   │   ├── index.css       # Global styles & Tailwind import
│   │   ├── main.jsx        # React DOM mount
│   │   └── components/
│   │       ├── TranscriptForm.jsx   # Input form for transcripts
│   │       └── SignalCard.jsx       # Card rendering individual signals
│   ├── index.html          # Main HTML structure
│   └── package.json        # Frontend NPM configurations
└── README.md               # Main instructions and setup documentation
```

## Setup Instructions

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create your local environment configuration file:
   ```bash
   cp .env.example .env
   ```
3. Open `.env` and set your real Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```
4. Install the backend dependencies:
   ```bash
   pip install -r requirements.txt
   ```
5. Run the FastAPI development server:
   ```bash
   uvicorn main:app --reload
   ```
   The API server will run at [http://localhost:8000](http://localhost:8000).

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   The web application will run at [http://localhost:5173](http://localhost:5173).

---

## Test Transcript Example

You can use the following test transcript to verify the application:

```text
Rep: Pricing is $499/seat/month.
Prospect: That seems steep. We pay under $200 currently.
Rep: If your team closes one extra deal per quarter, it pays for itself 10x.
Prospect: Send me a pricing deck and I'll get back to you.
```

### Expected Output Signals

* **objection**: "That seems steep. We pay under $200 currently." (Tip: Acknowledge the current cost structure, redirect conversation to overall ROI and value delivered.)
* **stall_tactic**: "Send me a pricing deck and I'll get back to you." (Tip: Keep the prospect engaged by scheduling a specific follow-up call rather than leaving it open-ended.)
