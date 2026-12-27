# Aditya Dahake: Portfolio (MongoDB, Express, React, Node)

## Run on your computer
Needs Node.js 20.19 or newer (install the current LTS from nodejs.org).

1. Unzip, then open the `portfolio` folder in VS Code and open a terminal.
2. `npm run install:all`
3. Copy `server/.env.example` to `server/.env`. Set `MONGODB_URI` (Atlas string from below, or a local MongoDB) and `ADMIN_KEY`.
4. `npm run dev`
5. Open http://localhost:5173. Your message inbox is at http://localhost:5173/admin.

The site still opens without a database; only the contact form and inbox need it.

## Deploy (free)

### 1. Database: MongoDB Atlas
1. Sign up at https://www.mongodb.com/atlas and create a free cluster.
2. Database Access: add a database user with a strong password.
3. Network Access: allow `0.0.0.0/0` so your host can connect (the password protects the database).
4. Connect > Drivers: copy the connection string, insert the password and add `portfolio` as the database name:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/portfolio`

### 2. Code: GitHub
Create an empty repository named `portfolio`, then in the project folder:

    git init
    git add .
    git commit -m "Portfolio website"
    git branch -M main
    git remote add origin https://github.com/adityadahake25/portfolio.git
    git push -u origin main

### 3. Hosting: Render
1. Sign up at https://render.com with GitHub.
2. New > Blueprint, pick the repository (it reads `render.yaml`).
3. Enter `MONGODB_URI` and `ADMIN_KEY`. Leave the Resend and Telegram values empty if you do not want alerts.
4. Deploy. Your site is at the `onrender.com` address shown.

Every later `git push` redeploys the site.

### Good to know
- A free Render service sleeps after 15 minutes without visitors, and the next visit takes about a minute. See https://render.com/docs/free
- Free Render services block email over SMTP, so alerts use Resend's web API. With Resend's test sender, set `NOTIFY_EMAIL` to the address of your Resend account.
- After deploying, change `og:image` in `client/index.html` to the full URL (`https://your-site/og-image.jpg`) so link previews show your photo.

## Deploy on Vercel (free, personal use)
1. In MongoDB Atlas > Network Access, allow `0.0.0.0/0` (Vercel has no fixed IP), and use a long database password.
2. Sign up at https://vercel.com with GitHub and choose the Hobby plan.
3. Add New > Project > import this repository. Keep the root directory and settings as they are.
4. Under Environment Variables add `MONGODB_URI` and `ADMIN_KEY`, plus any alert keys below.
5. Deploy. Every later `git push` redeploys the site.

## Get an alert for each new message
Put these in `server/.env` for your computer, and in your host's environment variables for the live site. Restart the server after changing `.env`.

**Email**
1. Sign up at https://resend.com with the address that should receive alerts.
2. Create an API key.
3. Set `RESEND_API_KEY` to the key and `NOTIFY_EMAIL` to that address.

**Phone (Telegram)**
1. In Telegram, open `@BotFather`, send `/newbot` and follow the steps. Copy the token.
2. Open your new bot and press **Start**.
3. In a browser, open `https://api.telegram.org/bot<token>/getUpdates` and copy the number in `"chat":{"id":...}`.
4. Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.

Keep the token and API key private.

## Edit your content
- All text, projects and links: `client/src/data/portfolio.js`
- Photo: `client/public/aditya.webp`
- Resume: replace `client/public/Aditya-Dahake-Resume.pdf`
- Colours: the variables at the top of `client/src/styles.css`
