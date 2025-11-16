import { PrismaClient, PillarType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // Create the 5 pillars
  const pillars = [
    {
      name: 'Justice and Equity',
      type: PillarType.JUSTICE_AND_EQUITY,
      description: 'Focused on promoting justice, equity, and equality in our communities',
    },
    {
      name: 'Business and Economic Advancement',
      type: PillarType.BUSINESS_AND_ECONOMIC_ADVANCEMENT,
      description: 'Empowering economic growth and entrepreneurship',
    },
    {
      name: 'Education and Development',
      type: PillarType.EDUCATION_AND_DEVELOPMENT,
      description: 'Advancing educational opportunities and personal development',
    },
    {
      name: 'Health and Wellness',
      type: PillarType.HEALTH_AND_WELLNESS,
      description: 'Promoting physical, mental, and emotional well-being',
    },
    {
      name: 'Creative and Cultural Impact',
      type: PillarType.CREATIVE_AND_CULTURAL_IMPACT,
      description: 'Celebrating and advancing cultural expression and creativity',
    },
  ]

  for (const pillarData of pillars) {
    const pillar = await prisma.pillar.upsert({
      where: { type: pillarData.type },
      update: {},
      create: pillarData,
    })
    console.log(`Created pillar: ${pillar.name}`)
  }

  console.log('Database seed completed!')
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
