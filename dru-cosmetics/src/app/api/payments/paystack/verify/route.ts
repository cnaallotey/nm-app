import { NextRequest, NextResponse } from 'next/server';
import { verifyPaystackTransaction } from '@/lib/paystack';
import { updateOrderStatus } from '@/lib/orders/service';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const reference = searchParams.get('reference') || searchParams.get('trxref');

    if (!reference) {
      return NextResponse.json({ error: 'Missing transaction reference' }, { status: 400 });
    }

    const verification = await verifyPaystackTransaction(reference);

    if (verification.success && verification.status === 'success') {
      // Mark order as paid in Firestore / Order Store
      await updateOrderStatus(reference, 'paid', 'paid', reference);

      return NextResponse.json({
        success: true,
        status: 'paid',
        reference,
        amount: verification.amount,
        channel: verification.channel,
        gatewayResponse: verification.gatewayResponse,
      });
    }

    return NextResponse.json({
      success: false,
      status: verification.status || 'pending',
      message: verification.gatewayResponse || 'Transaction pending or unverified',
    });
  } catch (error: any) {
    console.error('[API Paystack Verify Error]:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
