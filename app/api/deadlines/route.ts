import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET all deadlines
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const pillarId = searchParams.get('pillarId')
    const isCompleted = searchParams.get('isCompleted')

    const where: any = {}
    if (pillarId) where.pillarId = pillarId
    if (isCompleted !== null) where.isCompleted = isCompleted === 'true'

    const deadlines = await prisma.deadline.findMany({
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

    return NextResponse.json(deadlines)
  } catch (error) {
    console.error('Error fetching deadlines:', error)
    return NextResponse.json(
      { error: 'Failed to fetch deadlines' },
      { status: 500 }
    )
  }
}

// CREATE a new deadline
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { pillarId, title, description, dueDate, createdById } = body

    if (!pillarId || !title || !dueDate || !createdById) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const deadline = await prisma.deadline.create({
      data: {
        pillarId,
        title,
        description,
        dueDate: new Date(dueDate),
        createdById,
      },
      include: {
        pillar: true,
        createdBy: true,
      },
    })

    return NextResponse.json(deadline, { status: 201 })
  } catch (error) {
    console.error('Error creating deadline:', error)
    return NextResponse.json(
      { error: 'Failed to create deadline' },
      { status: 500 }
    )
  }
}
