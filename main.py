from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
from ai_service import ask_ai
import json

app = FastAPI()

# Serve the web folder
app.mount("/web", StaticFiles(directory="web"), name="web")

# Load chatbot data
with open("data.json", "r") as file:
    data = json.load(file)


class ChatRequest(BaseModel):
    message: str


# Open chatbot in browser
@app.get("/")
def home():
    return FileResponse("web/index.html")


# Chat API
@app.post("/chat")
def chat(request: ChatRequest):

    user_question = request.message.lower().strip()

    # Search local data first
    for item in data:
        if item["question"].lower().strip() == user_question:
            return {"answer": item["answer"]}

    # If not found, ask Groq AI
    ai_answer = ask_ai(request.message)

    return {"answer": ai_answer}