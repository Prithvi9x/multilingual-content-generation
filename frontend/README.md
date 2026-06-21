# Multilingual Content Generator — Frontend

Premium UI for the Multilingual Conversational Content Generator. Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and ShadCN-style components.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **Zustand** (state + persistence)
- **React Hook Form**
- **Axios**
- **Lucide Icons**
- **React Markdown** (assistant messages)

## Setup

### 1. Install dependencies

```bash
cd frontend
npm install
```

### 2. Environment

Create `.env.local` in the `frontend` folder:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

If the backend runs on another host/port, set `NEXT_PUBLIC_API_URL` accordingly.

### 3. Run the backend

From the project root, start the API (see `backend/README.md`):

```bash
cd backend
# set GROQ_API_KEY in .env
python main.py
```

### 4. Run the frontend

```bash
cd frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- **Split layout**: Left control panel (glassmorphism), right conversation area
- **Source / target language**: Dropdowns with flag badges
- **Tone selector**: 14 tones as icon cards with hover preview
- **Cultural adaptation**: Toggle with tooltip
- **Session**: Persisted in localStorage; reset starts a new session
- **Messages**: User vs assistant cards, copy, regenerate, timestamps, tone badge
- **Responsive**: Desktop sidebar; mobile sliding drawer
- **Animations**: Page load, tone switch notice, typing indicator, hover states

## Project structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   └── label.tsx
│   │   ├── ControlPanel.tsx
│   │   ├── Conversation.tsx
│   │   ├── MessageCard.tsx
│   │   └── ChatInput.tsx
│   ├── constants/
│   │   ├── languages.ts
│   │   └── tones.ts
│   ├── lib/
│   │   ├── api.ts
│   │   └── utils.ts
│   ├── store/
│   │   └── useChatStore.ts
│   └── types/
│       └── index.ts
├── package.json
├── tailwind.config.ts
└── next.config.js
```

## API contract

The app calls:

- **POST** `{NEXT_PUBLIC_API_URL}/chat`

Body:

```json
{
  "session_id": "string",
  "message": "string",
  "source_language": "string | null",
  "target_language": "string",
  "tone": "string"
}
```

Response:

```json
{
  "response": "string"
}
```

## Build

```bash
npm run build
npm run start
```

## Lint

```bash
npm run lint
```
