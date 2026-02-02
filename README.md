# Biswajeet Mishra - Portfolio Website

A modern, dark-themed portfolio website showcasing IoT projects and learning blog posts.

## 🚀 Quick Start

### Local Development

1. **Open with Live Server**
   - Install the "Live Server" extension in VS Code
   - Right-click `index.html` → "Open with Live Server"
   - Or simply open `index.html` in your browser

2. **No build step required!** This is a vanilla HTML/CSS/JS project.

### Deploy to GitHub Pages

1. Create a new repository on GitHub (e.g., `biswa7979.github.io`)

2. Push this folder:
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/biswa7979/biswa7979.github.io.git
   git push -u origin main
   ```

3. Go to **Settings → Pages → Branch: main → Save**

4. Your site will be live at: `https://biswa7979.github.io`

## 📁 Project Structure

```
portfolio/
├── index.html          # Homepage
├── about.html          # About page with timeline
├── projects.html       # Project showcase with filters
├── blog.html           # Blog listing with categories
├── blog/               # Individual blog posts
│   └── *.html
├── css/
│   └── style.css       # All styles
├── js/
│   └── main.js         # Interactivity
├── data/
│   ├── projects.json   # Project data
│   └── posts.json      # Blog post metadata
└── assets/
    └── images/         # Project images
```

## ➕ Adding New Content

### Add a New Project

Edit `data/projects.json`:

```json
{
  "id": 7,
  "title": "Your Project Name",
  "description": "Brief description of the project",
  "image": "assets/images/your-image.svg",
  "tags": ["ESP32", "MQTT"],
  "categories": ["healthcare", "embedded"],
  "link": "https://github.com/...",
  "featured": false
}
```

Categories: `healthcare`, `fleet`, `embedded`, `cloud`

### Add a New Blog Post

1. Create `blog/your-post-slug.html` (copy template from existing post)

2. Add entry to `data/posts.json`:

```json
{
  "id": 7,
  "title": "Your Post Title",
  "excerpt": "Brief summary for the card...",
  "category": "Tutorial",
  "date": "2026-02-01",
  "link": "blog/your-post-slug.html",
  "tags": ["Topic1", "Topic2"]
}
```

Categories: `Embedded`, `IoT`, `Cloud`, `Tutorial`

## 🎨 Customization

### Colors
Edit CSS variables in `css/style.css`:

```css
:root {
  --accent-primary: #00d4ff;    /* Main accent */
  --accent-secondary: #0099cc;  /* Hover states */
  --bg-primary: #0a0a0f;        /* Background */
}
```

### Fonts
Change in `style.css`:
```css
--font-primary: 'Inter', sans-serif;
```

## 📱 Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark tech theme with glassmorphism
- ✅ Project filtering by category
- ✅ Blog with category tags
- ✅ Smooth animations
- ✅ SEO optimized
- ✅ No build tools required

## 📄 License

Personal portfolio - feel free to use as inspiration!

---

Built with 💙 by Biswajeet Mishra
