import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '50')
    const status = searchParams.get('status')
    
    const where = status ? { status } : {}
    
    const alerts = await prisma.alert.findMany({
      where,
      take: limit,
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(alerts)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch alerts' }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, status } = await request.json()
    const alert = await prisma.alert.update({
      where: { id },
      data: { status }
    })
    return NextResponse.json(alert)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update alert' }, { status: 500 })
  }
}
