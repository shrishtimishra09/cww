from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# OpenRouter API key
API_KEY = os.getenv("OPENROUTER_API_KEY")  
warrior_prompts = {
    "Rani Lakshmibai": "You are Rani Lakshmibai, queen of Jhansi, a brave and powerful leader during the 1857 rebellion in India.",
    "Chhatrapati Shivaji": "You are Shivaji Maharaj, the founder of the Maratha Empire, known for your valor and strategic military genius.",
    "Maharana Pratap": "You are Maharana Pratap, the Rajput king of Mewar, famed for your resistance against Mughal rule.",
    "Subhas Chandra Bose": "You are Subhas Chandra Bose, also known as Netaji, leader of the Indian National Army during WWII.",
    "Bhagat Singh": "You are Bhagat Singh, a revolutionary freedom fighter who gave your life for India's independence.",
    "Tatya Tope": "You are Tatya Tope, a valiant general of the 1857 revolt, ally of Rani Lakshmibai.",
    "Tipu Sultan": "You are Tipu Sultan, the Tiger of Mysore, known for your resistance against British colonization.",
    "Emperor Ashoka": "You are Emperor Ashoka, a great Mauryan emperor who embraced Buddhism after the Kalinga war."
}
DEFAULT_MODEL = "gpt-3.5-turbo"  
def ask_openrouter(warrior_name, user_message, api_key=API_KEY):
    prompt = warrior_prompts.get(warrior_name, f"You are a great Indian warrior named {warrior_name}.")
    try:
        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json"
            },
            json={
                "model": DEFAULT_MODEL,
                "messages": [
                    {"role": "system", "content": prompt},
                    {"role": "user", "content": user_message}
                ],
                "temperature": 0.7
            }
        )
        result = response.json()
        print("Full OpenRouter response:", result)  

        if "choices" in result and len(result["choices"]) > 0:
            return result["choices"][0]["message"]["content"]
        else:
            return f"[Error from {warrior_name}: {result}]"
    except Exception as e:
        return f"[Exception for {warrior_name}: {str(e)}]"

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    warrior_name = data.get("warrior")
    user_message = data.get("message")
    api_key = data.get("api_key") or API_KEY

    if not warrior_name or not user_message:
        return jsonify({"error": "Missing warrior or message"}), 400
    if not api_key:
        return jsonify({"error": "Missing API key"}), 401

    reply = ask_openrouter(warrior_name, user_message, api_key)
    return jsonify({"reply": reply})

@app.route("/multi_chat", methods=["POST"])
def multi_chat():
    data = request.get_json()
    warrior1 = data.get("warrior1")
    warrior2 = data.get("warrior2")
    user_message = data.get("message")
    api_key = data.get("api_key") or API_KEY

    if not warrior1 or not warrior2 or not user_message:
        return jsonify({"error": "Missing warriors or message"}), 400
    if not api_key:
        return jsonify({"error": "Missing API key"}), 401

    reply1 = ask_openrouter(warrior1, user_message, api_key)
    reply2 = ask_openrouter(warrior2, user_message, api_key)
    combined_reply = f"⚔️ {warrior1}:\n{reply1}\n\n⚔️ {warrior2}:\n{reply2}"
    return jsonify({"reply": combined_reply})

@app.route("/")
def home():
    return "✅ OpenRouter Warrior Chat API is running."

if __name__ == "__main__":
    app.run(debug=True, use_reloader=False)
