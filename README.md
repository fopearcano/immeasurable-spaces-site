# Immeasurable Spaces Website

Official companion site for the Immeasurable Spaces graphic novel project.

## Quick Start

### Prerequisites

- [Hugo](https://gohugo.io/installation/) (Extended version recommended)
- Git

### Installation

**Ubuntu:**
```bash
sudo snap install hugo
```

**Windows (PowerShell as admin):**
```powershell
winget install Hugo.Hugo.Extended
```

### Local Development

```bash
# Clone the repository
git clone https://github.com/YOUR-USERNAME/immeasurable-spaces-site.git
cd immeasurable-spaces-site

# Start development server
hugo server -D

# Open http://localhost:1313 in your browser
```

### Building for Production

```bash
hugo
```

The site will be generated in the `public/` directory.

---

## Site Structure

```
content/
├── news/                    # Project updates and announcements
├── world-of-odysseys/       # Deep dives into science, philosophy, literature
│   ├── science/
│   ├── philosophy/
│   └── literature/
├── tekne/                   # Creative process and tools
├── solaris-ai/              # AI and consciousness explorations
└── visual-archive/          # Gallery and concept art
```

---

## Creating Content

### New Post

```bash
hugo new news/my-post-title.md
hugo new world-of-odysseys/my-article.md
hugo new tekne/my-process.md
hugo new solaris-ai/my-exploration.md
```

### Post Front Matter

```yaml
---
title: "Post Title"
date: 2026-01-08
description: "Brief description for previews"
image: "/images/featured.jpg"        # Optional featured image
sources: ["science", "philosophy"]   # For World of Odysseys: science, philosophy, literature
tags: ["tag1", "tag2"]
draft: false
---
```

### Visual Archive Images

Add images to the Visual Archive section by either:

1. Creating individual posts with `image:` front matter
2. Or adding to `content/visual-archive/_index.md`:

```yaml
---
title: "Visual Archive"
images:
  - src: "/gallery/image1.jpg"
    caption: "Description of image"
  - src: "/gallery/image2.jpg"
    caption: "Another image"
---
```

---

## Configuration

### Enabling/Disabling Sections

In `hugo.toml`, toggle sections on/off:

```toml
[params.sections]
  news = true
  world_of_odysseys = true
  tekne = true
  solaris_ai = true
  visual_archive = true
```

### Telegram Integration (Optional)

To auto-post news to a Telegram channel, configure:

```toml
[params.telegram]
  enabled = true
  channel = "@your_channel"
  bot_token = "your_bot_token"  # Keep secret! Use environment variables in production
```

*Note: Telegram integration requires additional server-side setup (webhook or scheduled job).*

---

## Deployment

### Netlify (Recommended)

1. Push to GitHub
2. Connect repository to Netlify
3. Build settings are auto-detected from `netlify.toml`
4. Add custom domain in Netlify settings

### GitHub Pages

1. Set `baseURL` in `hugo.toml` to your GitHub Pages URL
2. Build with `hugo`
3. Push `public/` to `gh-pages` branch

---

## Customization

### Colors

Edit CSS variables in `themes/is-theme/static/css/style.css`:

```css
:root {
  --color-bg: #000000;
  --color-primary: #00ff88;
  /* ... */
}
```

### Fonts

Change font imports in `themes/is-theme/layouts/_default/baseof.html` and update CSS variables.

---

## License

Content © Immeasurable Spaces. Theme code MIT licensed.
