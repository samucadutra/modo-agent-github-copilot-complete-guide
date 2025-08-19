import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { UpdateListInput } from '@/types/series';

/**
 * GET /api/lists/[id] - Get a specific list by ID
 * @param request - The request object
 * @param context - Route context containing the list ID
 * @returns Promise resolving to the requested list
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const list = await prisma.list.findUnique({
      where: { id },
      include: {
        series: {
          orderBy: {
            position: 'asc'
          }
        }
      }
    });

    if (!list) {
      return NextResponse.json(
        { error: 'List not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(list);
  } catch (error) {
    console.error('Error fetching list:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/lists/[id] - Update a specific list
 * @param request - The request object containing update data
 * @param context - Route context containing the list ID
 * @returns Promise resolving to the updated list
 */
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body: UpdateListInput = await request.json();

    const existingList = await prisma.list.findUnique({
      where: { id }
    });

    if (!existingList) {
      return NextResponse.json(
        { error: 'List not found' },
        { status: 404 }
      );
    }

    const updateData: Partial<{
      name: string;
      description: string | null;
      isPublished: boolean;
      shareLink: string;
    }> = {};
    
    if (body.name !== undefined) {
      if (body.name.trim() === '') {
        return NextResponse.json(
          { error: 'List name cannot be empty' },
          { status: 400 }
        );
      }
      updateData.name = body.name.trim();
    }

    if (body.description !== undefined) {
      updateData.description = body.description?.trim();
    }

    if (body.isPublished !== undefined) {
      updateData.isPublished = body.isPublished;
    }

    if (body.shareLink !== undefined) {
      updateData.shareLink = body.shareLink;
    }

    const updatedList = await prisma.list.update({
      where: { id },
      data: updateData,
      include: {
        series: {
          orderBy: {
            position: 'asc'
          }
        }
      }
    });

    return NextResponse.json(updatedList);
  } catch (error) {
    console.error('Error updating list:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/lists/[id] - Delete a specific list
 * @param request - The request object
 * @param context - Route context containing the list ID
 * @returns Promise resolving to success message
 */
export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const existingList = await prisma.list.findUnique({
      where: { id }
    });

    if (!existingList) {
      return NextResponse.json(
        { error: 'List not found' },
        { status: 404 }
      );
    }

    await prisma.list.delete({
      where: { id }
    });

    return NextResponse.json({ message: 'List deleted successfully' });
  } catch (error) {
    console.error('Error deleting list:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
