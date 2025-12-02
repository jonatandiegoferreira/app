import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

// Schema de validação
const statusCheckSchema = z.object({
  clientName: z.string().min(1, 'Nome do cliente é obrigatório'),
})

// GET /api/status - Listar todos os status checks
export async function GET() {
  try {
    const statusChecks = await prisma.statusCheck.findMany({
      orderBy: {
        timestamp: 'desc',
      },
      take: 1000,
    })

    return NextResponse.json(statusChecks)
  } catch (error) {
    console.error('Erro ao buscar status checks:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar status checks' },
      { status: 500 }
    )
  }
}

// POST /api/status - Criar novo status check
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validar dados
    const validatedData = statusCheckSchema.parse(body)

    // Criar no banco de dados
    const statusCheck = await prisma.statusCheck.create({
      data: {
        clientName: validatedData.clientName,
      },
    })

    return NextResponse.json(statusCheck, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Erro ao criar status check:', error)
    return NextResponse.json(
      { error: 'Erro ao criar status check' },
      { status: 500 }
    )
  }
}
