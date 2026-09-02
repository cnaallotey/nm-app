import { NextRequest, NextResponse } from 'next/server';
import { createOrder } from '@/lib/orders/service';
import { Order } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Order;

    if (!body || !body.customer || !body.items || body.items.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Invalid order payload. Missing customer or items.' },
        { status: 400 }
      );
    }

    const savedOrder = await createOrder(body);

    return NextResponse.json({
      success: true,
      order: savedOrder,
      message: 'Order created successfully',
    });
  } catch (error: any) {
    console.error('[API Create Order Error]', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Server error creating order' },
      { status: 500 }
    );
  }
}
