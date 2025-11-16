import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendWhatsAppMessage } from '@/lib/twilio'

export async function POST(req: NextRequest) {
  try {
    const { pillarId, phoneNumber, message } = await req.json()

    if (!pillarId || !phoneNumber || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Send WhatsApp message via Twilio
    const result = await sendWhatsAppMessage(phoneNumber, message)

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 500 }
      )
    }

    // Store the sent message in database
    const sentMessage = await prisma.message.create({
      data: {
        pillarId,
        senderName: 'Dashboard', // You can get this from the authenticated user
        senderPhone: 'system',
        content: message,
        messageId: result.messageId,
        status: 'SENT',
        isIncoming: false,
      },
    })

    return NextResponse.json({
      success: true,
      message: sentMessage,
    })
  } catch (error) {
    console.error('Error sending message:', error)
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    )
  }
}
