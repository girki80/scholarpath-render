# 📖 ScholarPath — Complete Beginner Deployment Guide
## Using Render + GitHub (No Terminal Required — Everything in Your Browser)

---

## 🧒 IMAGINE THIS FIRST

Think of your website like a shop you built inside your house.
Right now, nobody outside can see it.
This guide helps you move that shop to a busy street (the internet)
so millions of people can visit it — and Google pays you when they do.

We use THREE free services:
- 🐙 **GitHub** = The safe box where your shop files are stored online
- 🗄️ **Neon** = The filing cabinet where scholarship data is kept
- 🚀 **Render** = The street where your shop opens for the world to see

---

## 📋 WHAT YOU WILL DO (Overview)

1. Create a GitHub account and upload your files
2. Create a Neon database and set it up
3. Get your Anthropic AI key
4. Connect everything to Render and go live
5. Apply for Google AdSense to earn money

**Time needed:** About 45–60 minutes the first time.
**Difficulty:** If you can use WhatsApp, you can do this.

---

## ✅ PART 1 — SET UP GITHUB (Your File Storage)

GitHub is where your website files live online. Think of it as Google Drive but for websites.

### Step 1.1 — Create a GitHub Account

1. Open your browser and go to: **https://github.com**
2. Click the big **"Sign up"** button
3. Enter your email address
4. Create a password (write it down somewhere safe)
5. Choose a username — this will appear in your website link, so pick something professional like **yourname** or **scholarpath-ng**
6. Click **"Create account"**
7. Check your email and click the verification link GitHub sends you
8. You now have a GitHub account ✅

---

### Step 1.2 — Create a New Repository (Your Project Folder)

A repository is like a folder on GitHub that holds all your website files.

1. After logging in, look at the top-right corner and click the **"+"** button
2. Click **"New repository"**
3. In the **"Repository name"** box, type: **scholarpath**
4. Make sure **"Public"** is selected (this is required for free Render deployment)
5. Check the box that says **"Add a README file"**
6. Click the green **"Create repository"** button
7. You will see a page with just one file (README.md) — this is your empty project folder ✅

---

### Step 1.3 — Upload Your Files to GitHub

Now you will add all the ScholarPath files one by one. This takes a few minutes but you only do it once.

**IMPORTANT: You must create the correct folder structure.**
GitHub lets you create folders by typing a slash (/) in the filename.

Here is the order to create files. For each file:
- Click **"Add file"** → **"Create new file"**
- Type the file path and name exactly as shown
- Copy and paste the content from your downloaded files
- Click **"Commit new file"** (green button at the bottom)

#### Files to create (in this order):

---

**FILE 1:** `package.json`
- Click Add file → Create new file
- In the filename box type: `package.json`
- Copy the entire content from your `package.json` file and paste it in
- Scroll down, click **"Commit new file"**

---

**FILE 2:** `next.config.js`
- Click Add file → Create new file
- Filename: `next.config.js`
- Paste the content, commit

---

**FILE 3:** `render.yaml`
- Click Add file → Create new file
- Filename: `render.yaml`
- Paste the content, commit

---

**FILE 4:** `.gitignore`
- Click Add file → Create new file
- Filename: `.gitignore`
- Paste the content, commit

---

**FILE 5:** `app/globals.css`
- Click Add file → Create new file
- In the filename box, type: `app/` then type `globals.css`
  (typing the slash automatically creates the app folder)
- Paste the content, commit

---

**FILE 6:** `app/layout.js`
- Click Add file → Create new file
- Filename: `app/layout.js`
- Paste the content, commit

---

**FILE 7:** `app/page.js`  ← This is the biggest and most important file
- Click Add file → Create new file
- Filename: `app/page.js`
- Paste the entire content, commit

---

**FILE 8:** `app/about/page.js`
- Click Add file → Create new file
- Filename: `app/about/page.js`
  (typing app/about/ creates the about folder automatically)
- Paste the content, commit

---

**FILE 9:** `app/privacy/page.js`
- Click Add file → Create new file
- Filename: `app/privacy/page.js`
- Paste the content, commit

---

