# Portfolio AI

Stage 1: frontend (done). Next: FastAPI backend, Pinecone + embeddings, RAG wiring, deploy.

## Run the frontend
    cd frontend
    cp .env.example .env
    npm install
    npm run dev

Edit `frontend/src/data/portfolio.js` for your content. The chatbot calls `POST {VITE_API_URL}/chat` with `{message, history}` and expects `{answer, sources}`. Until the backend exists, it shows an error message.
