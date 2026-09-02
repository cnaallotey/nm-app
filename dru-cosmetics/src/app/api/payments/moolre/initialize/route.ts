import { NextRequest, NextResponse } from 'next/server';
import { moolre, MoolreInitPaymentPayload } from '@/lib/moolre';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as MoolreInitPaymentPayload;

    if (!body || !body.orderId || !body.amount) {
      return NextResponse.json(
        { success: false, message: 'Missing orderId or amount' },
        { status: 400 }
      );
    }

    const response = await moolre.initializePayment(body);

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('[API Moolre Init Error]', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Payment initialization failed' },
      { status: 500 }
    );
  }
}
