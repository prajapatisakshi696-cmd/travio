# Travio AI Chatbot

This folder contains the existing Flask endpoint for the Travio website and a separate command-line chatbot (`chatbot.py`). The CLI keeps its own conversation state in memory for the lifetime of the process.

## Setup

Use Python 3.10 or newer. From this folder, create and activate a virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Put `GROQ_API_KEY` in a local `.env` file at the workspace or repository root, or set it in the terminal. The Python code loads `.env` automatically. Do not put the real key in source code or commit it:

```powershell
$env:GROQ_API_KEY = "your-groq-api-key"
```

The default model is `openai/gpt-oss-20b`. Groq deprecated `llama-3.1-8b-instant` on August 16, 2026. To choose another Groq chat model supported by your account, set `GROQ_MODEL` before starting the script:

```powershell
$env:GROQ_MODEL = "openai/gpt-oss-20b"
python chatbot.py
```

On macOS/Linux, set the variables with `export GROQ_API_KEY="your-groq-api-key"` and, optionally, `export GROQ_MODEL="openai/gpt-oss-20b"`.

## Try conversation memory

1. Start the chatbot and enter `My name is Ravi`.
2. Then enter `What's my name?`.
3. The assistant should answer `Ravi`, because both turns are stored under the CLI's fixed `user-1` thread while the process is running.
4. Enter `exit` or `quit` to stop.

Memory is held by LangGraph's in-memory `MemorySaver`; it is not saved after the process exits.

## Run the web API

`app.py` is the Flask endpoint used by the Travio website, and `langgraph_backend.py` contains its graph. Start it separately with `python app.py`; in another terminal, start Next.js with `npm run dev`. Locally, the Next.js API calls `http://127.0.0.1:5000`. For Vercel, deploy the Flask service using the repository's `render.yaml`, set `GROQ_API_KEY` on that service, and set `CHATBOT_BACKEND_URL` in Vercel to the Render service base URL. Your computer's `.env` file is not copied to either host. The API waits up to 55 seconds by default; optionally set `CHATBOT_TIMEOUT_MS`.
