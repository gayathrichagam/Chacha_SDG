from transformers import AutoModelForCausalLM, AutoTokenizer, pipeline

class ChachaStoryTeller:
    def __init__(self):
        self.model_id = "TinyLlama/TinyLlama-1.1B-Chat-v1.0"
        self.tokenizer = AutoTokenizer.from_pretrained(self.model_id)
        self.model = AutoModelForCausalLM.from_pretrained(self.model_id)

        self.generator = pipeline(
            "text-generation",
            model=self.model,
            tokenizer=self.tokenizer,
            device=-1  # CPU
        )

    def generate_story(self, question, context):
        prompt = (
        f"Question: \"{question}\"\n"
        "Write a fun, simple, and child-friendly story to explain the answer.\n"
        "Do NOT include the question or the context in the output.\n"
        "Just output the story only.\n\n"
        f"Context:\n{context}\n\n"
        "Story:"
    )


        result = self.generator(
            prompt,
            max_new_tokens=512,
            do_sample=True,
            temperature=0.7,
            eos_token_id=2
        )

        return result[0]["generated_text"].split("Story:")[-1].strip()

    def generate_answer(self, question, context):
        prompt = (
            f"Question: \"{question}\"\n"
            "Use ONLY the context to answer concisely.\n\n"
            f"Context:\n{context}\n\n"
            "Answer:"
        )

        result = self.generator(
            prompt,
            max_new_tokens=200,
            do_sample=True,
            temperature=0.7,
            eos_token_id=2
        )

        return result[0]["generated_text"].split("Answer:")[-1].strip()
