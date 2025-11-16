import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const pillarId = searchParams.get('pillarId')
    const limit = parseInt(searchParams.get('limit') || '50')

    const where = pillarId ? { pillarId } : {}

    const messages = await prisma.message.findMany({
      where,
      include: {
        pillar: {
          select: {
            name: true,
            type: true,
          },
        },
      },
      orderBy: {
        timestamp: 'desc',
      },
      take: limit,
    })

    return NextResponse.json(messages)
  } catch (error) {
    console.error('Error fetching messages:', error)
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
      { status: 500 }
    )
  }
}
