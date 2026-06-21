"""
Session-based chat history store for LCEL RunnableWithMessageHistory.
Uses langchain_core.chat_history.InMemoryChatMessageHistory.
No legacy memory (ConversationBufferMemory, etc.) is used.
"""
from typing import Dict
from langchain_core.chat_history import BaseChatMessageHistory, InMemoryChatMessageHistory

store: Dict[str, BaseChatMessageHistory] = {}


def get_session_history(session_id: str) -> BaseChatMessageHistory:
    """
    Return chat message history for the given session_id.
    Creates a new InMemoryChatMessageHistory if the session does not exist.
    Used by RunnableWithMessageHistory (configurable session_id).

    Args:
        session_id: Unique identifier for the conversation session.

    Returns:
        BaseChatMessageHistory instance for the session.
    """
    if session_id not in store:
        store[session_id] = InMemoryChatMessageHistory()
    return store[session_id]


def clear_session(session_id: str) -> None:
    """
    Clear conversation history for a specific session.

    Args:
        session_id: Session identifier to clear.
    """
    if session_id in store:
        store[session_id].clear()
