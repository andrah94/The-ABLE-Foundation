import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyTwilioWebhook } from '@/lib/twilio'

/**
 * Webhook endpoint to receive incoming WhatsApp messages from Twilio
 */
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const body: Record<string, string> = {}

    // Convert FormData to object
    formData.forEach((value, key) => {
      body[key] = value.toString()
    })

    // Verify the webhook signature (optional but recommended for production)
    const signature = req.headers.get('x-twilio-signature') || ''
    const url = req.url

    // Uncomment this in production to verify webhooks
    // if (!verifyTwilioWebhook(signature, url, body)) {
    //   return NextResponse.json({ error: 'Invalid signature' }, { status: 403 })
    // }

    const {
      From,
      To,
      Body,
      MessageSid,
      ProfileName,
      SmsStatus,
    } = body

    // Extract phone number from WhatsApp format (whatsapp:+1234567890)
    const senderPhone = From.replace('whatsapp:', '')
    const senderName = ProfileName || 'Unknown'

    // Try to find the pillar based on the recipient number or group
    // For now, we'll create a default handling - you can enhance this with proper mapping
    const pillar = await prisma.pillar.findFirst({
      where: {
        // You can add logic here to match based on whatsappGroupId or other criteria
      },
    })

    // Store the incoming message
    const message = await prisma.message.create({
      data: {
        pillarId: pillar?.id || '', // You'll need to implement proper pillar matching
        senderName,
        senderPhone,
        content: Body,
        messageId: MessageSid,
        status: SmsStatus === 'received' ? 'DELIVERED' : 'SENT',
        isIncoming: true,
        timestamp: new Date(),
      },
    })

    console.log('Received WhatsApp message:', {
      from: senderPhone,
      name: senderName,
      message: Body,
    })

    // Return TwiML response (optional - can be used to auto-reply)
    return new NextResponse(
      `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Message>Thank you for your message! Your message has been received.</Message>
</Response>`,
      {
        status: 200,
        headers: {
          'Content-Type': 'text/xml',
        },
      }
    )
  } catch (error) {
    console.error('Error processing WhatsApp webhook:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * Handle GET request for webhook verification
 */
export async function GET(req: NextRequest) {
  return NextResponse.json({ message: 'WhatsApp webhook endpoint is active' })
}
