# Shubham Sharma — Portfolio

## 🚀 Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Add Your Images
Place these files inside the `public/home/` folder:
- `me2.png` — Your profile photo
- `github.png` — GitHub icon
- `linkdin.png` — LinkedIn icon
- `back.png` — Background image (optional)

### 3. Update Your Info
Open `views/home.ejs` and update:
- Line with `shubham@example.com` → your real email
- GitHub and LinkedIn `href="#"` → your actual profile links
- Resume Google Drive link (already there)
- Projects section → your real projects

### 4. Run the Server
```bash
npm start
```

Then open: **http://localhost:5000**

## 📁 Project Structure
```
portfolio/
├── index.js              ← Express server
├── package.json
├── routes/
│   ├── home.js           ← Home page route
│   └── resume.js         ← Interactive resume route
├── views/
│   ├── home.ejs          ← Main portfolio page ✨
│   └── resume.ejs        ← Interactive resume page
└── public/
    └── home/
        ├── me2.png       ← Your photo
        ├── github.png    ← GitHub icon
        └── linkdin.png   ← LinkedIn icon
```

## ✨ Features
- Bold dark navy + electric cyan + gold design
- Zooming "S" hero animation (preserved from original)
- Typewriter effect cycling through 4 roles
- Floating animated stars
- Scroll-reveal animations on all sections
- Fully mobile responsive with hamburger menu
- Skills grid with level indicators
- Experience timeline
- Projects showcase
- Contact section
- Fixed navbar with blur effect
