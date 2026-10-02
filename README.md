# 🌸 Enchanted Garden: A Living Sanctuary of Blooming Flowers

> *“I planted this garden in a quiet corner of the world,*  
> *where flowers never fade and the starlight never dims.*  
>  
> *It drifts here like a message cast into a boundless sea—*  
> *a quiet testament to a love that asked for nothing,*  
> *yet gave everything.*  
>  
> *I do not know if the wind will ever carry this fragrance to you,*  
> *or if your eyes will ever rest upon these petals.*  
> *Yet every blossom that unfurls in real time,*  
> *every gentle chime that rings in the silence,*  
> *was grown with a heart that still quietly longs for you.*  
>  
> *If by some miracle of fate you ever wander here:*  
> *this garden was made for you, and it will bloom for you forever.”*

---

## ✨ Features

- **🌸 Real-Time Botanical Blooming**:
  - Procedural stems sprout from the soil with natural bezier curves and organic leaves.
  - Flower buds form and unfurl layer-by-layer with elastic easing physics.
  - Real-time wind sway and delicate pollen/sparkle bursts upon full bloom.
  - Multi-species flora:
    - 🪷 *The Sacred Lotus* (*Nelumbo nucifera*) — Pristine ivory-to-rose petals with iconic golden seed receptacle and carpel pores.
    - 🌼 *Plumeria* (Frangipani) — 5 spiraling pinwheel paddle petals with sunburst golden-yellow throat.
    - 💮 *The Orchid* (*Phalaenopsis*) — Moth-wing petals, dorsal and lateral sepals, and complex magenta labellum lip with antennae cirri.
    - 💗 *Bleeding Heart* (*Lamprocapnos spectabilis*) — Dangling puffy rose-pink heart with delicate hanging white nectar droplet.
    - 🪶 *Bird of Paradise* (*Strelitzia reginae*) — Architectural horizontal spathe beak, fiery orange crest sepals, and electric-blue arrow petals.
    - 🌷 *Dutch Tulip* — Upright cup-shaped petals in vibrant crimson and gold with tall graceful stems.
    - 🌺 *'Stargazer' Lily* — Sweeping reflexed star petals with deep raspberry-pink centers, white margins, crimson speckles, and dramatic arching stamens.
    - 🏵️ *Royal Dahlia* — Intricate mathematical rosette with dense concentric tiers of quilled incurved petals.
    - 🌹 *Velvet Rose* — Concentric layered spiraling crimson/rose petals.
    - 🤍 *Butterfly Ginger Lily* (*Hedychium coronarium*) — Pure porcelain-white butterfly-wing petals and elegant arching stamen tube.
    - 🌻 *Golden Sunflower* — Slender radiating petals and Fibonacci phyllotaxis disc floret.
    - 🌸 *Sakura (Cherry Blossom)* — Delicate notched petals with pink gradients.
- **💌 Heartfelt Wishing Cards**:
  - Poetic greetings including *"You are beautiful, just as you are"*, *"Thank you for being you"*, and *"Thank you for blooming"*.
  - Custom dedication editor: personalize with your recipient's name or custom heartwarming quotes.
  - **Save Card (📸)**: Instantly exports a high-resolution framed greeting card (PNG) with your personalized message and the blooming garden!
- **🎵 Procedural Audio Chimes**:
  - Powered by the native Web Audio API — 100% offline, zero external audio dependencies.
  - Soft pentatonic kalimba/harp chimes resonate whenever a new flower blooms.
- **🌌 Atmospheric Presets**:
  - Twilight Glow, Golden Sunset, Deep Midnight, and Sunny Meadow.
  - Drifting flower petals and soft floating fireflies.
- **🌿 Interactive Controls**:
  - Click or tap anywhere to plant your own flower right at your cursor.
  - "Bouquet 💐" button to plant a blossoming circle of flowers.
  - "Zen Mode 👁️" to hide all UI for pure relaxing visual meditation.

---

## 🚀 How to Run

Because this is a pure static web application, **no installation or build steps are required**.

### Method 1: Direct File Open
Simply double-click [`index.html`](file:///c:/Users/Kazi%20Nayeem/Downloads/Flowers/index.html) in Windows File Explorer to open it in your web browser (Google Chrome, Microsoft Edge, Firefox, Brave, etc.).

### Method 2: Local HTTP Server (Optional)
Run the following command in PowerShell inside this directory:
```powershell
python -m http.server 8000
```
Then visit [http://localhost:8000](http://localhost:8000) in your browser.

---

## 🌐 Publishing to GitHub Pages (Ready Out-of-the-Box)

This project uses standard, pure static HTML5/CSS3/JavaScript with zero build tools or bundlers, making it **100% GitHub Pages ready**:

### Option A: Via GitHub Web Interface (Easiest, No Git Required)
1. Go to [github.com/new](https://github.com/new) and create a new repository (e.g., `blooming-garden`).
2. Click **"uploading an existing file"**.
3. Drag and drop all the files from this folder (`index.html`, `styles.css`, `flower-engine.js`, `audio.js`, `app.js`, `.nojekyll`, `README.md`).
4. Commit the files to the `main` branch.
5. In your repository, go to **Settings** → **Pages** (in the left sidebar).
6. Under **Build and deployment** → **Branch**, select `main` branch and folder `/(root)`, then click **Save**.
7. In about 30 seconds, your site will be live at `https://<your-username>.github.io/<repo-name>/`!

### Option B: Via Git Command Line
```bash
git init
git add .
git commit -m "Initial release of Blooming Garden"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```
Then enable GitHub Pages under **Repository Settings → Pages**.
