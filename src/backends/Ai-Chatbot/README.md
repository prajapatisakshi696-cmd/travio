# Travio AI Chatbot

This folder contains the existing Flask endpoint for the Travio website and a separate command-line chatbot (`chatbot.py`). The CLI keeps its own conversation state in memory for the lifetime of the process.

## Setup

Use Python 3.10 or newer. From this folder, create and activate a virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Set your Groq API key in the terminal. Do not put the real key in source code or commit it:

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

`app.py` is the existing Flask endpoint used by the Travio website, and `langgraph_backend.py` contains its graph. Start it separately with `python app.py`; the Next.js API forwards chat requests to `http://127.0.0.1:5000/get` when that local Flask service is running. The standalone CLI has its own graph in `chatbot.py`, so its in-memory session is separate from the website chat.
