import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    // Extract parameters
    const sortBy = searchParams.get('sortBy') || 'price';
    const sortOrder = searchParams.get('sortOrder') || 'asc';
    const limit = searchParams.get('limit') || '12';
    const after = searchParams.get('after');

    // Build backend URL
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    const url = new URL('/api/products', backendUrl);
    
    // Add query parameters
    url.searchParams.set('sortBy', sortBy);
    url.searchParams.set('sortOrder', sortOrder);
    url.searchParams.set('limit', limit);
    if (after) {
      url.searchParams.set('after', after);
    }

    // Fetch from backend
    const response = await fetch(url.toString());
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Backend request failed');
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in /api/shopify/products route:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    return NextResponse.json(
      { 
        success: false,
        message: 'Failed to fetch products',
        error: errorMessage
      },
      { status: 500 }
    );
  }
}
