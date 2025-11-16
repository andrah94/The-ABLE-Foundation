import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET all announcements
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const pillarId = searchParams.get('pillarId')
    const isPinned = searchParams.get('isPinned')

    const where: any = {}
    if (pillarId) where.pillarId = pillarId
    if (isPinned !== null) where.isPinned = isPinned === 'true'

    const announcements = await prisma.announcement.findMany({
      where,
      include: {
        pillar: {
          select: {
            name: true,
            type: true,
          },
        },
        createdBy: {
          select: {
            name: true,
            email: true,
          },
        },
      },
      orderBy: [
        { isPinned: 'desc' },
        { createdAt: 'desc' },
      ],
    })

    return NextResponse.json(announcements)
  } catch (error) {
    console.error('Error fetching announcements:', error)
    return NextResponse.json(
      { error: 'Failed to fetch announcements' },
      { status: 500 }
    )
  }
}

// CREATE a new announcement
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { pillarId, title, content, createdById, isPinned } = body

    if (!title || !content || !createdById) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const announcement = await prisma.announcement.create({
      data: {
        pillarId: pillarId || null,
        title,
        content,
        createdById,
        isPinned: isPinned || false,
      },
      include: {
        pillar: true,
        createdBy: true,
      },
    })

    return NextResponse.json(announcement, { status: 201 })
  } catch (error) {
    console.error('Error creating announcement:', error)
    return NextResponse.json(
      { error: 'Failed to create announcement' },
      { status: 500 }
    )
  }
}
