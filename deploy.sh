#!/bin/bash

echo "=================================="
echo "PILLAR Dashboard Deployment Script"
echo "=================================="
echo ""

# Check if vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Installing..."
    npm install -g vercel
fi

echo "✅ Vercel CLI is installed"
echo ""

# Check if logged in to Vercel
echo "Checking Vercel authentication..."
vercel whoami &> /dev/null

if [ $? -ne 0 ]; then
    echo "📝 You need to login to Vercel first"
    echo "   Run: vercel login"
    echo ""
    read -p "Would you like to login now? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        vercel login
    else
        echo "Please run 'vercel login' first, then run this script again"
        exit 1
    fi
fi

echo "✅ Logged in to Vercel"
echo ""

# Deploy to Vercel
echo "🚀 Starting deployment to Vercel..."
echo ""
echo "You will be prompted to:"
echo "  1. Link to existing project or create new"
echo "  2. Configure project settings"
echo "  3. Deploy"
echo ""
read -p "Press Enter to continue with deployment..."

vercel --prod

echo ""
echo "=================================="
echo "Post-Deployment Steps"
echo "=================================="
echo ""
echo "📋 Next, you need to:"
echo ""
echo "1. Set up environment variables in Vercel dashboard:"
echo "   - DATABASE_URL (PostgreSQL connection string)"
echo "   - TWILIO_ACCOUNT_SID"
echo "   - TWILIO_AUTH_TOKEN"
echo "   - TWILIO_WHATSAPP_NUMBER"
echo "   - NEXTAUTH_URL (your deployment URL)"
echo "   - NEXTAUTH_SECRET (generate with: openssl rand -base64 32)"
echo ""
echo "2. Run database migrations:"
echo "   DATABASE_URL='your_db_url' npx prisma migrate deploy"
echo "   DATABASE_URL='your_db_url' npx prisma db seed"
echo ""
echo "3. Configure Twilio webhook:"
echo "   Go to Twilio Console and set webhook to:"
echo "   https://your-deployment-url/api/webhooks/whatsapp"
echo ""
echo "4. Test your deployment!"
echo ""
echo "For detailed instructions, see DEPLOYMENT.md"
echo ""
