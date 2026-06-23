# 🎨 Color Palette Generator

> Generate beautiful, ready-to-use color combinations for web design, branding, social media, and creative projects — instantly and for free.

![Color Palette Generator Preview](./screenshots/preview.png)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎲 **Random Palette Generation** | Instantly create 5 harmonious colors |
| 🔒 **Lock Colors** | Keep favorites while refreshing the rest |
| 📋 **Copy HEX** | One-click copy with clipboard API |
| ⌨️ **Spacebar Shortcut** | Press `Space` to generate a new palette |
| 💾 **Save Palettes** | Store up to 10 palettes in localStorage |
| 📤 **Export Options** | CSS Variables, JSON, Plain Text, SVG Swatches |
| 🔢 **Adjustable Count** | Choose 3–7 colors per palette |
| 🌓 **Auto Contrast** | HEX labels auto-switch between black/white for readability |
| 🔔 **Toast Notifications** | Animated feedback for every action |
| 📱 **Fully Responsive** | Desktop, tablet, and mobile layouts |

---

## 🛠 Technologies Used

- **HTML5** — Semantic markup, ARIA labels for accessibility
- **CSS3** — Glassmorphism, CSS custom properties, animations, responsive grid
- **Vanilla JavaScript (ES6+)** — No frameworks, no dependencies
- **Clipboard API** — Modern async clipboard access
- **localStorage** — Client-side palette persistence
- **Google Fonts** — Poppins typeface

---

## 📂 File Structure

```
color-palette-generator/
├── index.html      ← Main application page
├── style.css       ← All styles, animations, responsive layout
├── script.js       ← Full application logic
└── README.md       ← This file
```

---

## 🚀 Getting Started

### Local Development

No build tools or package managers needed — it's pure HTML/CSS/JS.

**Option 1 — Just open it:**
```bash
# Double-click index.html, or open it in your browser directly.
```

**Option 2 — Use VS Code Live Server:**
1. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension
2. Right-click `index.html` → **Open with Live Server**

**Option 3 — Python HTTP server:**
```bash
cd "color pallette generator"
python -m http.server 3000
# Then open http://localhost:3000
```

---

## 🌐 Deploying to GitHub Pages

1. **Create a GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Color Palette Generator"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/color-palette-generator.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repo on GitHub
   - Settings → Pages → Source: **Deploy from branch** → Branch: `main` / `/ (root)`
   - Click **Save**

3. **Your site will be live at:**
   ```
   https://YOUR_USERNAME.github.io/color-palette-generator/
   ```

---

## ▲ Deploying to Vercel

### Method 1 — Vercel CLI (Recommended)

```bash
# Install Vercel CLI globally
npm install -g vercel

# From the project directory:
vercel

# Follow the prompts:
# - Link to your Vercel account
# - Project name: color-palette-generator
# - Which directory to deploy: ./
# - Override settings: No
```

Your site will be deployed to `https://color-palette-generator.vercel.app` (or similar).

### Method 2 — Vercel Dashboard (Drag & Drop)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **Add New → Project**
3. Import from GitHub (connect your repo) **or** drag-and-drop the project folder
4. Leave all settings as default (no build command needed for static sites)
5. Click **Deploy**

### Method 3 — GitHub Integration

1. Push your code to GitHub (see above)
2. On Vercel, click **Add New → Project**
3. Select your GitHub repo
4. Vercel auto-detects the static site — no configuration needed
5. Click **Deploy**

> **Note:** No `vercel.json` config file is required for this static HTML/CSS/JS project.

---

## 🎮 How to Use

| Action | How |
|---|---|
| Generate palette | Click **Generate New Palette** or press `Space` |
| Lock a color | Click the 🔓 lock icon on any color card |
| Unlock a color | Click the 🔒 icon again to toggle off |
| Copy a HEX code | Click the HEX code or **Copy** button on any card |
| Quick copy | Click any color in the bottom HEX strip |
| Save palette | Click the bookmark icon (header) or **Save Current Palette** |
| Load saved | Click any saved palette in the Saved Palettes panel |
| Export | Click any export button in the Export Palette panel |
| Change count | Use the **Colors:** dropdown above the palette |

---

## 📸 Screenshots

> Add screenshots here after deployment.

| Desktop | Mobile |
|---|---|
| ![Desktop](./screenshots/desktop.png) | ![Mobile](./screenshots/mobile.png) |

---

## 🔮 Future Improvements

- [ ] **Color Harmony Modes** — Generate complementary, triadic, analogous, and split-complementary palettes
- [ ] **HSL / RGB View** — Toggle between HEX, RGB, and HSL display
- [ ] **Image Color Extraction** — Upload a photo and extract its dominant colors
- [ ] **Palette History** — Undo/redo recent palette generations
- [ ] **Share URL** — Encode palette in URL for easy sharing
- [ ] **Dark/Light Mode Toggle** — Option for light background theme
- [ ] **Accessibility Score** — Show WCAG contrast ratios between paired colors
- [ ] **CSS Gradient Preview** — Visualize gradients between selected colors
- [ ] **AI Palette Suggestions** — Name palettes (e.g., "Ocean Breeze", "Autumn Warmth")
- [ ] **Color Blindness Simulator** — Preview palette for different vision types

---

## 👩‍💻 Author

**Alyssa Suri**
📧 [alyssasuri2007@gmail.com](mailto:alyssasuri2007@gmail.com)
🌐 [Digital Heroes Co](https://digitalheroesco.com)

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

*Built with 💜 for Digital Heroes.*

