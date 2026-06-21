# Multilingual Conversational Content Generator - Backend

A production-ready FastAPI backend for generating multilingual conversational content with translation, cultural adaptation, and dynamic tone switching using LangChain and Groq API.

## Features

- 🌍 **Multilingual Support**: Accept input in any language and generate output in target language
- 🎭 **Dynamic Tone Switching**: 14 supported tones (formal, casual, friendly, sarcastic, funny, persuasive, academic, professional, empathetic, motivational, authoritative, minimalist, dramatic, storytelling)
- 🌐 **Cultural Adaptation**: Intelligent translation that adapts idioms, cultural references, and local expressions
- 💬 **Conversation Memory**: Session-based conversation history with intelligent context window management
- 🚀 **FastAPI**: Modern, fast, async API framework
- 🔗 **LangChain LCEL**: Latest LangChain patterns using LangChain Expression Language

## Project Structure

```
backend/
│
├── main.py                 # FastAPI application entry point
├── config.py              # Configuration and environment variables
├── requirements.txt       # Python dependencies
│
├── prompts/
│   ├── tone_prompts.py    # Detailed tone guidelines (14 tones)
│   └── system_prompt.py   # Translation and cultural adaptation prompts
│
├── services/
│   └── llm_service.py     # LLM service with LangChain LCEL chain
│
├── memory/
│   └── conversation_manager.py  # LCEL session store (InMemoryChatMessageHistory)
│
└── models/
    └── request_models.py  # Pydantic request/response models
```

## Setup Instructions

### 1. Prerequisites

- Python 3.10 or higher
- Groq API key (get one at https://console.groq.com/)

### 2. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.1-70b-versatile
API_HOST=0.0.0.0
API_PORT=8000
MAX_MEMORY_TOKENS=2000
```

### 4. Run the Application

#### Option A: Using Python directly

```bash
python main.py
```

#### Option B: Using uvicorn directly

```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

The API will be available at `http://localhost:8000`

## API Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### POST /chat

Generate conversational content with translation and tone control.

**Request Body:**
```json
{
  "session_id": "user-123-session-456",
  "message": "Hello, how are you?",
  "source_language": "en",
  "target_language": "es",
  "tone": "friendly"
}
```

**Response:**
```json
{
  "response": "¡Hola! Estoy muy bien, gracias por preguntar. ¿En qué puedo ayudarte hoy?"
}
```

**Parameters:**
- `session_id` (required): Unique identifier for conversation session
- `message` (required): User's input message
- `source_language` (optional): Source language code (e.g., "en", "es", "fr"). If not provided, will be auto-detected.
- `target_language` (required): Target language code for output
- `tone` (required): One of the supported tones (see `/tones` endpoint)

### GET /tones

Get list of all supported tones.

**Response:**
```json
{
  "supported_tones": ["formal", "casual", "friendly", "sarcastic", ...],
  "count": 14
}
```

### GET /health

Health check endpoint.

### GET /

Root endpoint with API information.

## Supported Tones

1. **formal** - Professional, respectful, complete sentences
2. **casual** - Conversational, relaxed, everyday language
3. **friendly** - Warm, welcoming, genuinely helpful
4. **sarcastic** - Ironic, dry wit, subtly mocking
5. **funny** - Humorous, witty, lighthearted
6. **persuasive** - Compelling, influential, creates urgency
7. **academic** - Scholarly, objective, evidence-based
8. **professional** - Business-focused, efficient, competent
9. **empathetic** - Understanding, compassionate, supportive
10. **motivational** - Inspiring, energizing, encouraging
11. **authoritative** - Commanding, expert, decisive
12. **minimalist** - Concise, essential, maximum efficiency
13. **dramatic** - Intense, vivid, emotionally impactful
14. **storytelling** - Narrative flow, descriptive, engaging

## Example Usage

### Using curl

```bash
curl -X POST "http://localhost:8000/chat" \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": "test-session-1",
    "message": "Tell me about artificial intelligence",
    "source_language": "en",
    "target_language": "es",
    "tone": "academic"
  }'
```

### Using Python requests

```python
import requests

response = requests.post(
    "http://localhost:8000/chat",
    json={
        "session_id": "test-session-1",
        "message": "Hello, how are you?",
        "source_language": "en",
        "target_language": "fr",
        "tone": "friendly"
    }
)

print(response.json())
```

## Architecture Decisions

### LangChain LCEL
- Uses LangChain Expression Language (LCEL) for chain composition
- Modern, type-safe, and efficient
- Avoids deprecated chain patterns

### RunnableWithMessageHistory (LCEL)
- Session-based chat memory via `RunnableWithMessageHistory`
- `InMemoryChatMessageHistory` per session; `session_id` from request
- No legacy memory classes; compatible with LangChain 0.2.x

### Modular Structure
- Clear separation of concerns
- Easy to extend and maintain
- Production-ready architecture

### Cultural Adaptation
- Not just translation, but cultural localization
- Adapts idioms, currency, cultural references
- Maintains emotional tone and meaning

## Error Handling

The API returns appropriate HTTP status codes:
- `200`: Success
- `400`: Bad Request (invalid tone, missing required fields)
- `500`: Internal Server Error

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `GROQ_API_KEY` | Groq API key (required) | - |
| `GROQ_MODEL` | Groq model to use | `llama-3.1-70b-versatile` |
| `API_HOST` | API server host | `0.0.0.0` |
| `API_PORT` | API server port | `8000` |
| `MAX_MEMORY_TOKENS` | Max tokens before summarization | `2000` |

**Note:** Popular Groq models include:
- `llama-3.1-70b-versatile` (default, recommended)
- `llama-3.1-8b-instant` (faster, smaller)
- `mixtral-8x7b-32768` (long context)
- `gemma2-9b-it` (alternative option)

## Notes

- This is a **backend-only** implementation. No frontend is included.
- Session-based memory: Each `session_id` maintains independent conversation history
- The system auto-detects source language if not specified
- All responses are generated in the target language with cultural adaptation

## License

This project is part of a GENAI course assignment.
