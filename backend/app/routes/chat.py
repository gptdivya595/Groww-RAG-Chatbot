from fastapi import APIRouter

from app.models.schemas import ChatRequest, ChatResponse
from app.services.knowledge_base import answer_question, knowledge_base

router = APIRouter(prefix="/api", tags=["chat"])


@router.post("/chat", response_model=ChatResponse)
def chat(payload: ChatRequest) -> ChatResponse:
    return answer_question(payload.question)


@router.get("/sources")
def sources() -> dict:
    return {"items": knowledge_base.source_index}
