import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import { checkAdminAuth } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    const products = await Product.find({}).sort({ lastUpdated: -1 });
    
    return NextResponse.json({
      success: true,
      data: products,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = request.headers.get('x-api-key');
    
    if (!checkAdminAuth(apiKey)) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();
    const body = await request.json();
    
    const slug = body.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    
    const id = `prod_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const product = await Product.create({
      id,
      name: body.name,
      slug,
      description: body.description,
      price: body.price,
      category: body.category,
      inventory: body.inventory,
      lastUpdated: new Date().toISOString(),
    });

    return NextResponse.json(
      { success: true, data: product },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
