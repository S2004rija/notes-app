from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import uuid
import json
import os
import openai

app = Flask(__name__)
CORS(app)
openai.api_key = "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"

DATA_FILE = 'notes.json'

# Load notes from file
def load_notes():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r') as f:
            return json.load(f)
    return []

# Save notes to file
def save_notes(notes):
    with open(DATA_FILE, 'w') as f:
        json.dump(notes, f, indent=4)

# Load notes at startup
notes = load_notes()

@app.route('/notes', methods=['GET'])
def get_notes():
    return jsonify(notes)

@app.route('/notes', methods=['POST'])
def add_note():
    data = request.get_json()
    new_note = {
        'id': str(uuid.uuid4()),
        'text': data['text'],
        'created_at': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
        'updated_at': None
    }
    notes.append(new_note)
    save_notes(notes)
    return jsonify(new_note), 201

@app.route('/notes/<note_id>', methods=['DELETE'])
def delete_note(note_id):
    global notes
    notes = [note for note in notes if note['id'] != note_id]
    save_notes(notes)
    return '', 204

@app.route('/notes/<note_id>', methods=['PUT'])
def update_note(note_id):
    data = request.get_json()
    for note in notes:
        if note['id'] == note_id:
            note['text'] = data['text']
            note['updated_at'] = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            save_notes(notes)
            return jsonify(note)
    return jsonify({'error': 'Note not found'}), 404

@app.route('/notes', methods=['DELETE'])
def delete_all_notes():
    global notes
    notes = []
    save_notes(notes)
    return jsonify({"message": "All notes deleted"}), 200

@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json()
    message = data.get("message", "")

    try:
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",  # or gpt-4 if available
            messages=[{"role": "user", "content": message}],
            temperature=0.7,
        )

        reply = response.choices[0].message.content
        return jsonify({"reply": reply})
    except Exception as e:
        print("Chatbot error:", e)
        return jsonify({"reply": "Sorry, something went wrong."}), 500



if __name__ == '__main__':
    app.run(debug=True)
