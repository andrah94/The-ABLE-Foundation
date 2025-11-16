import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET all milestones
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const pillarId = searchParams.get('pillarId')
    const status = searchParams.get('status')

    const where: any = {}
    if (pillarId) where.pillarId = pillarId
    if (status) where.status = status

    const milestones = await prisma.milestone.findMany({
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
      orderBy: {
        dueDate: 'asc',
      },
    })

    return NextResponse.json(milestones)
  } catch (error) {
    console.error('Error fetching milestones:', error)
    return NextResponse.json(
      { error: 'Failed to fetch milestones' },
      { status: 500 }
    )
  }
}

// CREATE a new milestone
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { pillarId, title, description, dueDate, createdById } = body

    if (!pillarId || !title || !createdById) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const milestone = await prisma.milestone.create({
      data: {
        pillarId,
        title,
        description,
        dueDate: dueDate ? new Date(dueDate) : null,
        createdById,
        status: 'NOT_STARTED',
      },
      include: {
        pillar: true,
        createdBy: true,
      },
    })

    return NextResponse.json(milestone, { status: 201 })
  } catch (error) {
    console.error('Error creating milestone:', error)
    return NextResponse.json(
      { error: 'Failed to create milestone' },
      { status: 500 }
    )
  }
}
