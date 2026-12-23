from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class AIQuery(BaseModel):
    query: str


@router.post("/chat")
def ai_chat(query: AIQuery):
    answer = (
        "SMARTCHILD AI is ready to assist. Based on the adoption workflow, "
        "I recommend reviewing the applicant profile, required documents, and eligibility checklist before submission. "
        "For a live deployment, connect this endpoint to an LLM or RAG backend."
    )
    return {"response": answer, "query": query.query}
