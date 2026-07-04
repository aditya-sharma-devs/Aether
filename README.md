# Aether Agency - Premium AI-Powered Design Business Platform

Aether Agency is a stunning, state-of-the-art full-stack website designed for a premium digital design and branding business. Built with **Vite React (Frontend)**, **Express Node.js (Backend)**, and **MongoDB (Database)** using **pure custom CSS** styling and CSS root theme configurations, the platform showcases starlight layouts, dark/light theme switching, and custom AI brand generation.

## ✨ Premium Features

- **Cosmic UI Aesthetic**: Translucent indigo card voids, starlight white texts, starlight pink/rose accents for Dark Mode. Soft white surfaces, vibrant indigo, and sky blue accents for Light Mode.
- **Morphing Glass Sphere Core**: Animated CSS blob utilizing dynamic `border-radius` morphs, rotation, and multi-color gradients to create a premium 3D nucleus in the Hero.
- **Portfolio Showcase**: High-impact portfolio cards with zoom overlays and category tags.
- **Interactive Gemini Brainstormer**: Input form for business name/industry. Triggers the backend Gemini API to generate taglines, logo ideas, and color palettes.
- **Interactive Contact Form**: Frosted contact panel that saves client design inquiries directly to MongoDB.
- **Dual-Mode Resilient Database**: Automatically connects to local MongoDB, but activates an **In-Memory User DB Fallback** if MongoDB is offline. This guarantees 100% testability on any workspace.
- **Saved Blueprint Dashboard**: Private client portal displaying logged inquiries and saved AI branding outlines fetched dynamically from the database.

---

## 📂 Project Structure

```
aether-agency/
├── backend/
│   ├── config/
│   │   └── db.js            # MongoDB config & automatic in-memory fallback
│   ├── middleware/
│   │   └── authMiddleware.js # JWT payload verification
│   ├── models/
│   │   ├── User.js          # Mongoose User Schema
│   │   ├── Contact.js       # Mongoose Contact Schema
│   │   └── BrandIdea.js     # Mongoose BrandIdea Schema
│   ├── routes/
│   │   ├── auth.js          # Registration, login, and profile lookup
│   │   ├── contact.js       # Contact submission and retrieval
│   │   └── ai.js            # Gemini AI brainstorming engine
│   ├── .env                 # Server env variables (Port, secrets, DB URI, Gemini API Key)
│   ├── server.js            # Entry Express server configuration
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx   # Theme switcher and authentication state links
│   │   │   ├── Navbar.css
│   │   │   ├── Footer.jsx   # Interactive newsletter and links grid
│   │   │   └── Footer.css
│   │   ├── context/
│   │   │   └── AuthContext.jsx # LocalStorage token management & API bindings
│   │   ├── pages/
│   │   │   ├── Home.jsx     # Landing page & Gemini brainstormer console
│   │   │   ├── Home.css
│   │   │   ├── Login.jsx    # Auth login form
│   │   │   ├── Signup.jsx   # Auth registration form
│   │   │   ├── Auth.css     # Shared glassmorphic forms styles
│   │   │   ├── Dashboard.jsx # Protected developer stats console & active builds
│   │   │   └── Dashboard.css
│   │   ├── App.jsx          # Route manager & context provider
│   │   ├── App.css
│   │   ├── index.css        # Core custom variables & layout styles
│   │   └── main.jsx         # Root entry point
│   ├── index.html           # Font preloading & metadata
│   └── package.json
└── README.md
```

---

## 🚀 How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org) installed on your system.

### Step 1: Configure Environment Variables
In the `/backend` folder, copy the `.env` file and configure your variables:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/nexusai
JWT_SECRET=supersecretjwtkeyfornexusai
GEMINI_API_KEY=your_gemini_api_key_here
```
*Note: If the `GEMINI_API_KEY` is not set or empty, the backend will automatically generate premium design blueprint mockups locally so the app remains fully testable.*

### Step 2: Start the Backend Server
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Start the developer server:
   ```bash
   node server.js
   ```

### Step 3: Start the Frontend Application
1. Open a new terminal tab/window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Start the Vite React app:
   ```bash
   npm run dev
   ```
3. Open the Local URL output by Vite in your browser to view the starlight portal!
