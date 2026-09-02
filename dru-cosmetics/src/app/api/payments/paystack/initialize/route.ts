import { NextRequest, NextResponse } from 'next/server';
import { initializePaystackTransaction } from '@/lib/paystack';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { orderId, amount, customerEmail, customerName, customerPhone, callbackUrl } = body;

    if (!orderId || !amount || !customerEmail) {
      return NextResponse.json(
        { error: 'Missing required parameters (orderId, amount, customerEmail)' },
        { status: 400 }
      );
    }

    // Construct origin URL for Paystack callback if not explicitly provided
    const origin = req.nextUrl.origin || 'http://localhost:3000';
    const redirectUrl = callbackUrl || `${origin}/orders/${orderId}`;

    const result = await initializePaystackTransaction({
      email: customerEmail,
      amount: parseFloat(amount),
      reference: orderId,
      callbackUrl: redirectUrl,
      metadata: {
        orderId,
        customerName: customerName || '',
        customerPhone: customerPhone || '',
        custom_fields: [
          { display_name: 'Order Number', variable_name: 'order_id', value: orderId },
          { display_name: 'Customer Phone', variable_name: 'customer_phone', value: customerPhone || '' },
        ],
      },
      channels: ['mobile_money', 'card'],
    });

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Failed to initialize Paystack checkout' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      authorizationUrl: result.authorizationUrl,
      accessCode: result.accessCode,
      reference: result.reference,
    });
  } catch (error: any) {
    console.error('[API Paystack Initialize Error]:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
