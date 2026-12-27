# NUCover — NU Assignment Cover Page Maker

National University (NU), Bangladesh-এর ছাত্রদের জন্য ফ্রি assignment cover page maker।
তথ্য বসাও, live A4 preview দেখো, PDF download করো। Login লাগবে না, কোনো data server-এ যায় না।

## যা যা আছে (Phase 1 + 2 + 3)

- ৪টা template: Classic NU, Modern, Border, Bangla
- Cover-এর ধরন: Assignment, In-course Assignment, Term Paper, Practical / Lab Report
- Form: course title/code, college, department, নিজের নাম/roll/reg/session/program/year, শিক্ষকের নাম/পদবি, তারিখ
- College-এর logo upload
- Live A4 preview (phone-এ Form/Preview tab, PC-তে পাশাপাশি)
- PDF Download / Print (print window-তে "Save as PDF", paper size A4)
- **Profile auto-save:** সব তথ্য browser-এ (localStorage) save থাকে, পরের বার খুললেই ফিরে আসে; কোনো server-এ যায় না
- **Cover history:** PDF নিলে বা "save করো" চাপলে cover history-তে থাকে (সর্বোচ্চ ২০টা), এক click-এ খুলে আবার ব্যবহার করা যায়
- **Group assignment:** তুমিসহ সর্বোচ্চ ৮ জনের নাম + roll cover-এ একসাথে
- **College তালিকা:** NU-এর ৯৭টা পরিচিত college suggestion হিসেবে, না থাকলে নিজে লেখা যায়; department তালিকাও বড় করা
- **SEO:** Google-এর জন্য title/description/keywords, sitemap, robots, Facebook/WhatsApp share preview ছবি, structured data, FAQ section
- **Share button** আর phone-এ install করার মতো manifest + icon
- **Cloudflare Pages deploy pack:** static export (`out/`), `wrangler.toml`, ধাপে ধাপে `DEPLOY.md`

## নিজের PC-তে চালানো

```bash
npm install
npm run dev
```

তারপর browser-এ http://localhost:3000 খোলো।

## Tech

Next.js + TypeScript + Tailwind CSS। Backend নেই।
Deploy: Cloudflare Pages — ধাপগুলো `DEPLOY.md`-তে। লক্ষ্য link: https://nucover.pages.dev

Made by MD Naimur Rahman. এটি National University-এর অফিসিয়াল website নয়।
