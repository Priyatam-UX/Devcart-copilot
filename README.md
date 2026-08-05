# DevCart AI 🛒✨

An elegant, developer-centric, glassmorphic Shopping Assistant web application powered by the Google AI Studio Gemini API.

DevCart AI implements an **agentic UI workflow**: the AI chatbot companion (Aura) uses natural language to interact with you, and can dynamically control, search, filter, and compare the product catalog displayed in the adjacent visual dashboard workspace.

---

## 📸 Mockup Preview

Here is a visual overview of the DevCart AI workspace dashboard:

![DevCart AI Mockup](https://raw.githubusercontent.com/Priyatam-UX/Devcart-copilot/main/shopagent_dashboard_mockup_1785890694090.jpg)

---

## 🚀 Key Features

* **AI Chat Copilot (Aura)**: Interactive chat assistant with context-aware product memory.
* **Agentic UI Actions**: The agent uses hidden structured tag sequences (like `[[SEARCH: query]]` or `[[COMPARE: prod-1, prod-2]]`) to dynamically interact with the frontend UI.
* **Multi-Product Comparison Grid**: Side-by-side spec-sheet matrix displaying categories, prices, pros, cons, ratings, and attributes.
* **Shopping Cart & Checkout**: Calculate subtotals, tax rates (8%), and simulate order placement.
* **Google AI Studio Integration**: Connects client-side directly to Google's API (`gemini-1.5-flash`), keeping your API key secure in `localStorage`.
* **Zero-dependency Core**: Powered by vanilla HTML, modern responsive CSS variables, and native ES6 Javascript. No heavy node module compile steps needed.

---

## 🛠️ Tech Stack & Styling

1. **Structure**: Semantic HTML5
2. **Styling**: Modern CSS Custom Properties, flexbox/grid layout systems, glassmorphism filters, and dynamic glows.
3. **Logic**: Vanilla ES6 JavaScript
4. **AI integration**: Direct fetch stream to the Gemini Developer API

---

## 💻 Quick Start

### 1. Clone & Serve
You can run a lightweight local HTTP server:
```bash
# Python
python -m http.server 8000

# Node.js
npx http-server -p 8000
```
Open **`http://localhost:8000`** in your browser.

### 2. Enter Gemini API Key (Optional)
Click the **API Key** settings badge in the top right to paste your free Google AI Studio key. If left blank, the app runs in **Demo Mode**, which simulates intelligent agentic interface changes so the application remains fully functional out-of-the-box.
