# 👻 GhostLayer
> **"The Invisible Bridge to Your Flow State."**

**GhostLayer** is a professional-grade, frameless web overlay engine. Built for developers and high-velocity students, it allows you to pin any website, documentation, or study resource directly over your workspace. It eliminates context-switching and "Alt-Tab Fatigue" by keeping your critical data in a transparent, persistent layer.

---

## 🚀 Why GhostLayer?

* **Drag Anywhere**: Unlike standard windows, you can grab any "empty" part of the overlay to move it. No title bars required.
* **Universal URL Input**: Switch between Pak Shaheens, GitHub, or Localhost on the fly with a hidden, slide-down search bar.
* **Universal Persistence**: Follows you across all macOS Spaces (Desktops) and stays visible even over Full-Screen apps.
* **Ghost Aesthetics**: 100% borderless and shadowless. When you click your IDE, the overlay stays clean and unobtrusive.

---

## ⌨️ Ghost Controls (Global Shortcuts)

| Action | Shortcut | Effect |
| :--- | :--- | :--- |
| **Toggle URL Bar** | `Cmd + L` | Slide down the hidden input to load a new website. |
| **Ghost Mode** | `Cmd + Shift + I` | Instantly hide or show the overlay. |
| **Toggle Size** | `Cmd + Shift + F` | Switch between **Compact Overlay** and **Reading Mode**. |
| **Emergency Kill** | `Cmd + Shift + X` | Force-quit the application instantly. |

---

## 🌍 Multidisciplinary Benefits

### 💻 For Developers
* **Reference Docs**: Pin Tailwind or React docs while coding.
* **Live Previews**: Monitor your `localhost` build as you save changes.
* **AI Logs**: Watch Agentic AI outputs in real-time.

### 🎖 For PMA 158 Prep
* **Active Recall**: Keep MCQs and Intelligence test papers pinned while researching.
* **Diagram Analysis**: Maintain a constant view of non-verbal patterns while working.

---

## 🛠 Setup & Launch

1.  **Install Electron**:
    ```bash
    npm install electron
    ```
2.  **Launch**:
    ```bash
    npx electron .
    ```

### 💡 Launch from Anywhere (Mac Alias)
Add this to your `~/.zshrc` to launch the app from any directory on your Mac:
```bash
alias ghost='npx electron "/Users/muhammad/path/to/GhostLayer/main.js"'