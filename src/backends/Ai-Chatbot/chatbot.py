"""Run a multi-turn Groq chatbot in the terminal."""

import logging
import os
from typing import Annotated, TypedDict

from dotenv import load_dotenv
from groq import Groq
from langchain_core.messages import AIMessage, BaseMessage, HumanMessage, SystemMessage
from langgraph.checkpoint.memory import MemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.graph.message import add_messages

load_dotenv()

MODEL_NAME = os.getenv("GROQ_MODEL", "openai/gpt-oss-20b")
SYSTEM_PROMPT = (
    "You are a helpful, concise assistant. Keep normal replies under 80 words. "
    "Avoid long introductions and tables. Give more detail only when asked."
)
MAX_HISTORY_MESSAGES = 20
THREAD_ID = "user-1"

logging.basicConfig(level=logging.ERROR)
logger = logging.getLogger(__name__)

groq_api_key = os.getenv("GROQ_API_KEY")
if not groq_api_key:
    raise RuntimeError(
        "GROQ_API_KEY is missing. Set it in your environment before starting the chatbot."
    )

client = Groq(api_key=groq_api_key)


class ChatState(TypedDict):
    """The messages stored and updated by the graph."""

    messages: Annotated[list[BaseMessage], add_messages]


def to_groq_message(message: BaseMessage) -> dict[str, str]:
    """Convert a LangChain message into Groq's chat-completion format."""
    if isinstance(message, HumanMessage):
        role = "user"
    elif isinstance(message, AIMessage):
        role = "assistant"
    elif isinstance(message, SystemMessage):
        role = "system"
    else:
        raise TypeError(f"Unsupported message type: {type(message).__name__}")

    if not isinstance(message.content, str):
        raise TypeError("This CLI supports text messages only.")

    return {"role": role, "content": message.content}


def chat_node(state: ChatState) -> dict[str, list[AIMessage]]:
    """Send recent conversation history to Groq and add its response."""
    recent_messages = state["messages"][-MAX_HISTORY_MESSAGES:]
    groq_messages = [
        {"role": "system", "content": SYSTEM_PROMPT},
        *(to_groq_message(message) for message in recent_messages),
    ]

    try:
        completion = client.chat.completions.create(
            model=MODEL_NAME,
            messages=groq_messages,
            max_completion_tokens=300,
        )
        reply = completion.choices[0].message.content
        if not reply:
            raise ValueError("Groq returned an empty response.")
        return {"messages": [AIMessage(content=reply)]}
    except Exception:
        logger.exception("Groq chat request failed")
        return {
            "messages": [
                AIMessage(
                    content="Sorry, I couldn't reach the AI service. "
                    "Please check your connection and try again."
                )
            ]
        }


builder = StateGraph(ChatState)
builder.add_node("chat_node", chat_node)
builder.add_edge(START, "chat_node")
builder.add_edge("chat_node", END)

chatbot = builder.compile(checkpointer=MemorySaver())


def run_cli() -> None:
    """Read messages until the user asks to exit."""
    config = {"configurable": {"thread_id": THREAD_ID}}
    print(f"Chatbot ready ({MODEL_NAME}). Type 'exit' or 'quit' to stop.")

    while True:
        try:
            user_input = input("You: ").strip()
        except (EOFError, KeyboardInterrupt):
            print("\nGoodbye!")
            break

        if user_input.lower() in {"exit", "quit"}:
            print("Goodbye!")
            break
        if not user_input:
            continue

        result = chatbot.invoke(
            {"messages": [HumanMessage(content=user_input)]},
            config=config,
        )
        print(f"Assistant: {result['messages'][-1].content}")


if __name__ == "__main__":
    run_cli()
