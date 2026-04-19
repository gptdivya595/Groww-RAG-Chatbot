from typing import Literal

from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    question: str = Field(min_length=3, max_length=500)


class ChatResponse(BaseModel):
    status: Literal["answer", "refusal", "needs_scope"]
    answer: str
    source_label: str
    source_url: str
    last_updated_from_sources: str

