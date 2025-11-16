# Quick Start - Deploy in 10 Minutes

Follow these steps to get your PILLAR Dashboard deployed quickly.

## Step 1: Set Up Database (5 minutes)

### Option A: Neon (Recommended - Free Tier Available)

1. Go to [neon.tech](https://neon.tech)
2. Sign up and create a new project
3. Copy your connection string - it looks like:
   ```
   postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```
4. Save this - you'll need it for environment variables

### Option B: Supabase (Also Free)

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings > Database
4. Copy the "Connection string" under "Connection pooling"

## Step 2: Deploy to Vercel (3 minutes)

```bash
# Install Vercel CLI if not already installed
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

When prompted:
- **Project name**: `pillar-dashboard` (or your choice)
- **Link to existing project?**: No (unless you already created one)
- **Override settings?**: No

Your app will be deployed! Copy the deployment URL.

## Step 3: Add Environment Variables (2 minutes)

Go to your Vercel dashboard or use the CLI:

```bash
# Add DATABASE_URL
vercel env add DATABASE_URL production
# Paste your Neon/Supabase connection string when prompted

# Add Twilio credentials (get from twilio.com/console)
vercel env add TWILIO_ACCOUNT_SID production
vercel env add TWILIO_AUTH_TOKEN production
vercel env add TWILIO_WHATSAPP_NUMBER production

# Add NextAuth configuration
vercel env add NEXTAUTH_URL production
# Use your Vercel deployment URL: https://your-app.vercel.app

vercel env add NEXTAUTH_SECRET production
# Generate with: openssl rand -base64 32
```

After adding env vars, redeploy:
```bash
vercel --prod
```

## Step 4: Initialize Database (2 minutes)

```bash
# Set your database URL
export DATABASE_URL="your_connection_string_here"

# Run migrations
npx prisma migrate deploy

# Seed initial data (creates the 5 pillars)
npx prisma db seed
```

## Step 5: Configure Twilio Webhook (1 minute)

1. Go to [Twilio Console](https://console.twilio.com)
2. Navigate to: Messaging > Settings > WhatsApp Sandbox
3. Set "When a message comes in" to:
   ```
   https://your-deployment-url.vercel.app/api/webhooks/whatsapp
   ```
4. Method: **POST**
5. Click Save

## Done! 🎉

Visit your deployment URL to see the dashboard.

### Test It Out

1. Send a WhatsApp message to your Twilio number
2. It should appear in the dashboard
3. Check the Recent Messages section

### Troubleshooting

**Dashboard shows 0 pillars?**
- Run the seed script: `npx prisma db seed`

**Webhooks not working?**
- Check Twilio webhook URL is correct
- View webhook logs in Twilio console
- Check Vercel function logs

**Database connection errors?**
- Verify DATABASE_URL includes `?sslmode=require`
- Check database is accessible from anywhere (Neon/Supabase are by default)

For more details, see `DEPLOYMENT.md`

---

**Need help?** Check the full deployment guide in DEPLOYMENT.md
