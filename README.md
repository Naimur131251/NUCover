<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/logo-lockup-dark.svg" />
    <img src="public/brand/logo-lockup.svg" alt="NUCover Logo" width="380" />
  </picture>

  <h1>NUCover — NU Assignment Cover Page Maker</h1>

  <p>
    <strong>Free, instant, and privacy-first assignment cover page generator for National University (NU) students of Bangladesh.</strong><br />
    জাতীয় বিশ্ববিদ্যালয়ের ছাত্রদের জন্য ফ্রি অ্যাসাইনমেন্ট কভার পেজ মেকার — তথ্য বসাও, লাইভ A4 প্রিভিউ দেখো, এবং এক ক্লিকে PDF ডাউনলোড করো।
  </p>

  <p>
    <a href="https://nucover.pages.dev">
      <img src="public/brand/live-demo-badge.svg" alt="Live Demo" height="28" />
    </a>
    <a href="LICENSE">
      <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="License: MIT" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  </p>

  <br />

  <img src="public/brand/share-image.png" alt="NUCover Preview" width="760" />
</div>

<br />

## 🎯 Overview

**NUCover** eliminates the hassle of formatting assignment cover pages in MS Word or Google Docs. Built specifically for National University (NU) students in Bangladesh, it lets you pick an academic template, enter your details, and export a clean, print-ready **A4 PDF** in seconds—with **no login required** and **zero server data collection**.

---

## ✨ Key Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎨 Templates & Formats</h3>
      <ul>
        <li><strong>100 Named Templates:</strong> Every design has its own searchable name (Classic NU, Royal Blue Minimal, Crimson Ribbon…) so friends can find the exact same design.</li>
        <li><strong>16 Border Designs:</strong> None, Double Line, Corner Design, Diamond Corners and more — mix any border with any template.</li>
        <li><strong>Bangla Toggle:</strong> Switch all cover labels to Bangla on any template with one button.</li>
        <li><strong>Design Share Link:</strong> Copy a link and your friend opens the exact same template + border + Bangla setting (no personal data in the link).</li>
        <li><strong>4 Academic Cover Types:</strong> Assignment, In-course Assignment, Term Paper, and Practical / Lab Report.</li>
        <li><strong>Custom College Logo:</strong> Upload and position your own college emblem directly onto the cover.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>⚡ Smart Student Workflow</h3>
      <ul>
        <li><strong>97 NU Colleges Built-In:</strong> Instant autocomplete suggestions for NU colleges and departments (with custom text support).</li>
        <li><strong>Group Assignments:</strong> Add up to <strong>8 group members</strong> (Name & Roll) neatly formatted on a single cover.</li>
        <li><strong>Live A4 Preview:</strong> Real-time updates as you type—split view on desktop and Form/Preview tabs on mobile.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>💾 Local Auto-Save</h3>
      <ul>
        <li><strong>Profile Auto-Save:</strong> Your name, roll, registration, session, and college stay saved in your browser so you only update the course next time.</li>
        <li><strong>Last Cover Remembered:</strong> Your most recent cover auto-saves in the browser, so when you visit again everything is right where you left it.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>📱 Print-Ready & PWA Support</h3>
      <ul>
        <li><strong>Clean A4 PDF Export:</strong> One-click print/download with exact A4 dimensions and zero unwanted browser headers or footers.</li>
        <li><strong>Installable & Shareable:</strong> Built-in Web App Manifest to install on your phone like a native app, plus quick sharing with classmates.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🚀 How It Works

1. **Choose a Template & Type:** Select from *Classic NU*, *Modern*, *Border*, or *Bangla*, and pick your document type.
2. **Fill in Your Details:** Enter course info, student credentials (or group members), and teacher details.
3. **Preview & Export PDF:** Verify the live A4 layout and click **Download / Print PDF** to get a submission-ready file.

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org) | App Router with Static Site Export (`output: 'export'`) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org) | Type-safe form state and template rendering |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) | Responsive UI and exact A4 print media styling |
| **Typography** | Hind Siliguri & Noto Serif Bengali | Crisp English & Bengali academic typography |
| **Storage** | Browser `localStorage` | 100% client-side auto-save of your last cover |
| **Hosting** | [Cloudflare Pages](https://pages.cloudflare.com) | Fast global static edge deployment |

---

## 💻 Local Development

Clone the repository and run the development server locally:

```bash
# 1. Clone the repository
git clone https://github.com/Naimur131251/NUCover.git

# 2. Navigate to the project directory
cd NUCover

# 3. Install dependencies
npm install

# 4. Start the local dev server
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the app.

---

## ☁️ Deployment (Cloudflare Pages)

NUCover compiles to a purely static bundle inside the `out/` directory and includes a pre-configured `wrangler.toml`.

- **Build Command:** `npm run build`
- **Build Output Directory:** `out`

For detailed step-by-step instructions (in Bangla), check out **[DEPLOY.md](DEPLOY.md)**.

---

## 🔒 Privacy Guarantee

NUCover operates with **zero backend servers and zero user accounts**. Every piece of personal information—including your name, roll number, registration number, and uploaded college logo—remains strictly inside your own device's browser (`localStorage`). Nothing is ever transmitted over the network.

---

## 👨‍💻 Author

**MD Naimur Rahman**
Full-Stack Web Developer — Rajshahi, Bangladesh

- **GitHub:** [@Naimur131251](https://github.com/Naimur131251)
- **LinkedIn:** [in/naimur456](https://linkedin.com/in/naimur456)

---

## 📄 License & Disclaimer

- Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.
- **Disclaimer:** *NUCover is an independent, free utility created to help students. It is not affiliated with or officially endorsed by the National University, Bangladesh.*
