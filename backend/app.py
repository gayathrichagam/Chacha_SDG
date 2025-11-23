from flask import Flask, request, jsonify
from retriever import ThematicRetriever
from story_generator import ChachaStoryTeller
from flask_cors import CORS
import os
import faiss

app = Flask(__name__)
CORS(app)

storyteller = ChachaStoryTeller()

# Cache only for used SDG retrievers
retriever_cache = {}

def get_retriever(sdg_key, data_dir="data", index_dir="embeddings"):
    if sdg_key in retriever_cache:
        return retriever_cache[sdg_key]
    
    txt_path = os.path.join(data_dir, f"{sdg_key}.txt")
    index_path = os.path.join(index_dir, f"{sdg_key}.index")

    if os.path.exists(txt_path) and os.path.exists(index_path):
        retriever = ThematicRetriever(file_path=txt_path, index_path=index_path)
        retriever_cache[sdg_key] = retriever
        print(f"Lazy-loaded retriever for {sdg_key}")
        return retriever
    else:
        print(f"Retriever files missing for {sdg_key}")
        return None

@app.route("/ask", methods=["POST"])
def ask_question():
    data = request.get_json()
    question = data.get("question", "").strip()
    story_mode = data.get("story_mode", False)
    sdg_key = data.get("sdg", "sdg_6").strip()  # default to sdg_6

    if not question:
        return jsonify({"error": "No question provided"}), 400

    retriever = get_retriever(sdg_key)
    if not retriever:
        return jsonify({"error": f"No retriever available for {sdg_key}"}), 404

    # Retrieve relevant context
    context_chunks = retriever.retrieve(question)
    print("Context chunks: ", context_chunks)

    if (
        not context_chunks or
        (len(context_chunks) == 1 and "Sorry" in context_chunks[0])
    ):
        return jsonify({
            "answer": "Hmm... this question doesn't seem related to the selected SDG topic. Try again with a relevant question!"
        })

    # Generate response
    context = "\n".join([chunk[0] for chunk in context_chunks])
    if story_mode:
        story = storyteller.generate_story(question, context)
    else:
        story = storyteller.generate_answer(question, context)

    return jsonify({"answer": story})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
