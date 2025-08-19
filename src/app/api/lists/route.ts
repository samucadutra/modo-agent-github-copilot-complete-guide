import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { CreateListInput } from '@/types/series';

/**
 * GET /api/lists - Get all lists
 * @returns Promise resolving to all series lists
 */
export async function GET() {
  try {
    const lists = await prisma.list.findMany({
      include: {
        series: {
          orderBy: {
            position: 'asc'
          }
        }
      },
      orderBy: {
        updatedAt: 'desc'
      }
    });

    return NextResponse.json(lists);
  } catch (error) {
    console.error('Error fetching lists:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/lists - Create a new series list
 * @param request - The request object containing list data
 * @returns Promise resolving to the created list
 */
export async function POST(request: NextRequest) {
  try {
    const body: CreateListInput = await request.json();
    
    // Validate required fields
    if (!body.name || body.name.trim() === '') {
      return NextResponse.json(
        { error: 'List name is required' },
        { status: 400 }
      );
    }

    // Generate unique share link
    const shareLink = `${body.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;

    const list = await prisma.list.create({
      data: {
        name: body.name.trim(),
        description: body.description?.trim(),
        shareLink
      },
      include: {
        series: true
      }
    });

    return NextResponse.json(list, { status: 201 });
  } catch (error) {
    console.error('Error creating list:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
