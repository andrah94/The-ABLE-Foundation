# Deployment Guide - PILLAR Cohort Dashboard

This guide will help you deploy the PILLAR Cohort Dashboard to production.

## Recommended: Deploy to Vercel

Vercel is the recommended platform for deploying Next.js applications (made by the same team).

### Prerequisites

1. A Vercel account (free at [vercel.com](https://vercel.com))
2. Vercel CLI installed: `npm install -g vercel`
3. A PostgreSQL database (we recommend [Neon](https://neon.tech) or [Supabase](https://supabase.com))
4. Twilio account with WhatsApp enabled

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Set Up Production Database

Choose one of these PostgreSQL hosting options:

#### Option A: Neon (Recommended - Serverless PostgreSQL)
1. Go to [neon.tech](https://neon.tech) and create a free account
2. Create a new project
3. Copy the connection string (looks like: `postgresql://user:pass@ep-xxx.us-east-2.aws.neon.tech/neondb`)

#### Option B: Supabase
1. Go to [supabase.com](https://supabase.com) and create an account
2. Create a new project
3. Go to Settings > Database and copy the connection string

#### Option C: Other Options
- Railway.app
- Heroku Postgres
- AWS RDS
- Digital Ocean Managed Database

### Step 4: Deploy to Vercel

```bash
# From the project directory
vercel
```

Follow the prompts:
- **Set up and deploy?** Yes
- **Which scope?** Select your account
- **Link to existing project?** No
- **Project name?** pillar-dashboard (or your choice)
- **Directory?** ./ (press enter)
- **Override settings?** No

### Step 5: Configure Environment Variables

After the initial deployment, add your environment variables:

```bash
# Add database URL
vercel env add DATABASE_URL production

# Add Twilio credentials
vercel env add TWILIO_ACCOUNT_SID production
vercel env add TWILIO_AUTH_TOKEN production
vercel env add TWILIO_WHATSAPP_NUMBER production

# Add NextAuth configuration
vercel env add NEXTAUTH_URL production
vercel env add NEXTAUTH_SECRET production
```

When prompted, paste the values:

- **DATABASE_URL**: Your PostgreSQL connection string
- **TWILIO_ACCOUNT_SID**: From Twilio Console
- **TWILIO_AUTH_TOKEN**: From Twilio Console
- **TWILIO_WHATSAPP_NUMBER**: Your WhatsApp number (e.g., `whatsapp:+14155238886`)
- **NEXTAUTH_URL**: Your production URL (e.g., `https://pillar-dashboard.vercel.app`)
- **NEXTAUTH_SECRET**: Generate with `openssl rand -base64 32`

### Step 6: Run Database Migrations

After setting environment variables, you need to run migrations on production database:

```bash
# Install dependencies if not already done
npm install

# Run migrations on production database
DATABASE_URL="your_production_database_url" npx prisma migrate deploy

# Seed the database with initial pillar data
DATABASE_URL="your_production_database_url" npx prisma db seed
```

### Step 7: Redeploy

```bash
vercel --prod
```

### Step 8: Configure Twilio Webhook

1. Go to [Twilio Console](https://console.twilio.com)
2. Navigate to Messaging > Settings > WhatsApp Sandbox Settings (or your production number)
3. Set the webhook URL to:
   ```
   https://your-deployment-url.vercel.app/api/webhooks/whatsapp
   ```
4. Method: POST
5. Save

### Step 9: Test Your Deployment

Visit your deployed URL and verify:
- [ ] Dashboard loads correctly
- [ ] All 5 pillars are displayed
- [ ] Navigation works
- [ ] Send a test WhatsApp message to verify webhook

---

## Alternative: Deploy to Netlify

### Step 1: Install Netlify CLI

```bash
npm install -g netlify-cli
```

### Step 2: Login

```bash
netlify login
```

### Step 3: Build Configuration

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### Step 4: Deploy

```bash
netlify deploy --prod
```

---

## Alternative: Docker Deployment

### Step 1: Create Dockerfile

See `Dockerfile` in the project root.

### Step 2: Build Image

```bash
docker build -t pillar-dashboard .
```

### Step 3: Run Container

```bash
docker run -p 3000:3000 \
  -e DATABASE_URL="your_database_url" \
  -e TWILIO_ACCOUNT_SID="your_sid" \
  -e TWILIO_AUTH_TOKEN="your_token" \
  -e TWILIO_WHATSAPP_NUMBER="your_number" \
  pillar-dashboard
```

---

## Post-Deployment Checklist

- [ ] Database is accessible and migrations are applied
- [ ] All environment variables are set correctly
- [ ] Twilio webhook is configured and receiving messages
- [ ] Dashboard loads without errors
- [ ] All 5 pillars are visible
- [ ] Test sending a WhatsApp message
- [ ] Test receiving a WhatsApp message
- [ ] Check API endpoints are working
- [ ] Set up domain (optional)
- [ ] Enable SSL/HTTPS
- [ ] Set up monitoring (Vercel Analytics, Sentry, etc.)

---

## Troubleshooting

### Database Connection Issues

**Error: Can't reach database server**
- Verify DATABASE_URL is correct
- Check if database allows connections from Vercel IPs
- For Neon/Supabase, ensure connection pooling is enabled

**Error: SSL connection required**
- Add `?sslmode=require` to your DATABASE_URL
- Example: `postgresql://user:pass@host/db?sslmode=require`

### Twilio Webhook Issues

**Error: Webhook not receiving messages**
- Verify the webhook URL is publicly accessible
- Check Twilio console for webhook logs
- Ensure webhook signature verification is disabled for testing

**Error: 403 Forbidden**
- Comment out webhook signature verification during initial setup
- Uncomment in `app/api/webhooks/whatsapp/route.ts` after confirming it works

### Build Issues

**Error: Prisma Client not generated**
- Make sure `postinstall` script runs: `"postinstall": "prisma generate"`
- Or add to build command: `prisma generate && next build`

---

## Monitoring & Maintenance

### Set Up Error Tracking

Add Sentry for error monitoring:

```bash
npm install @sentry/nextjs
```

### Set Up Analytics

Vercel Analytics is automatically included on Vercel deployments.

### Database Backups

- **Neon**: Automatic backups included
- **Supabase**: Daily backups included
- **Self-hosted**: Set up pg_dump cronjobs

### Regular Updates

```bash
# Update dependencies monthly
npm update

# Check for security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

---

## Support

For deployment issues:
- Check Vercel documentation: https://vercel.com/docs
- Check Next.js deployment docs: https://nextjs.org/docs/deployment
- Review Twilio webhook documentation: https://www.twilio.com/docs/usage/webhooks

For application issues, contact the development team.
