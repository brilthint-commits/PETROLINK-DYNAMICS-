# GitHub Pages Deployment Guide

## PetroLink Dynamics - Live Website Setup

### Quick Start

1. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: main
   - Folder: / (root)
   - Click Save

2. **Your site will be live at:**
   ```
   https://brilthint-commits.github.io/PETROLINK-DYNAMICS-/
   ```

### File Structure

```
PETROLINK-DYNAMICS-/
├── index.html              # Main landing page
├── css/
│   └── styles.css          # Custom styles
├── js/
│   ├── main.js             # Main JavaScript
│   └── tailwind-config.js  # Tailwind configuration
├── .gitignore              # Git ignore rules
└── README.md               # Documentation
```

### Customization

#### Update Contact Information
Edit `index.html` line with WhatsApp link:
```html
<a href="https://wa.me/YOUR_PHONE_NUMBER?text=..." target="_blank">
```

#### Modify Colors
Edit `js/tailwind-config.js` to change the color scheme.

#### Update Content
Edit sections in `index.html`:
- Hero section (line ~60)
- Features section (line ~150)
- Footer (line ~220)

### Performance Tips

1. **Optimize Images:**
   - Use compressed images in `assets/images/`
   - Reference them in `index.html`

2. **Caching:**
   - Add cache-busting to static assets
   - Use CDN links (already configured)

3. **SEO:**
   - Update meta tags in `<head>`
   - Add sitemap.xml
   - Configure robots.txt

### Testing Locally

```bash
# Using Python
python -m http.server 8000

# Visit: http://localhost:8000
```

### Troubleshooting

**Site not showing?**
- Verify repository visibility is public
- Check Pages settings in repository settings
- Wait 1-2 minutes for GitHub to build

**Styles not loading?**
- Clear browser cache (Ctrl+Shift+Del)
- Check file paths in index.html
- Verify CSS file exists in `css/` folder

**Images not showing?**
- Use absolute URLs or relative paths
- Check image file permissions
- Verify CDN links are accessible

### Updates & Deployment

To update the live site:
1. Make changes to files
2. Commit: `git commit -m "Update PetroLink site"`
3. Push: `git push origin main`
4. GitHub Pages auto-deploys in ~1 minute

---
**Last Updated:** 2026-04-02
**Site Status:** Live & Ready