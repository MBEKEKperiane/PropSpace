# Submitting PropSpace

I can't push to GitHub or fill in the Google Form myself — those need your accounts. Here's
exactly what to do.

## 1. Make sure it runs locally first

Follow the "Getting started" section in `README.md`. Register an account, create a listing,
edit it, delete it, log out, confirm the public feed still loads without being logged in.
If something breaks, fix it (or come back here) before you submit — a project that doesn't
run will cost you marks regardless of how the code reads.

## 2. Create the GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Name it something like `propspace` — make sure **Public** is selected
3. Don't initialize with a README (you already have one) — leave it empty
4. Click **Create repository**

## 3. Push your code

From the `PropSpace` folder (the one containing `backend/`, `frontend/`, `README.md`):

```bash
git init
git add .
git commit -m "PropSpace: full-stack property listing app"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

Replace `<your-username>` and `<your-repo-name>` with your actual GitHub username and the
repo name you chose.

**Double-check `.env` is NOT in the repo** — `.gitignore` already excludes it, but confirm
on GitHub.com after pushing. Only `.env.example` should be visible.

## 4. Verify on GitHub

Open your repo URL in a browser and confirm:
- `backend/` and `frontend/` folders are both there with all their files
- `README.md` renders on the repo's main page
- The repo is public (check repo Settings → General if unsure)

## 5. Submit the form

1. Copy your repository URL, e.g. `https://github.com/<your-username>/propspace`
2. Open the form: https://forms.gle/iNVWSozYFX2BoKqaA
3. Paste the URL and fill in your required personal info
4. Keep the repo public until grading is complete

## A note before you submit

Since you'll likely be asked to explain or defend this project, it's worth walking through
the code yourself first — especially the ownership checks in `propertyController.js`, the
JWT flow in `authController.js` / `auth.js` middleware, and the route guard in
`ProtectedRoute.jsx`. I'm happy to go through any of it with you in more depth.
