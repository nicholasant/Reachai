# Reach.ai

Cold emails that actually get replies — powered by Claude AI.

## Setup

```bash
cd ~/progetti/reachai
npm install
cp .env.local.example .env.local
# edit .env.local and paste your Anthropic API key
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel

```bash
# First time
npx vercel

# Add your API key as an env var
npx vercel env add ANTHROPIC_API_KEY

# Deploy
npx vercel --prod
```

Or connect the repo in the Vercel dashboard and add `ANTHROPIC_API_KEY` under Project → Settings → Environment Variables.

## Stack

- Next.js 14 (App Router)
- Claude claude-haiku-4-5-20251001 via streaming API route (key never exposed to browser)
- Zero external dependencies beyond Anthropic SDK
- Deployed on Vercel Edge runtime

## Monetization

- Stripe for subscriptions (add `/api/stripe` route)
- Supabase for auth + usage tracking
- Rate limit by plan in the `/api/generate` route using user session
