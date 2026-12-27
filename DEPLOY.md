# NUCover — Cloudflare Pages-এ Live করার ধাপ

লক্ষ্য link: **https://nucover.pages.dev**
(নামটা খালি আছে কিনা project বানানোর সময়ই নিশ্চিত হবে। না পেলে `nucover-bd` জাতীয় নাম নাও, তারপর নিচের ৪ নম্বর ধাপ দেখো।)

## পথ ১: GitHub থেকে (সাজানো পথ, পরে update সহজ)

1. GitHub-এ নতুন repo বানাও, নাম দাও `NUCover`
2. এই project-এর সব file repo-তে push করো
   (`node_modules`, `.next`, `out` push হবে না, `.gitignore`-এ দেওয়া আছে)
3. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
4. `NUCover` repo বেছে নাও, তারপর বসাও:
   - Project name: `nucover`
   - Production branch: `main`
   - Framework preset: `Next.js` (না থাকলে None)
   - Build command: `npm run build`
   - Build output directory: `out`
5. **Save and Deploy** চাপো। ১–২ মিনিটে link live হবে।
6. এরপর থেকে GitHub-এ push দিলেই site নিজে থেকে update হবে।

## পথ ২: সরাসরি upload (GitHub ছাড়া, তাড়াতাড়ি)

1. নিজের PC-তে চালাও: `npm install` তারপর `npm run build`
2. Project-এ `out` নামে folder তৈরি হবে
3. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**
4. Project name `nucover` দিয়ে `out` folder-টা upload করো

## Link বদলালে যা করতে হবে

Deploy-এর পর আসল link যদি `nucover.pages.dev` না হয়ে অন্য কিছু হয়:

1. `src/app/layout.tsx` file-এর উপরের দিকে `SITE_URL` line-এ আসল link বসাও
2. আবার push / upload করো

এতে Google search আর Facebook/WhatsApp share preview-তে ঠিক link যাবে।

## Live হওয়ার পর check

- [ ] Link খুলে cover বানিয়ে PDF download হয় কিনা
- [ ] Phone-এ খুলে Form/Preview ঠিক আছে কিনা
- [ ] WhatsApp/Facebook-এ link পাঠালে ছবিসহ preview আসে কিনা
- [ ] Google Search Console-এ site যোগ করে sitemap জমা দাও: `তোমার-link/sitemap.xml`
