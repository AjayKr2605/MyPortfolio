# Ajay Kumar — AI-Powered MERN Portfolio

A starter full-stack portfolio built with React + Vite, Express, MongoDB, and an optional AI chatbot.

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas connection string
- OpenAI API key (optional; chatbot returns a helpful setup message without it)

## Project structure
```text
ajay-ai-portfolio/
  frontend/   React + Vite portfolio
  backend/    Express API, MongoDB contact form, AI chat endpoint
```

## 1. Configure the backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and update the values:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ajay_portfolio
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
CLIENT_URL=http://localhost:5173
```
Start the API:
```bash
npm run dev
```
The API runs at `http://localhost:5000`.

## 2. Configure the frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

## 3. Add your real details
Update `frontend/src/data/profile.js` with your preferred bio, links, skills, and project URLs. Replace the sample project image gradients with screenshots when you have them. The contact form saves messages to MongoDB.

## AI chatbot
The chatbot sends messages to `POST /api/ai/chat`. Add `OPENAI_API_KEY` to the backend `.env` to enable AI responses. The key stays on the server and is never sent to the browser. The backend prompt uses the portfolio profile data in `backend/data/profile.js`; keep that file accurate and do not claim skills or experience you do not have.

## Important
- This is a starter project, not a deployed website.
- Never commit `.env` or expose API keys in frontend code.
- Add rate limiting, spam protection, validation, and production logging before public deployment.
