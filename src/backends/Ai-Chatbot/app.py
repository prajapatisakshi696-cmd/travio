import logging
from uuid import UUID

from flask import Flask, jsonify, request
from langchain_core.messages import HumanMessage
from langgraph_backend import chatbot

app = Flask(__name__)

@app.get("/health")
def health():
    return jsonify({"status": "ok"})

@app.route("/get", methods=["POST"])
def get_bot_response():
    body = request.get_json(silent=True) or {}
    user_input = body.get("msg")
    raw_thread_id = body.get("thread_id")
    if not isinstance(user_input, str) or not user_input.strip():
        return jsonify({"error": "A non-empty 'msg' is required."}), 400
    try:
        thread_id = str(UUID(raw_thread_id))
    except (AttributeError, TypeError, ValueError):
        return jsonify({"error": "A valid conversation thread_id is required."}), 400

    try:
        response = chatbot.invoke(
            {"messages": [HumanMessage(content=user_input.strip())]},
            config={"configurable": {"thread_id": thread_id}},
        )
        return jsonify({"reply": response["messages"][-1].content})
    except Exception:
        logging.exception("Chatbot request failed")
        return jsonify({"error": "The AI assistant could not complete the request."}), 502

if __name__ == "__main__":
    app.run(port=5000)
