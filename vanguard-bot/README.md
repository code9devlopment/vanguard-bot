# Vanguard Systems Bot (Upload Ready)

## Commands
- /ping
- /status
- /links
- /report
- /appeal
- /audit (pulls from your website API)

## Setup
1. Upload this folder to GitHub (recommended) OR use it locally.
2. Do NOT upload `.env` to GitHub.
3. On Railway set Variables:
   - TOKEN
   - CLIENT_ID
   - (optional) the URL vars in `.env.example`

## Deploy commands
After the bot is deployed, you must register slash commands once:
- In Railway: open the service → **Shell**
- Run: `npm run deploy`

## Start
Railway will run: `npm start`
