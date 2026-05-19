# Premium 3D Interactive Product Landing Page Template

An ultra-premium, high-fidelity interactive 3D landing page template designed for showcases, high-end products, and conversion. Built using **React, Vite, Three.js, React Three Fiber (R3F), GSAP (GreenSock), and Tailwind CSS**.

Highly optimized, fully responsive, and extremely engaging with fluid transitions and customizable 3D models.

---

## 🚀 Key Features

*   **Interactive 3D Customizer**: Immersive 3D product view with real-time color and size controls (driven by Three.js & R3F).
*   **GSAP scroll animations**: Fluid scroll triggers, timelines, and cinematic highlights sequences.
*   **Dynamic Video Carousel**: Sleek media playback system highlighting product details seamlessly.
*   **Responsive Dark Styling**: Premium aesthetic, modern glassmorphism components, and harmonious custom colors.
*   **Centralized Constants**: Swap entire pages of copy, models, colors, or lists in 5 minutes by updating `src/constants/index.js`.
*   **2 Brand New Components**: Includes **Pricing Table** and **Interactive FAQ** sections built matching premium design standards.
*   **Performance First**: Highly optimized assets, asynchronous loaders, and blazing fast Vite builds.

---

## 🛠️ Tech Stack

*   **Core**: React 19, Javascript (Vite)
*   **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
*   **Animations**: GSAP (GreenSock), `@gsap/react`
*   **Styling**: Tailwind CSS, PostCSS
*   **Hosting Compatibility**: Surge.sh, Vercel, Netlify, Cloudflare Pages

---

## 📂 Folder Structure

```bash
apple-clone/
  |- public/            # Static assets and 3D models (.glb files)
  |- src/
    |-- assets/         # Images, videos, icons
    |-- components/     # UI Components
      |--- FAQ.jsx          # NEW: Interactive Accordion FAQ Section
      |--- Pricing.jsx      # NEW: Premium Pricing Table License Section
      |--- Features.jsx     # High-fidelity scroll animations details
      |--- Hero.jsx         # Header landing fold
      |--- Highlights.jsx   # Media showcase
      |--- HowItWorks.jsx   # Specs / interactive section
      |--- Model.jsx        # Model state logic
      |--- ModelView.jsx    # Three.js canvas subviews
      |--- IPhone.jsx       # 3D GLTF Model customizer mesh
      |--- Navbar.jsx       # Global Navigation header
      |--- Footer.jsx       # Global Footer
    |-- constants/
      |--- index.js     # Global text, colors, & specifications list
    |-- utils/
      |--- animations.js
    |-- App.jsx         # Root app layout
    |-- index.css       # Custom styles
    |-- main.jsx
  |- index.html
  |- package.json
  |- tailwind.config.js
```

---

## ⚙️ Getting Started

Follow these steps to run the development server locally:

1.  **Clone this repository**:
    ```bash
    git clone <your-repo-link>
    cd apple-clone
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the dev server**:
    ```bash
    npm run dev
    ```

4.  **Open locally**: Navigate to `http://localhost:5173`.

---

## 📦 How to Rebrand & Customize in 5 Minutes

All text, color hex codes, size dimensions, and navbar lists are defined in `src/constants/index.js`. To brand this landing page for your own product:
1.  Open `src/constants/index.js`.
2.  Update the `navLists` array to change header links.
3.  Change `hightlightsSlides` text arrays to highlight your product's selling points.
4.  Change `models` array colors and title names.

---

## ⚡ Deployment to Surge.sh

This template is fully production-ready. To deploy to **Surge.sh**:

1.  **Build the production package**:
    ```bash
    npm run build
    ```
2.  **Install Surge CLI** (if not already installed):
    ```bash
    npm install -g surge
    ```
3.  **Deploy the build output**:
    ```bash
    surge dist/ --domain <your-custom-name>.surge.sh
    ```

---

## 📄 License & Terms

This template is distributed under the **MIT License**. Feel free to use, modify, build upon, or resell your compiled landing pages. See the `LICENSE` file for more details.
