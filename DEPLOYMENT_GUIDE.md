# Deployment Guide - Jupiter Institute Admin

## Problem Fixed ✅
The "Unexpected token '<'" error when reloading pages has been fixed by adding proper server configuration for SPA routing.

## What Was The Problem?
Single Page Applications (SPAs) like React handle routing on the client side. When you reload a page like `/admin/test-series/123`, the server was trying to find that exact file and returning HTML instead of JavaScript files, causing the error.

## Solution Applied
Added `.htaccess` file for Apache servers to redirect all non-file requests to `index.html`.

---

## Deployment Instructions by Platform:

### 1️⃣ **Apache Server (Most Common - cPanel, Shared Hosting)**

**Steps:**
1. Build your project: `npm run build`
2. Upload the entire `build/` folder contents to your server's `public_html` or `www` directory
3. The `.htaccess` file is already included and will handle routing automatically

**Verify:**
- The `.htaccess` file should be in the root of your deployed folder
- Apache mod_rewrite must be enabled (usually enabled by default)

---

### 2️⃣ **Nginx Server**

**Steps:**
1. Build your project: `npm run build`
2. Upload `build/` contents to your server (e.g., `/var/www/html`)
3. Update nginx configuration (see `nginx-config-example.conf`)
4. Reload nginx: `sudo nginx -s reload`

**Configuration Location:**
- Usually: `/etc/nginx/sites-available/your-domain`
- Or: `/etc/nginx/nginx.conf`

---

### 3️⃣ **Node.js/Express Server (VPS, AWS, DigitalOcean)**

**Steps:**
1. Install Express: `npm install express`
2. Build your project: `npm run build`
3. Use the included `server.js` file
4. Run: `node server.js`

**For Production:**
```bash
npm install -g pm2
pm2 start server.js --name "admin-panel"
pm2 startup
pm2 save
```

---

### 4️⃣ **Vercel (Easiest)**

**Steps:**
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts

**Or use Vercel Dashboard:**
- Connect your GitHub repo
- Set build command: `npm run build`
- Set output directory: `build`
- Deploy automatically handles routing

---

### 5️⃣ **Netlify**

**Steps:**
1. Drag and drop your `build/` folder to Netlify
2. Or connect GitHub repo
3. Netlify automatically creates `_redirects` file for SPA routing

---

### 6️⃣ **AWS S3 + CloudFront**

**Steps:**
1. Upload `build/` to S3 bucket
2. Enable static website hosting
3. Set error document to `index.html` (important!)
4. Configure CloudFront to redirect errors to `index.html`

---

## Testing After Deployment

✅ **Test these scenarios:**
1. Visit homepage
2. Navigate to any internal page
3. **Reload the page (F5)** - Should NOT show errors
4. Check browser console for errors
5. Test all routes with direct URL access

---

## Common Issues & Solutions

### Issue: Still getting "Unexpected token '<'" error
**Solution:** 
- Verify `.htaccess` is in the deployed folder
- Check if mod_rewrite is enabled: `apache2ctl -M | grep rewrite`
- Clear browser cache (Ctrl+Shift+Delete)

### Issue: CSS/JS not loading
**Solution:**
- Check `package.json` has `"homepage": "."`
- Verify file paths in browser DevTools Network tab
- Ensure static files are not blocked by server

### Issue: API calls failing
**Solution:**
- Update CORS settings on your backend
- Ensure API URLs are correct for production
- Check if HTTPS is required

---

## Important Files Included

1. **`public/.htaccess`** - Will be copied to build/ during `npm run build`
2. **`nginx-config-example.conf`** - Example Nginx configuration
3. **`server.js`** - Node.js Express server for deployment

---

## Quick Deploy Checklist

- [ ] Run `npm run build`
- [ ] Test build locally (serve -s build)
- [ ] Verify `.htaccess` is in build folder
- [ ] Upload to server
- [ ] Test page reload on server
- [ ] Check browser console for errors
- [ ] Test all routes

---

## Need Help?
- Apache: Check error logs at `/var/log/apache2/error.log`
- Nginx: Check error logs at `/var/log/nginx/error.log`
- Browser: Press F12 → Console tab for JavaScript errors
- Network: Press F12 → Network tab to check failed requests

Your build is now production-ready! 🚀
