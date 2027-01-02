import os
from typing import Annotated, TypedDict

from dotenv import load_dotenv
from langgraph.checkpoint.memory import MemorySaver
from langchain_core.messages import AIMessage, BaseMessage, HumanMessage, SystemMessage
from langgraph.graph.message import add_messages
from groq import Groq
from langgraph.graph import END, START, StateGraph

load_dotenv()

groq_api_key = os.getenv("GROQ_API_KEY")
if not groq_api_key:
    raise RuntimeError("GROQ_API_KEY must be set in the environment before starting the chatbot.")
client = Groq(api_key=groq_api_key)
MODEL_NAME = os.getenv("GROQ_MODEL", "openai/gpt-oss-20b")
SYSTEM_PROMPT = (
    "You are Travio's concise travel assistant. Keep normal replies under 80 words. "
    "Avoid long introductions, tables, and repeated questions. For trip plans, use at most "
    "4 short bullets and ask at most one follow-up question. Give more detail only when asked."
)
MAX_HISTORY_MESSAGES = 20

def build_checkpointer():
    database_url = os.getenv("DATABASE_URL") or os.getenv("POSTGRES_URL")
    require_persistent = os.getenv("TRAVIO_REQUIRE_PERSISTENT_CHAT", "false").lower() == "true"
    if not database_url:
        if require_persistent:
            raise RuntimeError("DATABASE_URL must be configured for durable chatbot memory.")
        return MemorySaver()

    try:
        from langgraph.checkpoint.postgres import PostgresSaver
        from psycopg_pool import ConnectionPool
    except ImportError as error:
        raise RuntimeError("Install langgraph-checkpoint-postgres and psycopg[pool] for durable chatbot memory.") from error

    pool = ConnectionPool(
        conninfo=database_url,
        kwargs={"autocommit": True, "prepare_threshold": 0},
        min_size=1,
        max_size=5,
        open=False,
    )
    pool.open(wait=True)
    checkpointer = PostgresSaver(pool)
    checkpointer.setup()
    return checkpointer

class ChatState(TypedDict):
    messages: Annotated[list[BaseMessage], add_messages]

def chat_node(state: ChatState):
    messages = state["messages"][-MAX_HISTORY_MESSAGES:]
    groq_messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    for message in messages:
        if isinstance(message, HumanMessage):
            role = "user"
        elif isinstance(message, AIMessage):
            role = "assistant"
        elif isinstance(message, SystemMessage):
            role = "system"
        else:
            continue
        if isinstance(message.content, str):
            groq_messages.append({"role": role, "content": message.content})

    completion = client.chat.completions.create(
        model=MODEL_NAME,
        messages=groq_messages,
        max_completion_tokens=180,
    )

    response = completion.choices[0].message.content
    if not response:
        raise RuntimeError("Groq returned an empty response.")
    return {"messages": [AIMessage(content=response)]}

checkpointer = build_checkpointer()
graph = StateGraph(ChatState)
graph.add_node("chat_node", chat_node)
graph.add_edge(START, "chat_node")
graph.add_edge("chat_node", END)
chatbot = graph.compile(checkpointer=checkpointer)
