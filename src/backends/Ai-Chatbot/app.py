from flask import Flask, request, jsonify
from langchain_core.messages import HumanMessage
from langgraph_backend import chatbot

app = Flask(__name__)

@app.route("/get", methods=["POST"])
def get_bot_response():
    user_input = request.json["msg"]
    response = chatbot.invoke(
        {"messages": [HumanMessage(content=user_input)]},
        config={"configurable": {"thread_id": "1"}}
    )
    return jsonify({"reply": response["messages"][-1].content})

if __name__ == "__main__":
    app.run(port=5000)
