"""
Language code to full name mapping for system prompts.
Ensures LLM receives clear language names instead of codes.
"""

LANGUAGE_MAP = {
    "en": "English",
    "es": "Spanish",
    "fr": "French",
    "de": "German",
    "it": "Italian",
    "pt": "Portuguese",
    "ja": "Japanese",
    "ko": "Korean",
    "zh": "Chinese",
    "hi": "Hindi",
    "ar": "Arabic",
    "ru": "Russian",
    "nl": "Dutch",
    "pl": "Polish",
    "tr": "Turkish",
}


def get_language_name(code: str) -> str:
    """
    Convert language code to full language name.
    
    Args:
        code: Language code (e.g., "en", "es", "fr")
        
    Returns:
        Full language name (e.g., "English", "Spanish", "French")
        Falls back to code if not found
    """
    return LANGUAGE_MAP.get(code.lower(), code.capitalize())


def get_source_language_name(code: str | None) -> str:
    """
    Convert source language code to name, handling None/auto-detect.
    
    Args:
        code: Language code or None for auto-detect
        
    Returns:
        Language name or "auto-detected"
    """
    if not code:
        return "auto-detected"
    return get_language_name(code)
