# SONI CREATIONS

A responsive creative-studio website for reel editing, reel shoots and promotions.

## Files
- `index.html` — page structure and booking form
- `style.css` — black/red responsive design
- `script.js` — services, portfolio, booking form and admin dashboard

## Run locally
1. Download and extract the ZIP.
2. Open the `soni_creations` folder.
3. Double-click `index.html` to open it in Chrome.

For a better development workflow, use Visual Studio Code with the Live Server extension.

## Admin dashboard
1. Click **Admin** in the website navigation.
2. Default demo password: `ChangeMe123!`
3. Change `ADMIN_PASSWORD` at the top of `script.js` before using the demo.
4. Manage booking statuses, export bookings as CSV, edit prices, add/remove services and manage portfolio cards.

## Important limitations before public launch
This is a front-end starter/demo. It uses browser `localStorage`:
- A booking is stored only in the browser/device where the customer submitted it.
- The admin dashboard can only see bookings stored in that same browser profile.
- Services and portfolio edits are also local to that browser.
- The password is visible in the JavaScript source and is NOT secure authentication.

For real customers and cross-device admin access, connect a backend/database (for example Firebase or Supabase), add server-side admin authentication, and configure email/WhatsApp notifications. Do not collect real customer details using this demo until that backend is set up.

## Publish with GitHub Pages
1. Create a GitHub repository, e.g. `soni-creations`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site. Your site URL will appear in the Pages settings.

You can edit service prices from the demo admin panel, or change the starter prices in `script.js`.
