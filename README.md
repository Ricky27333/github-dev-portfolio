# Ricky27333 / konduri-sumiyonu — GitHub Developer Profile Portfolio (MERN)

A **GitHub Dark Developer Profile** portfolio built with the **MERN Stack** (**MongoDB + Express + React + Node.js**) for **Konduri Sumiyonu**.

## Features
- **GitHub Dark (`#0D1117`) UI:** Two-column developer profile with Konduri's photo, `README.md` bio card, Pinned Repositories grid, language color dots, Engineering Milestones timeline, Skills & Verified Badges, and "Open an Inquiry" issue-style contact form.
- **MongoDB Persistence:** Stores catalog data, visitor-starred repositories (`/api/stars/toggle` & `/api/projects/:slug/star`), and submitted inquiries (`/api/inquiries`).

## Run Locally
```powershell
npm install
npm --prefix client install
npm run build
npm start
```
Open `http://localhost:5000`.