**FILE 10:** `app/contact/page.js`
- Click Add file → Create new file
- Filename: `app/contact/page.js`
- Paste the content, commit

---

**FILE 11:** `app/api/scholarships/route.js`
- Click Add file → Create new file
- Filename: `app/api/scholarships/route.js`
- Paste the content, commit

---

**FILE 12:** `app/api/scrape/route.js`
- Click Add file → Create new file
- Filename: `app/api/scrape/route.js`
- Paste the content, commit

---

**FILE 13:** `lib/db.js`
- Click Add file → Create new file
- Filename: `lib/db.js`
- Paste the content, commit

---

**FILE 14:** `lib/scraper.js`
- Click Add file → Create new file
- Filename: `lib/scraper.js`
- Paste the content, commit

---

After all 14 files are uploaded, your GitHub repository should look like this:

```
scholarpath/
├── app/
│   ├── about/page.js
│   ├── api/
│   │   ├── scholarships/route.js
│   │   └── scrape/route.js
│   ├── contact/page.js
│   ├── globals.css
│   ├── layout.js
│   ├── page.js
│   └── privacy/page.js
├── lib/
│   ├── db.js
│   └── scraper.js
├── .gitignore
├── next.config.js
├── package.json
├── render.yaml
└── README.md
```

**Your GitHub files are ready ✅**

---

## ✅ PART 2 — SET UP YOUR NEON DATABASE

Neon is where all your scholarship listings are stored. Think of it as a big smart spreadsheet that lives on the internet.

### Step 2.1 — Create a Neon Account

1. Go to: **https://neon.tech**
2. Click **"Sign Up"**
3. You can sign up with your Google account (easiest) or with email
4. Once inside, you are on the Neon dashboard

---

### Step 2.2 — Create Your Database Project

1. Click the **"New Project"** button
2. In the **"Project name"** box, type: **scholarpath**
3. For **"Database name"**, leave it as **neondb** (default is fine)
4. For **"Region"**, choose **EU West** — it is closest to Nigeria
5. Click **"Create Project"**
6. A window appears showing your connection details — **do not close this window yet!**

---

### Step 2.3 — Copy Your Connection String (VERY IMPORTANT)

On the screen that just appeared:

1. Look for the section that says **"Connection string"**
2. You will see a long text that starts with `postgresql://`
3. It looks something like this:
   ```
   postgresql://neondb_owner:abc123@ep-cool-name.eu-west-2.aws.neon.tech/neondb?sslmode=require
   ```
4. Click the **copy icon** next to it (or select all and copy)
5. **Paste this into Notepad, your phone notes, or WhatsApp yourself** — you need it in Part 4

---

### Step 2.4 — Create Your Database Table

1. In the Neon dashboard, look at the left sidebar
2. Click **"SQL Editor"**
3. You will see a blank text area
4. Open the file called **DATABASE_SETUP.sql** from your ScholarPath folder
5. Select all the text in it (Ctrl+A) and copy it (Ctrl+C)
6. Click inside the Neon SQL Editor text area
7. Paste the text (Ctrl+V)
8. Click the **"Run"** button (it looks like a play button ▶)
9. Wait a few seconds
10. At the bottom you should see: **"Database ready! 5 scholarships loaded."**

**Your database is set up ✅**

---

## ✅ PART 3 — GET YOUR ANTHROPIC API KEY

This key lets your website use Claude AI to automatically find new scholarships every day.

1. Go to: **https://console.anthropic.com**
2. Click **"Sign Up"** and create an account with your email
3. Verify your email address
4. Once logged in, look at the left sidebar
5. Click **"API Keys"**
6. Click **"Create Key"**
7. In the name box, type: **scholarpath**
8. Click **"Create Key"**
9. A key appears on screen — it starts with **sk-ant-...**
10. **COPY IT IMMEDIATELY and save it in your Notepad or phone notes**
11. ⚠️ This key will NEVER be shown again after you close this screen

**Your AI key is ready ✅**

---

## ✅ PART 4 — DEPLOY ON RENDER

Render is the service that puts your website on the internet. It is reliable and your site will not sleep on the free tier (unlike the old Render free tier — you are using the paid-ish Web Service which stays awake).

