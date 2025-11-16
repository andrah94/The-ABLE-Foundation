import twilio from 'twilio'

// Twilio client singleton
let twilioClient: ReturnType<typeof twilio> | null = null

export function getTwilioClient() {
  if (!twilioClient) {
    const accountSid = process.env.TWILIO_ACCOUNT_SID
    const authToken = process.env.TWILIO_AUTH_TOKEN

    if (!accountSid || !authToken) {
      throw new Error('Twilio credentials are not configured')
    }

    twilioClient = twilio(accountSid, authToken)
  }

  return twilioClient
}

export const TWILIO_WHATSAPP_NUMBER = process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+14155238886'

/**
 * Send a WhatsApp message using Twilio
 */
export async function sendWhatsAppMessage(to: string, message: string) {
  const client = getTwilioClient()

  try {
    const result = await client.messages.create({
      from: TWILIO_WHATSAPP_NUMBER,
      to: `whatsapp:${to}`,
      body: message,
    })

    return {
      success: true,
      messageId: result.sid,
      status: result.status,
    }
  } catch (error) {
    console.error('Error sending WhatsApp message:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/**
 * Verify Twilio webhook signature
 */
export function verifyTwilioWebhook(
  signature: string,
  url: string,
  params: Record<string, string>
): boolean {
  const authToken = process.env.TWILIO_AUTH_TOKEN

  if (!authToken) {
    throw new Error('Twilio auth token is not configured')
  }

  return twilio.validateRequest(authToken, signature, url, params)
}
