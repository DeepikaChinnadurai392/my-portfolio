from flask import Flask
from flask_cors import CORS

app = Flask(__name__)

CORS(app)
import os
import re
from flask import Flask, request, jsonify
from portfolio_data import portfolio

app = Flask(__name__)
CORS(app)

# Checked top to bottom, first match wins. "about" is last so specific topics win.
ROUTES = [
    (["why hire", "hire you", "why should"], "whyhire"),
    (["available", "availability", "open to work", "hiring", "job", "relocat", "remote"], "availability"),
    (["resume", "cv"], "resume"),
    (["contact", "email", "github", "linkedin", "reach"], "contact"),
    (["certificate", "certification"], "certifications"),
    (["walletwave", "wallet"], "project_walletwave"),
    (["complaint", "pharma"], "project_complaint"),
    (["technova"], "project_technova"),
    (["internship clone", "virtual internship"], "project_viclone"),
    (["text analyzer", "analyzer"], "project_textanalyzer"),
    (["booking"], "project_booking"),
    (["ai portfolio", "this portfolio"], "project_aiportfolio"),
    (["loan"], "project_loan"),
    (["internship"], "internship"),
    (["freelance"], "freelance"),
    (["experience", "work history"], "experience"),
    (["education", "college", "mca", "degree", "qualification", "undergraduate", "university", "percentage", "marks", "periyar", "anna university"], "education"),
    (["skill", "technolog", "tech stack", "programming"], "skills"),
    (["project", "portfolio"], "projects"),
    (["career", "goal", "objective"], "career"),
    (["strength"], "strengths"),
    (["future"], "future"),
    (["hobby", "hobbies", "interest"], "hobbies"),
    (["about", "introduce", "yourself", "who are you", "tell me"], "about"),
]

HELP = (
    "Hi! I'm Deepika's AI Assistant.\n\nYou can ask me about:\n"
    "• Skills  • Projects  • Experience  • Internship\n"
    "• Education  • Certifications  • Career Goal\n"
    "• Strengths  • Hobbies  • Future Goals\n"
    "• Resume  • Contact Information"
)


def matches(message, tokens, words):
    for w in words:
        if " " in w:
            if w in message:
                return True
        elif any(t.startswith(w) for t in tokens):
            return True
    return False


@app.route("/")
def home():
    return "AI Portfolio Assistant Backend Running"


@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).lower().strip()
    tokens = re.findall(r"[a-z']+", message)

    reply = HELP
    for words, key in ROUTES:
        if matches(message, tokens, words):
            reply = portfolio.get(key, "Information not available.")
            break

    return jsonify({"reply": reply.strip()})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))