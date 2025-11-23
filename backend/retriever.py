import os
import faiss
from sentence_transformers import SentenceTransformer
import numpy as np

class ThematicRetriever:
    def __init__(self, file_path, index_path, similarity_threshold=0.5):
        self.similarity_threshold = similarity_threshold
        self.embedding_model = SentenceTransformer("all-MiniLM-L6-v2")

        if not os.path.exists(index_path):
            raise FileNotFoundError(f"FAISS index not found at: {index_path}")
        if not os.path.exists(file_path):
            raise FileNotFoundError(f"Text file not found at: {file_path}")

        # Load paragraphs/chunks from file (assuming one per line or paragraph)
        with open(file_path, "r", encoding="utf-8") as f:
            self.chunks = [line.strip() for line in f if line.strip()]

        # Load FAISS index
        self.index = faiss.read_index(index_path)

    def retrieve(self, query, top_k=5):
        # Encode and normalize query embedding
        query_embedding = self.embedding_model.encode([query])
        query_embedding = query_embedding / np.linalg.norm(query_embedding, axis=1, keepdims=True)

        # Search faiss index (L2 distance on normalized vectors)
        D, I = self.index.search(query_embedding.astype('float32'), top_k)

        results = []
        for dist, idx in zip(D[0], I[0]):
            if idx == -1:
                continue
            # Convert L2 distance to cosine similarity:
            similarity = 1 - (dist**2) / 2

            if similarity >= self.similarity_threshold:
                chunk = self.chunks[idx] if idx < len(self.chunks) else "Index out of bounds"
                results.append((chunk, similarity))

        return results