### Step 4.1 — Create a Render Account

1. Go to: **https://render.com**
2. Click **"Get Started"**
3. Click **"Continue with GitHub"** — this connects Render to your GitHub
4. Approve the connection when GitHub asks
5. You are now inside your Render dashboard

---

### Step 4.2 — Create a New Web Service

1. Click the **"New +"** button at the top of the Render dashboard
2. Click **"Web Service"**
3. You will see a list of your GitHub repositories
4. Find **scholarpath** and click **"Connect"**

---

### Step 4.3 — Configure Your Web Service

Fill in these settings on the next screen:

| Setting | What to type |
|---|---|
| **Name** | scholarpath |
| **Region** | Frankfurt (EU) — closest to Nigeria |
| **Branch** | main |
| **Runtime** | Node |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start` |
| **Instance Type** | Free (for now) |

---

### Step 4.4 — Add Your Secret Environment Variables

This is the most important step. Scroll down on the same page until you see **"Environment Variables"**.

Click **"Add Environment Variable"** and add these THREE variables:

**Variable 1:**
- Key: `DATABASE_URL`
- Value: Paste your Neon connection string from Step 2.3

**Variable 2:**
- Key: `ANTHROPIC_API_KEY`
- Value: Paste your Anthropic key from Part 3

**Variable 3:**
- Key: `SCRAPE_SECRET`
- Value: Make up any password you want, for example: `MyScholar2025`
  (Write this down — you need it later)

**Variable 4:**
- Key: `NODE_ENV`
- Value: `production`

---

### Step 4.5 — Deploy!

1. Scroll to the bottom of the page
2. Click the big **"Create Web Service"** button
3. Render will start building your website
4. You will see logs scrolling on screen — this is normal
5. Building takes about **3–5 minutes**
6. When it says **"Your service is live"** with a green dot — you are done!
7. Click the link at the top that looks like: **https://scholarpath.onrender.com**

**YOUR WEBSITE IS LIVE ON THE INTERNET! 🎉**

---

## ✅ PART 5 — FILL YOUR SITE WITH SCHOLARSHIPS

Your site is live but we need to run the AI scraper to add more real scholarships.

1. Open your browser
2. Go to this URL — replace the parts in CAPITALS with your actual values:
   ```
   https://YOUR-SITE-NAME.onrender.com/api/scrape?key=YOUR_SCRAPE_SECRET
   ```
   Example:
   ```
   https://scholarpath.onrender.com/api/scrape?key=MyScholar2025
   ```
   ⚠️ Use POST method — you can do this from Render's dashboard:
   - Go to Render dashboard → your service → **"Shell"** tab
   - Type: `curl -X POST "https://your-site.onrender.com/api/scrape?key=MyScholar2025"`
   - Press Enter and wait 30–60 seconds

3. You should see: `{"success":true,"saved":15}` or similar
4. Refresh your website — new scholarships appear! ✅

**TIP:** Render free tier does sleep after 15 minutes of no traffic. To avoid this, consider upgrading to the $7/month Render plan — worth it once you start earning from AdSense.

---

## ✅ PART 6 — ADD YOUR EXTRA PAGES (For AdSense Approval)

Google AdSense requires your site to have About, Privacy, and Contact pages before they approve you. These are already in your files (you created them in Part 1). Test them:

- Visit: **https://your-site.onrender.com/about**
- Visit: **https://your-site.onrender.com/privacy**
- Visit: **https://your-site.onrender.com/contact**

All three should load correctly. ✅

---

## ✅ PART 7 — APPLY FOR GOOGLE ADSENSE

This is how you start earning money.

### Before applying, make sure:
- [ ] Your site has been live for at least 3–4 weeks
- [ ] Real people have visited (share on WhatsApp, Facebook, LinkedIn)
- [ ] The About, Privacy, and Contact pages all work
- [ ] You have real scholarship listings showing on your site
- [ ] Your site loads fast and looks professional

### How to apply:
1. Go to: **https://adsense.google.com**
2. Click **"Get started"**
3. Enter your website URL
4. Connect your Google account
5. Fill in your payment details (for receiving money)
6. Google reviews your site — takes **1 to 14 days**
7. When approved, Google sends you a code

### After AdSense approves you:
1. Go to your **scholarpath** repository on GitHub
2. Click **app/layout.js** to open it
3. Click the pencil ✏️ icon to edit
4. Find the comment that says **ADSENSE** and replace it with the code Google gives you
5. Click **"Commit changes"**
6. Render automatically redeploys your site within 3–5 minutes

---

## ✅ PART 8 — GET PEOPLE TO VISIT YOUR SITE

AdSense only pays when people visit. Here is how to attract Nigerian students:

### Share it everywhere:
- Post in **NYSC WhatsApp groups** — they love scholarship information
- Share in **Nigerian Students Abroad** Facebook groups
- Post on **LinkedIn** once a week with a new scholarship you found
- Share in **university department WhatsApp groups**
- Tell teachers and lecturers to share it with students

### Best message to share:
> "I found a free website with updated scholarships for Nigerian students, plus IELTS tips, visa guides, and free courses. Check it out: [your link]"

---

## 🔧 IF SOMETHING GOES WRONG

| Problem you see | What it means | What to do |
|---|---|---|
| Build failed on Render | A file has an error | Click "Logs" in Render to see the exact error, then fix that file on GitHub |
| Site loads but shows error | Missing environment variable | Go to Render → Environment → check all 4 variables are there |
| No scholarships showing | Database is empty | Run the scraper URL from Part 5 |
| "Cannot connect to database" | Wrong DATABASE_URL | Copy the Neon connection string again and update it in Render environment |
| About/Privacy/Contact page gives 404 | Files not created properly | Go to GitHub and check the files exist in the correct folders |
| Site sleeps and is slow | Render free tier | Share your site more to get traffic, or upgrade to $7/month plan |

---

## 💰 REALISTIC EARNINGS TIMELINE

| Month | Visitors per Month | Estimated Earnings |
|---|---|---|
| 1–2 | 500–2,000 | ₦0 (building content, getting approved) |
| 3–4 | 3,000–8,000 | ₦3,000–₦10,000 |
| 5–6 | 10,000–20,000 | ₦12,000–₦30,000 |
| 7–12 | 30,000–60,000 | ₦40,000–₦100,000+ |

The more sections you add and the more you share it, the faster it grows.

---

## 📁 YOUR FILES AND WHAT THEY DO

| File | What it does — in simple terms |
|---|---|
| `app/page.js` | The entire website — all 5 sections live here |
| `app/layout.js` | The frame around the website (title, font, AdSense) |
| `app/globals.css` | Basic look and feel rules |
| `app/about/page.js` | Your About page — required for AdSense |
| `app/privacy/page.js` | Your Privacy Policy — required for AdSense |
| `app/contact/page.js` | Your Contact page — required for AdSense |
| `app/api/scholarships/route.js` | When your site asks for scholarships, this fetches them from the database |
| `app/api/scrape/route.js` | This triggers the AI to go and find new scholarships |
| `lib/db.js` | The bridge between your website and the Neon database |
| `lib/scraper.js` | The AI brain that visits scholarship websites and saves what it finds |
| `DATABASE_SETUP.sql` | Run this in Neon once to create your scholarship table |
| `render.yaml` | Tells Render how to build and run your site |
| `next.config.js` | Technical settings for your website framework |
| `package.json` | The shopping list of all code libraries your site needs |
| `.gitignore` | Tells GitHub which files to never upload (like passwords) |

---

## 🎓 YOU DID IT!

Your ScholarPath website is now:
- ✅ Live on the internet — people can visit it right now
- ✅ Has 5 useful sections Nigerian students need
- ✅ AI finds new scholarships automatically
- ✅ Has About, Privacy and Contact pages (AdSense ready)
- ✅ Works on phones, tablets and computers
- ✅ Has AdSense ad slots ready to earn money

**Now go share it with every Nigerian student you know!**

---
*ScholarPath · Built with Next.js · Neon PostgreSQL · Anthropic Claude · Deployed on Render*
