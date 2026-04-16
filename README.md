# 👻 GhostLayer
> **"Focus is the only currency. Spend it wisely."**

**GhostLayer** is a high-performance, frameless web overlay engine designed for engineers, students, and "vibe coders." It pins any reference site, documentation, or study paper directly over your workspace as a transparent, persistent layer that follows you across every Mac Desktop and Full-Screen app.

---

## 🔥 The Ghost Advantage

* **Drag-Anywhere Physics**: Forget title bars. Click and grab any blank space on the website to move the window. It feels like a native part of your screen.
* **Universal URL Engine**: Press `Cmd + L` to drop down a sleek, hidden address bar. Load Pak Shaheens, GitHub, or your Localhost dev server instantly without leaving your IDE.
* **True Persistence**: Uses the `screen-saver` window level. It stays visible over everything—including full-screen browsers and code editors.
* **Zero-Shadow Aesthetic**: 100% borderless. No annoying macOS shadows or borders when you switch focus back to your code.

---

## 🌎 Impact Across Your Workflow

### 💻 For Full-Stack & Web3 Engineering
* **Reference Mastery**: Keep Tailwind, React, or Solidity docs visible while writing logic. 
* **Real-time Monitoring**: Monitor transaction statuses or AI agent logs in a small corner while you stay in the "flow state."
* **Time Benefit**: Reduces "Alt-Tab Fatigue." Saving 2 seconds per tab-switch adds up to **15 minutes of reclaimed focus** daily.

### 🎖 For PMA 158 & Competitive Prep
* **Active Recall**: Keep MCQs or Intelligence patterns (Verbal/Non-Verbal) pinned while you research.
* **Continuous Exposure**: Maintain a "Ghost" view of past papers while performing light tasks to build subconscious familiarity with the exam format.

---

## ⌨️ Ghost Controls (Global Shortcuts)

| Action | Shortcut | Effect |
| :--- | :--- | :--- |
| **URL Toggle** | `Cmd + L` | Slide down the hidden input to load a new website. |
| **Ghost Mode** | `Cmd + Shift + I` | Instantly hide or show the overlay. |
| **Toggle Size** | `Cmd + Shift + F` | Switch between **Compact Overlay** and **Reading Mode**. |
| **Emergency Kill** | `Cmd + Shift + X` | Force-quit the application instantly. |

---

## 🛠 Setup & Launch

1.  **Install Electron**:
    ```bash
    npm install electron
    ```
2.  **Launch via Terminal**:
    ```bash
    npx electron .
    ```

### 💡 Pro Tip: The Global Launch
Add the alias to your `~/.zshrc` to launch GhostLayer from any directory on your Mac:
```bash
alias ghost='npx electron "/Users/muhammad/path/to/GhostLayer/main.js"'