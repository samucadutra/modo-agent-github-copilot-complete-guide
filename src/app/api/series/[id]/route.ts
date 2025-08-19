import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { UpdateSerieInput } from '@/types/series';

/**
 * PUT /api/series/[id] - Update a specific series
 * @param request - The request object containing update data
 * @param context - Route context containing the series ID
 * @returns Promise resolving to the updated series
 */
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body: UpdateSerieInput = await request.json();

    const existingSerie = await prisma.serie.findUnique({
      where: { id }
    });

    if (!existingSerie) {
      return NextResponse.json(
        { error: 'Series not found' },
        { status: 404 }
      );
    }

    const updateData: Partial<{
      name: string;
      description: string | null;
      position: number;
    }> = {};
    
    if (body.name !== undefined) {
      if (body.name.trim() === '') {
        return NextResponse.json(
          { error: 'Series name cannot be empty' },
          { status: 400 }
        );
      }
      updateData.name = body.name.trim();
    }

    if (body.description !== undefined) {
      updateData.description = body.description?.trim();
    }

    if (body.position !== undefined) {
      updateData.position = body.position;
    }

    const updatedSerie = await prisma.serie.update({
      where: { id },
      data: updateData
    });

    return NextResponse.json(updatedSerie);
  } catch (error) {
    console.error('Error updating series:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/series/[id] - Delete a specific series
 * @param request - The request object
 * @param context - Route context containing the series ID
 * @returns Promise resolving to success message
 */
export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const existingSerie = await prisma.serie.findUnique({
      where: { id }
    });

    if (!existingSerie) {
      return NextResponse.json(
        { error: 'Series not found' },
        { status: 404 }
      );
    }

    await prisma.serie.delete({
      where: { id }
    });

    return NextResponse.json({ message: 'Series deleted successfully' });
  } catch (error) {
    console.error('Error deleting series:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
