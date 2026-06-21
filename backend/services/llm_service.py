"""
LLM service using LangChain 0.2.x LCEL and RunnableWithMessageHistory.
No legacy memory or LLMChain; pure LCEL composition.
"""
from typing import Any
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.runnables.history import RunnableWithMessageHistory
from langchain_core.output_parsers import StrOutputParser
from langchain_groq import ChatGroq
import config
from prompts.system_prompt import build_system_prompt
from prompts.tone_prompts import get_tone_instruction
from memory.conversation_manager import get_session_history


class LLMService:
    """
    Manages LLM interactions with LCEL and RunnableWithMessageHistory.
    Chain: prompt | llm | StrOutputParser, wrapped with session history.
    """

    def __init__(self) -> None:
        self.llm = ChatGroq(
            model=config.settings.GROQ_MODEL,
            temperature=0.7,
            groq_api_key=config.settings.GROQ_API_KEY,
        )
        self.output_parser = StrOutputParser()

    def build_chain(
        self,
        source_language: str | None,
        target_language: str,
        tone: str,
    ) -> Any:
        """
        Build LCEL chain and wrap with RunnableWithMessageHistory.
        Uses input_messages_key="input" and history_messages_key="history".
        """
        tone_instruction = get_tone_instruction(tone)
        system_prompt_text = build_system_prompt(
            source_language=source_language,
            target_language=target_language,
            tone_instruction=tone_instruction,
        )
        prompt = ChatPromptTemplate.from_messages([
            ("system", system_prompt_text),
            MessagesPlaceholder(variable_name="history"),
            ("human", "{input}"),
        ])
        chain = prompt | self.llm | self.output_parser

        with_history = RunnableWithMessageHistory(
            chain,
            get_session_history,
            input_messages_key="input",
            history_messages_key="history",
        )
        return with_history

    def generate_response(
        self,
        session_id: str,
        user_message: str,
        source_language: str | None,
        target_language: str,
        tone: str,
    ) -> str:
        """
        Invoke chain with session-based history via config.
        """
        with_history = self.build_chain(
            source_language=source_language,
            target_language=target_language,
            tone=tone,
        )
        return with_history.invoke(
            {"input": user_message},
            config={"configurable": {"session_id": session_id}},
        )


llm_service: LLMService | None = None


def initialize_llm_service() -> LLMService:
    global llm_service
    llm_service = LLMService()
    return llm_service


def get_llm_service() -> LLMService:
    if llm_service is None:
        raise RuntimeError(
            "LLMService has not been initialized. Call initialize_llm_service() first."
        )
    return llm_service
