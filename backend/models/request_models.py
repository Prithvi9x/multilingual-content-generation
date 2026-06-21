"""
Pydantic models for API request and response validation.
"""
from pydantic import BaseModel, Field, field_validator
from typing import Optional
from prompts.tone_prompts import get_all_supported_tones


class ChatRequest(BaseModel):
    """
    Request model for chat endpoint.
    Validates input parameters for conversation generation.
    """
    session_id: str = Field(
        ...,
        description="Unique identifier for the conversation session",
        min_length=1
    )
    message: str = Field(
        ...,
        description="User's message/input",
        min_length=1
    )
    source_language: Optional[str] = Field(
        None,
        description="Source language of the input (e.g., 'en', 'es', 'fr'). "
                    "If not provided, will be auto-detected."
    )
    target_language: str = Field(
        ...,
        description="Target language for the output (e.g., 'en', 'es', 'fr')",
        min_length=2
    )
    tone: str = Field(
        ...,
        description="Tone/style for the response. Must be one of the supported tones."
    )
    
    @field_validator('tone')
    @classmethod
    def validate_tone(cls, v: str) -> str:
        """
        Validate that the tone is one of the supported tones.
        
        Args:
            v: Tone string to validate
            
        Returns:
            Validated tone string (lowercased)
            
        Raises:
            ValueError: If tone is not supported
        """
        tone_lower = v.lower().strip()
        supported_tones = get_all_supported_tones()
        
        if tone_lower not in supported_tones:
            valid_tones_str = ", ".join(supported_tones)
            raise ValueError(
                f"Invalid tone '{v}'. Supported tones are: {valid_tones_str}"
            )
        
        return tone_lower
    
    class Config:
        """Pydantic configuration."""
        json_schema_extra = {
            "example": {
                "session_id": "user-123-session-456",
                "message": "Hello, how are you?",
                "source_language": "en",
                "target_language": "es",
                "tone": "friendly"
            }
        }


class ChatResponse(BaseModel):
    """
    Response model for chat endpoint.
    """
    response: str = Field(
        ...,
        description="Generated response in the target language with specified tone"
    )
    
    class Config:
        """Pydantic configuration."""
        json_schema_extra = {
            "example": {
                "response": "¡Hola! Estoy muy bien, gracias por preguntar. "
                           "¿En qué puedo ayudarte hoy?"
            }
        }


class ErrorResponse(BaseModel):
    """
    Error response model for API errors.
    """
    error: str = Field(..., description="Error message")
    detail: Optional[str] = Field(None, description="Additional error details")
    
    class Config:
        """Pydantic configuration."""
        json_schema_extra = {
            "example": {
                "error": "Invalid tone specified",
                "detail": "Tone 'invalid_tone' is not supported. "
                         "Supported tones are: formal, casual, friendly, ..."
            }
        }
