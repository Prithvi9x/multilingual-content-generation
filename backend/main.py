"""
FastAPI application for Multilingual Conversational Content Generator.
Main entry point for the backend API.
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import config
from models.request_models import ChatRequest, ChatResponse
from services.llm_service import initialize_llm_service, get_llm_service
from prompts.tone_prompts import get_all_supported_tones

@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Manage application lifespan: validate config and initialize services on startup.
    """
    try:
        config.settings.validate()
        print("Configuration validated successfully")
    except ValueError as e:
        print(f"Configuration error: {e}")
        raise
    
    initialize_llm_service()
    print("LLM service initialized")
    
    yield
    
    print("Shutting down...")

app = FastAPI(
    title="Multilingual Conversational Content Generator",
    description="API for generating multilingual conversational content with "
                "translation, cultural adaptation, and dynamic tone switching.",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    """Root endpoint with API information."""
    return {
        "message": "Multilingual Conversational Content Generator API",
        "version": "1.0.0",
        "endpoints": {
            "chat": "/chat",
            "health": "/health",
            "tones": "/tones"
        }
    }


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}


@app.get("/tones", response_model=dict)
async def get_supported_tones():
    """
    Get list of all supported tones.
    
    Returns:
        Dictionary with list of supported tone identifiers
    """
    tones = get_all_supported_tones()
    return {
        "supported_tones": tones,
        "count": len(tones)
    }


@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest) -> ChatResponse:
    """
    Main chat endpoint for generating multilingual conversational content.
    
    Args:
        request: ChatRequest with session_id, message, languages, and tone
        
    Returns:
        ChatResponse with generated content
        
    Raises:
        HTTPException: For validation errors or service failures
    """
    try:
        llm_service = get_llm_service()
        
        response_text = llm_service.generate_response(
            session_id=request.session_id,
            user_message=request.message,
            source_language=request.source_language,
            target_language=request.target_language,
            tone=request.tone
        )
        
        return ChatResponse(response=response_text)
        
    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )


if __name__ == "__main__":
    import uvicorn
    
    uvicorn.run(
        "main:app",
        host=config.settings.API_HOST,
        port=config.settings.API_PORT,
        reload=True  
    )
