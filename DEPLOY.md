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
│   └── styles.css          # Custom styles (responsive design)
├── js/
│   ├── main.js             # Main JavaScript (smooth scroll, animations)
│   └── tailwind-config.js  # Tailwind configuration (color scheme)
├── .gitignore              # Git ignore rules
├── README.md               # Project documentation
└── DEPLOY.md               # This deployment guide
```

### Customization

#### Update Contact Information
Edit `index.html` line with WhatsApp link:
```html
<a href="https://wa.me/YOUR_PHONE_NUMBER?text=..." target="_blank">
```

#### Modify Colors
Edit `js/tailwind-config.js` to change the color scheme, or directly modify CSS variables in `css/styles.css` (lines 11-22).

#### Update Content
Edit sections in `index.html`:
- Hero section (lines 18-24)
- Features section / Bento Grid (lines 31-37)
- Footer (lines 38-40)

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
- Ensure `index.html` is in the root directory

**Styles not loading?**
- Clear browser cache (Ctrl+Shift+Del)
- Check file paths in `index.html` (should be `href="css/styles.css"`)
- Verify CSS file exists in `css/` folder
- Check browser console for 404 errors

**JavaScript not working?**
- Verify `js/main.js` is linked in `index.html` before closing `</body>` tag
- Check browser console for JavaScript errors
- Ensure WhatsApp button has ID `whatsapp-btn` in HTML
- Update phone number in `js/main.js` line 21

**WhatsApp button not functional?**
- Replace `1234567890` with your actual phone number (include country code)
- Test the link: `https://wa.me/YOUR_NUMBER?text=Your%20message`
- Ensure button has both `id="whatsapp-btn"` and `href` attribute

### Updates & Deployment

To update the live site:
1. Make changes to files
2. Commit: `git commit -m "Update PetroLink site"`
3. Push: `git push origin main`
4. GitHub Pages auto-deploys in ~1 minute

---
**Last Updated:** 2026-04-10
**Site Status:** Live & Ready
**Recent Updates:** Fixed CSS linking, JavaScript integration, WhatsApp button ID alignment, and added missing configuration files