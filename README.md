# AI Text Summarizer CLI

## 📌 Overview

This project is a simple command-line tool that takes unstructured text input and generates a structured summary using a Large Language Model (LLM).

The output includes:

* A one-sentence summary
* Three key points
* A sentiment label (positive / neutral / negative)

---

## ⚙️ Tech Stack

* Node.js
* OpenAI API (with fallback handling)
* dotenv

---

## 🚀 Setup Instructions

1. Clone the repository:

```bash
git clone <your-repo-link>
cd ai-summarizer
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file:

```env
OPENAI_API_KEY=your_api_key_here
```

---

## ▶️ How to Run

### Option 1: Paste input manually

```bash
node src/index.js
```

Then paste your text and press:

* `Ctrl + Z` + `Enter` (Windows)

---

### Option 2: Use a file (recommended)

```bash
node src/index.js < input.txt
```

---

## 📄 Example Input

Artificial Intelligence is transforming industries by automating repetitive tasks, improving decision-making, and enabling innovation. However, it also raises concerns about job displacement and ethical issues.

---

## 📤 Example Output

```
=== SUMMARY ===
AI is transforming industries while raising ethical concerns.

=== KEY POINTS ===
1. Automation improves efficiency
2. Enhances decision-making
3. Raises ethical and job concerns

=== SENTIMENT ===
neutral
```

---

## 🤖 LLM API Choice

I used the OpenAI API due to its reliability, ease of integration, and consistent performance for structured output tasks.

---

## 🧠 Prompt Design

The prompt is designed to enforce strict JSON output with:

* A fixed schema (summary, keyPoints, sentiment)
* Explicit constraints on number of points
* Limited sentiment values
* Instruction to avoid extra text or formatting

This ensures consistent and easily parseable responses.

---

## ⚠️ Error Handling

The application handles:

* Empty input validation
* API failures (quota/network issues)
* Invalid JSON responses from the model

A fallback response is implemented to ensure the tool continues to function even if the API request fails.

---

## ⚖️ Trade-offs

* Implemented as a CLI tool instead of a web UI to keep the solution simple
* Limited validation to stay within the time constraints
* No batch processing support

---

## 🔮 Future Improvements

* Add support for batch file processing
* Build a simple web UI
* Allow custom output schema
* Add confidence score or reliability indicator

---

## ✅ Conclusion

This project demonstrates how to integrate an LLM API into a practical application, focusing on structured output, prompt design, and graceful error handling.
