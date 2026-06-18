# FinanceGuru — GenAI Internship Project

**A personal finance advisor chatbot powered by Groq API**
Built by **Harika** as part of the GenAI Internship Program.

---

## 📌 Project Overview

FinanceGuru is an AI-powered chatbot that helps users with personal finance topics including:

- 💰 Budgeting and expense tracking
- 🏦 Saving strategies (emergency funds, sinking funds, etc.)
- 📊 Tax concepts and explanations (general education only)
- 💳 Debt management and payoff strategies
- 📈 Investment concepts (mutual funds, compound interest, etc.)
- 🧾 Practical money-saving tips and financial literacy

The chatbot is built as a pure frontend application — no backend server required. It communicates directly with the **Groq API** from the user's browser.

---

## 🗂️ Project Structure

```
genai_financeguru/
├── index.html     # Main HTML structure and layout
├── style.css      # All styling (dark navy theme)
├── script.js      # Chatbot logic, Groq API integration
└── README.md      # This file
```

---

## 🚀 How to Run

1. Download or clone the project folder
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox)
3. Enter your **Groq API key** in the left panel (get one free at [console.groq.com/keys](https://console.groq.com/keys))
4. Click **Save & Connect**
5. Start chatting!

> ⚠️ No installation, no server, no npm — just open the HTML file directly.

---

## 🔑 API Key Setup

This project uses the **Groq API** to access large language models.

| Step | Action |
|------|--------|
| 1 | Go to [console.groq.com](https://console.groq.com) |
| 2 | Sign up / log in |
| 3 | Navigate to **API Keys** |
| 4 | Click **Create API Key** |
| 5 | Copy the key (starts with `gsk_`) |
| 6 | Paste it into FinanceGuru and click **Save & Connect** |

> Your API key is only stored in your browser's memory for the session. It is never sent to any server other than Groq's API directly.

---

## 🤖 Models Supported

| Model | Description |
|-------|-------------|
| `llama-3.3-70b-versatile` | Best quality — recommended for most use |
| `llama-3.1-8b-instant` | Faster, lighter responses |
| `mixtral-8x7b-32768` | Larger context window |

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Page structure |
| CSS3 | Styling (dark theme, animations, responsive layout) |
| Vanilla JavaScript | Chat logic, API calls, DOM manipulation |
| Groq API | LLM inference (Llama 3.3 70B, etc.) |
| Google Fonts | Inter font family |

---

## 📁 File Descriptions

### `index.html`
The main page structure. Contains:
- Header with project branding
- Sidebar (API key input, model selector, example prompts, about section)
- Chat window (message display, typing indicator, input row)
- Links to `style.css` and `script.js`

### `style.css`
All visual styling. Key design decisions:
- Dark navy color palette (`#0f172a`, `#1e293b`)
- Blue accent color (`#2563eb`, `#3b82f6`)
- Smooth fade-in animations for messages
- Responsive grid layout (sidebar + chat)
- Typing dot animation

### `script.js`
All application logic. Key features:
- API key validation and connection management
- Groq API integration via `fetch()`
- Conversation history management (last 12 turns)
- Lightweight markdown renderer (bold, bullet lists)
- Error handling (401, 429, network failures)
- System prompt with domain guardrails

---

## 🔒 Guardrails & Safety

The chatbot is restricted to personal finance topics only. It will politely decline:
- Coding help
- Medical or legal advice
- Relationship advice
- General trivia or off-topic questions

It will never recommend specific stocks, crypto, or named financial products.

---

## 👩‍💻 Author

**Harika**
GenAI Internship Program
Built with Groq API + Llama 3.3

---

## 📄 License

This project was built for educational purposes as part of an internship program.
