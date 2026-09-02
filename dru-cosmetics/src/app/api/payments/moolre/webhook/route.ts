import { NextRequest, NextResponse } from 'next/server';
import { moolre } from '@/lib/moolre';
import { updateOrderStatus, recordTransaction } from '@/lib/orders/service';
import { Transaction } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const signature = req.headers.get('x-moolre-signature');
    const body = await req.json();

    // Verify signature
    if (!moolre.verifyWebhookSignature(body, signature)) {
      return NextResponse.json({ message: 'Invalid signature' }, { status: 401 });
    }

    const orderId = body.order_id || body.metadata?.orderId;
    const orderNumber = body.order_number || `DS-${Date.now().toString().slice(-4)}`;
    const txId = body.transaction_id || body.id || `tx_${Date.now()}`;
    const reference = body.reference || `REF-${Date.now()}`;
    const amount = Number(body.amount) || 0;
    const isSuccess = body.status === 'SUCCESS' || body.event === 'payment.success';

    if (orderId && isSuccess) {
      // 1. Mark order as paid and processing
      await updateOrderStatus(orderId, 'processing', 'paid');

      // 2. Record transaction ledger
      const tx: Transaction = {
        id: `tx_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        orderId,
        orderNumber,
        moolreTxId: txId,
        moolreReference: reference,
        amount,
        currency: 'GHS',
        status: 'SUCCESS',
        channel: body.payment_type === 'MOMO' ? 'MOBILE_MONEY' : 'CARD',
        customerName: body.customer_name || 'Customer',
        customerPhone: body.customer_phone || '',
        network: body.network,
        rawResponse: body,
        createdAt: new Date().toISOString(),
      };

      await recordTransaction(tx);
    }

    return NextResponse.json({ received: true, success: true });
  } catch (error: any) {
    console.error('[Moolre Webhook Error]', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Webhook processing failed' },
      { status: 500 }
    );
  }
}
