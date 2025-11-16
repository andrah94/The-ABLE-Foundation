# PILLAR Cohort Dashboard - The ABLE Foundation

A comprehensive WhatsApp-integrated dashboard for managing the PILLAR (Preparing Inspiring Leaders through Learning, Action, and Results) program across five pillars.

## 🎯 Program Overview

The PILLAR program consists of 5 pillars, each with its own WhatsApp group:

1. **Justice and Equity**
2. **Business and Economic Advancement**
3. **Education and Development**
4. **Health and Wellness**
5. **Creative and Cultural Impact**

Each pillar group consists of:
- 1 Pillar Coordinator (mentor/established professional)
- 1 Fellow (fellowship program participant)
- 2 Interns (internship program participants)

## ✨ Features

- **WhatsApp Integration**: Real-time message viewing and sending via Twilio
- **Multi-Pillar Overview**: Track all 5 pillars from a single dashboard
- **Announcements**: Create and manage program-wide or pillar-specific announcements
- **Milestones Tracking**: Set and track program development milestones with progress indicators
- **Deadlines Management**: Never miss important dates with deadline tracking and alerts
- **Calendar/Meetings**: Schedule and manage team meetings
- **Program Management**: Develop and execute programs within each pillar
- **Real-time Updates**: Stay connected with all pillar activities

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Database**: PostgreSQL with Prisma ORM
- **WhatsApp Integration**: Twilio API for WhatsApp Business
- **Authentication**: NextAuth.js (ready for implementation)

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18.x or higher
- PostgreSQL 14.x or higher
- A Twilio account with WhatsApp enabled
- npm or yarn package manager

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd The-ABLE-Foundation
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` with your actual values:

```env
# Database
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/pillar_dashboard"

# Twilio (get from https://console.twilio.com)
TWILIO_ACCOUNT_SID="your_account_sid"
TWILIO_AUTH_TOKEN="your_auth_token"
TWILIO_WHATSAPP_NUMBER="whatsapp:+14155238886"  # or your production number

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate_with_openssl_rand_base64_32"
```

### 4. Set Up the Database

Create your PostgreSQL database:

```bash
createdb pillar_dashboard
```

Run Prisma migrations:

```bash
npx prisma migrate dev --name init
```

Generate Prisma Client:

```bash
npx prisma generate
```

### 5. Seed the Database (Optional)

You can create a seed script to populate initial data for the 5 pillars:

```bash
npx prisma db seed
```

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Twilio WhatsApp Setup

### Using Twilio Sandbox (Development)

1. Go to [Twilio Console](https://console.twilio.com)
2. Navigate to Messaging > Try it out > Send a WhatsApp message
3. Follow instructions to join your sandbox
4. Use the sandbox number: `whatsapp:+14155238886`

### Using Production WhatsApp Number

1. Apply for WhatsApp Business API access through Twilio
2. Get your number approved
3. Update `TWILIO_WHATSAPP_NUMBER` in `.env`

### Configure Webhook

Set up the webhook URL in Twilio Console:

```
https://your-domain.com/api/webhooks/whatsapp
```

For local development, use ngrok:

```bash
ngrok http 3000
# Use the ngrok URL + /api/webhooks/whatsapp
```

## 🗄️ Database Schema

The database includes these main models:

- **Pillar**: The 5 program pillars
- **User**: Coordinators, Fellows, and Interns
- **Message**: WhatsApp messages from all groups
- **Announcement**: Program announcements
- **Milestone**: Program milestones with progress tracking
- **Deadline**: Important deadlines
- **Meeting**: Scheduled meetings
- **Program**: Program development and execution tracking

## 📊 API Endpoints

### Messages
- `GET /api/messages` - Get all messages (optional: ?pillarId=xxx)
- `POST /api/messages/send` - Send a WhatsApp message
- `POST /api/webhooks/whatsapp` - Receive incoming messages (webhook)

### Milestones
- `GET /api/milestones` - Get all milestones
- `POST /api/milestones` - Create a milestone
- `PATCH /api/milestones/[id]` - Update a milestone
- `DELETE /api/milestones/[id]` - Delete a milestone

### Deadlines
- `GET /api/deadlines` - Get all deadlines
- `POST /api/deadlines` - Create a deadline

### Announcements
- `GET /api/announcements` - Get all announcements
- `POST /api/announcements` - Create an announcement

## 🎨 Dashboard Features

### Main Dashboard
- Overview of all 5 pillars with member counts and active programs
- Recent WhatsApp messages from all groups
- Announcements feed with pinned items
- Milestones progress tracker
- Upcoming deadlines with status indicators

### Navigation
- Dashboard - Main overview
- Messages - View all WhatsApp messages
- Calendar - Meetings and events
- Milestones - Track program milestones
- Deadlines - Manage deadlines
- Announcements - Create and view announcements
- Team - Manage users and pillar members

## 🔐 Security Notes

- Always verify Twilio webhook signatures in production
- Use environment variables for sensitive data
- Implement proper authentication before deployment
- Enable HTTPS for all production endpoints

## 🚧 Next Steps

1. Implement user authentication with NextAuth.js
2. Add role-based access control (RBAC)
3. Create individual pillar detail pages
4. Build the calendar/meetings interface
5. Add real-time notifications
6. Implement file/media sharing
7. Add analytics and reporting features
8. Create mobile-responsive optimizations

## 📝 Database Commands

```bash
# Create a migration
npx prisma migrate dev --name migration_name

# Reset database
npx prisma migrate reset

# Open Prisma Studio (database GUI)
npx prisma studio

# Format schema
npx prisma format
```

## 🤝 Contributing

This is a private project for The ABLE Foundation. For questions or suggestions, contact the development team.

## 📄 License

Proprietary - The ABLE Foundation

---

**Built with ❤️ for The ABLE Foundation**

*Preparing Inspiring Leaders through Learning, Action, and Results*
