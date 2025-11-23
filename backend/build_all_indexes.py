import os
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np

def build_index(text_path, index_path):
    # Read file lines
    with open(text_path, 'r', encoding='utf-8') as f:
        raw_lines = f.readlines()

    # Group lines into paragraphs (split by blank lines)
    paragraphs = []
    paragraph = []
    for line in raw_lines:
        line = line.strip()
        if line:
            paragraph.append(line)
        else:
            if paragraph:
                paragraphs.append(" ".join(paragraph))
                paragraph = []
    # Add last paragraph if file doesn't end with a blank line
    if paragraph:
        paragraphs.append(" ".join(paragraph))

    print(f"Total paragraphs found in '{os.path.basename(text_path)}': {len(paragraphs)}")

    # Load model once
    model = SentenceTransformer("all-MiniLM-L6-v2")

    # Encode paragraphs to embeddings
    embeddings = model.encode(paragraphs, show_progress_bar=True)
    embeddings = np.array(embeddings).astype("float32")

    # Create FAISS index
    index = faiss.IndexFlatL2(embeddings.shape[1])
    index.add(embeddings)

    # Ensure embeddings directory exists
    os.makedirs(os.path.dirname(index_path), exist_ok=True)

    # Overwrite existing index file if present
    faiss.write_index(index, index_path)
    print(f"Indexed {len(paragraphs)} paragraphs → {index_path}\n")


def build_all():
    data_dir = "data"
    embeddings_dir = "Embeddings"

    for filename in os.listdir(data_dir):
        if filename.endswith(".txt") and filename.startswith("sdg_"):
            sdg_id = filename[:-4]  # Remove '.txt'
            text_path = os.path.join(data_dir, filename)
            index_path = os.path.join(embeddings_dir, f"{sdg_id}.index")
            build_index(text_path, index_path)


if __name__ == "__main__":
    build_all()
