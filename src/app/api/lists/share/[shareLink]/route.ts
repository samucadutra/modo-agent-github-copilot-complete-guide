import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

/**
 * GET /api/lists/share/[shareLink] - Get a list by share link
 * @param request - The request object
 * @param context - Route context containing the share link
 * @returns Promise resolving to the shared list
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ shareLink: string }> }
) {
  try {
    const { shareLink } = await context.params;
    const list = await prisma.list.findUnique({
      where: { 
        shareLink,
        isPublished: true // Only return published lists
      },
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
        { error: 'List not found or not published' },
        { status: 404 }
      );
    }

    return NextResponse.json(list);
  } catch (error) {
    console.error('Error fetching shared list:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
