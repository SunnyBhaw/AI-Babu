# Babu MVP 🎙️🤖

Babu is a voice-first, highly responsive AI personal assistant built for the web. It features a fully dynamic, state-driven animated SVG avatar, real-time speech-to-text, conversational memory, and native browser text-to-speech output.

## Features

- **Voice-First Interaction:** Communicate seamlessly using only your voice. No typing required.
- **Dynamic Avatar:** A beautifully responsive SVG avatar that reacts to 4 distinct states: `idle`, `listening`, `processing`, and `speaking`.
- **Conversational AI:** Powered by OpenAI's `gpt-3.5-turbo` to provide friendly, natural, and context-aware responses.
- **Persistent Memory:** Conversations are tracked and stored via MongoDB, allowing Babu to remember the context of the current session.
- **Native Web Speech:** Leverages the browser's native Web Speech API for lightning-fast speech-to-text (STT) and text-to-speech (TTS) without heavy audio streaming overhead.

## Tech Stack

**Frontend:**
- React 19 + Vite
- Tailwind CSS v3
- Lucide React (Icons)
- Web Speech API

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- OpenAI Node SDK

## Prerequisites

Before running this project, you must have the following installed and configured:
1. **Node.js** (v18+)
2. **Google Chrome** (Highly recommended, as the Web Speech API is currently most stable in Chromium-based browsers)
3. **MongoDB Atlas Account** (For your Database connection string)
4. **OpenAI API Key** (For generating responses)

## Installation & Setup

This project is divided into two separate directories: `frontend` and `backend`.

### 1. Backend Setup

Open a terminal and navigate to the backend directory:
```bash
cd backend
npm install
```

Create a `.env` file in the root of the `backend` directory and add your credentials:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
OPENAI_API_KEY=sk-your-openai-api-key
```

Start the backend server:
```bash
node server.js
```
*The server will start on `http://localhost:5000`.*

### 2. Frontend Setup

Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
npm install
```

Start the Vite development server:
```bash
npm run dev
```
*The application will launch on `http://localhost:5173`.*

## Usage

1. Open the application in **Google Chrome**.
2. Grant the browser permission to access your microphone when prompted.
3. Click the microphone icon at the bottom of the screen to wake Babu up.
4. Speak your question or prompt naturally.
5. Watch the avatar shift into "processing" mode as it fetches the response from OpenAI, and then into "speaking" mode as it replies out loud!

## License
MIT License
