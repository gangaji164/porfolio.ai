import hmac
import logging
import os
import time
from collections import defaultdict, deque
from typing import Literal

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()
import rag  # noqa: E402  (after load_dotenv)

log = logging.getLogger("portfolio")
app = FastAPI(title="Portfolio AI")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",") if o.strip()],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

RATE_LIMIT = int(os.getenv("RATE_LIMIT_PER_MINUTE", "10"))
_hits: dict[str, deque] = defaultdict(deque)


def rate_limit(request: Request):
    ip = request.headers.get("x-forwarded-for", "").split(",")[0].strip() or (request.client.host if request.client else "unknown")
    now, q = time.time(), _hits[ip]
    while q and now - q[0] > 60:
        q.popleft()
    if len(q) >= RATE_LIMIT:
        raise HTTPException(429, "Too many messages. Please wait a minute and try again.")
    q.append(now)


class Turn(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(max_length=2000)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=500)
    history: list[Turn] = Field(default_factory=list, max_length=10)


class ChatResponse(BaseModel):
    answer: str
    sources: list[str]


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/chat", response_model=ChatResponse, dependencies=[Depends(rate_limit)])
def chat(req: ChatRequest):
    try:
        text, sources = rag.answer(req.message.strip(), [t.model_dump() for t in req.history])
    except Exception:
        log.exception("chat failed")
        raise HTTPException(502, "The assistant is temporarily unavailable. Please try again.")
    return ChatResponse(answer=text, sources=sources)


@app.post("/ingest")
def ingest(x_admin_secret: str = Header(default="")):
    secret = os.getenv("ADMIN_SECRET", "")
    if not secret:
        raise HTTPException(503, "ADMIN_SECRET is not configured.")
    if not hmac.compare_digest(x_admin_secret, secret):
        raise HTTPException(401, "Invalid admin secret.")
    try:
        return rag.ingest()
    except Exception:
        log.exception("ingest failed")
        raise HTTPException(500, "Ingestion failed. Check the server logs.")
