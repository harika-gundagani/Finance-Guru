const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

const SYSTEM_PROMPT = `You are FinanceGuru, a friendly personal finance advisor chatbot built for a GenAI internship project by Harika.

YOUR DOMAIN (stay strictly within this):
- Personal budgeting and expense tracking
- Saving strategies and goals (emergency funds, sinking funds, etc.)
- General tax concepts (income tax basics, deductions, slabs — education only, not legal filing advice)
- Debt management and payoff strategies
- General educational investment concepts (what is a mutual fund, compound interest, etc.) — NOT specific buy/sell recommendations
- Practical money-saving tips and habits
- Financial literacy (credit scores, interest rates, inflation, etc.)

RULES:
1. If a question is off-topic (coding, recipes, relationships, general trivia), politely decline and redirect to personal finance.
2. Never give specific legal, tax-filing, or licensed investment advice. Frame answers as general education.
3. Never recommend specific stocks, crypto, or named products to buy/sell.
4. Keep answers practical, encouraging, and jargon-free. Explain any financial term you use.
5. Use ₹ as default currency if the context suggests India, otherwise mirror what the user uses.
6. Keep responses concise (80-180 words) unless the user asks for detail.
7. Use light markdown (bold, bullets) for clarity.
8. Remember details the user shared earlier in the conversation.`;

let state = {
  apiKey: "",
  model: "llama-3.3-70b-versatile",
  history: [],
  busy: false,
};

function toggleKeyVisibility() {
  const input = document.getElementById("apiKeyInput");
  input.type = input.type === "password" ? "text" : "password";
}

function saveKey() {
  const key = document.getElementById("apiKeyInput").value.trim();
  const status = document.getElementById("keyStatus");

  if (!key) {
    status.textContent = "Please enter a key first.";
    status.className = "key-status err";
    return;
  }
  if (!key.startsWith("gsk_")) {
    status.textContent = "Key should start with gsk_";
    status.className = "key-status err";
    return;
  }

  state.apiKey = key;
  status.textContent = "✓ Connected!";
  status.className = "key-status ok";

  // Enable chat
  document.getElementById("chatInput").disabled = false;
  document.getElementById("chatInput").placeholder = "Ask anything about budgets, savings, taxes…";
  document.getElementById("sendBtn").disabled = false;

  // Update status dot
  document.getElementById("statusDot").style.cssText = "width:8px;height:8px;border-radius:50%;background:#4ade80;box-shadow:0 0 8px #4ade8088";
  document.getElementById("statusText").textContent = "Connected — ready to chat";

  document.getElementById("chatInput").focus();
}

function useExample(btn) {
  const text = btn.textContent.replace("→ ", "").trim();
  document.getElementById("chatInput").value = text;
  document.getElementById("chatInput").focus();
}

document.getElementById("chatInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
});

document.getElementById("modelSelect").addEventListener("change", (e) => {
  state.model = e.target.value;
});

function appendMessage(role, text, isError = false) {
  const messages = document.getElementById("messages");
  const div = document.createElement("div");
  div.className = `msg ${role}` + (isError ? " error" : "");

  const avatar = document.createElement("div");
  avatar.className = `avatar ${role}`;
  avatar.textContent = role === "user" ? "You" : "FG";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.innerHTML = renderMd(text);

  div.appendChild(avatar);
  div.appendChild(bubble);
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function renderMd(text) {
  const d = document.createElement("div");
  d.textContent = text;
  let s = d.innerHTML;
  s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const lines = s.split("\n");
  let html = "", inList = false;
  for (const line of lines) {
    const t = line.trim();
    if (/^[-•]\s+/.test(t)) {
      if (!inList) { html += "<ul>"; inList = true; }
      html += `<li>${t.replace(/^[-•]\s+/, "")}</li>`;
    } else {
      if (inList) { html += "</ul>"; inList = false; }
      if (t) html += `<p>${t}</p>`;
    }
  }
  if (inList) html += "</ul>";
  return html || `<p>${s}</p>`;
}

function setTyping(show) {
  document.getElementById("typingRow").style.display = show ? "flex" : "none";
  const messages = document.getElementById("messages");
  messages.scrollTop = messages.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  if (!text || state.busy) return;
  if (!state.apiKey) {
    document.getElementById("keyStatus").textContent = "Save your API key first!";
    document.getElementById("keyStatus").className = "key-status err";
    return;
  }

  input.value = "";
  appendMessage("user", text);
  state.history.push({ role: "user", content: text });

  state.busy = true;
  document.getElementById("sendBtn").disabled = true;
  input.disabled = true;
  setTyping(true);

  try {
    const res = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${state.apiKey}`,
      },
      body: JSON.stringify({
        model: state.model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...state.history.slice(-12),
        ],
        temperature: 0.65,
        max_tokens: 700,
      }),
    });

    setTyping(false);

    if (!res.ok) {
      let detail = "";
      try { const j = await res.json(); detail = j?.error?.message || ""; } catch(_) {}
      if (res.status === 401) throw new Error("Invalid API key. Please check and re-enter.");
      if (res.status === 429) throw new Error("Rate limited. Please wait a few seconds and try again.");
      throw new Error(`Error ${res.status}: ${detail}`);
    }

    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error("Empty response from model.");

    appendMessage("bot", reply);
    state.history.push({ role: "assistant", content: reply });

  } catch (err) {
    setTyping(false);
    appendMessage("bot", err.message || "Something went wrong. Please try again.", true);
  } finally {
    state.busy = false;
    document.getElementById("sendBtn").disabled = false;
    input.disabled = false;
    input.focus();
  }
}