import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { CreateSerieInput } from '@/types/series';

/**
 * POST /api/series - Create a new series in a list
 * @param request - The request object containing series data
 * @returns Promise resolving to the created series
 */
export async function POST(request: NextRequest) {
  try {
    const body: CreateSerieInput = await request.json();
    
    // Validate required fields
    if (!body.name || body.name.trim() === '') {
      return NextResponse.json(
        { error: 'Series name is required' },
        { status: 400 }
      );
    }

    if (!body.listId) {
      return NextResponse.json(
        { error: 'List ID is required' },
        { status: 400 }
      );
    }

    // Check if list exists
    const list = await prisma.list.findUnique({
      where: { id: body.listId }
    });

    if (!list) {
      return NextResponse.json(
        { error: 'List not found' },
        { status: 404 }
      );
    }

    // Get the next position if not provided
    let position = body.position || 0;
    if (position === 0) {
      const lastSerie = await prisma.serie.findFirst({
        where: { listId: body.listId },
        orderBy: { position: 'desc' }
      });
      position = lastSerie ? lastSerie.position + 1 : 1;
    }

    const serie = await prisma.serie.create({
      data: {
        name: body.name.trim(),
        description: body.description?.trim(),
        listId: body.listId,
        position
      }
    });

    return NextResponse.json(serie, { status: 201 });
  } catch (error) {
    console.error('Error creating series:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
