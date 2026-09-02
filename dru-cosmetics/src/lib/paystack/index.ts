import crypto from 'crypto';

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY || 'sk_test_mock_paystack_secret_key_123456789';
const PAYSTACK_PUBLIC_KEY = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || 'pk_test_mock_paystack_public_key_123456789';
const PAYSTACK_BASE_URL = process.env.PAYSTACK_BASE_URL || 'https://api.paystack.co';

export interface InitializePaystackParams {
  email: string;
  amount: number; // in GHS (will be converted to pesewas: amount * 100)
  reference: string;
  callbackUrl?: string;
  metadata?: Record<string, any>;
  channels?: string[]; // e.g. ['mobile_money', 'card']
}

export interface PaystackInitializeResult {
  success: boolean;
  authorizationUrl?: string;
  accessCode?: string;
  reference?: string;
  message?: string;
  error?: string;
}

export interface PaystackVerifyResult {
  success: boolean;
  status?: string; // 'success', 'failed', 'abandoned'
  reference?: string;
  amount?: number; // in GHS
  gatewayResponse?: string;
  channel?: string;
  customerEmail?: string;
  paidAt?: string;
  raw?: Record<string, any>;
  error?: string;
}

/**
 * Initialize a Paystack transaction for checkout (Mobile Money & Cards in Ghana)
 */
export async function initializePaystackTransaction(
  params: InitializePaystackParams
): Promise<PaystackInitializeResult> {
  try {
    const amountInPesewas = Math.round(params.amount * 100);

    // Mock fallback mode if using mock secret key
    if (PAYSTACK_SECRET_KEY.includes('mock')) {
      console.log('[Paystack SDK] Running in Mock mode for sandbox testing');
      return {
        success: true,
        authorizationUrl: `${params.callbackUrl || '/orders/' + params.reference}?reference=${params.reference}&mock_success=true`,
        accessCode: `mock_access_${Date.now()}`,
        reference: params.reference,
        message: 'Mock transaction initialized successfully',
      };
    }

    const payload = {
      email: params.email,
      amount: amountInPesewas,
      currency: 'GHS',
      reference: params.reference,
      callback_url: params.callbackUrl,
      channels: params.channels || ['mobile_money', 'card'],
      metadata: params.metadata || {},
    };

    const response = await fetch(`${PAYSTACK_BASE_URL}/transaction/initialize`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok || !data.status) {
      return {
        success: false,
        error: data.message || 'Failed to initialize Paystack transaction',
      };
    }

    return {
      success: true,
      authorizationUrl: data.data.authorization_url,
      accessCode: data.data.access_code,
      reference: data.data.reference,
      message: data.message,
    };
  } catch (error: any) {
    console.error('[Paystack SDK Error] initializePaystackTransaction:', error);
    return {
      success: false,
      error: error.message || 'Network error initializing Paystack transaction',
    };
  }
}

/**
 * Verify a Paystack transaction status using its reference
 */
export async function verifyPaystackTransaction(reference: string): Promise<PaystackVerifyResult> {
  try {
    if (PAYSTACK_SECRET_KEY.includes('mock')) {
      console.log('[Paystack SDK] Mock verifying reference:', reference);
      return {
        success: true,
        status: 'success',
        reference,
        amount: 150,
        gatewayResponse: 'Successful (Mock)',
        channel: 'mobile_money',
        customerEmail: 'customer@example.com',
        paidAt: new Date().toISOString(),
      };
    }

    const response = await fetch(`${PAYSTACK_BASE_URL}/transaction/verify/${encodeURIComponent(reference)}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
      },
    });

    const data = await response.json();

    if (!response.ok || !data.status) {
      return {
        success: false,
        error: data.message || 'Transaction verification failed',
      };
    }

    const txData = data.data;

    return {
      success: txData.status === 'success',
      status: txData.status,
      reference: txData.reference,
      amount: txData.amount ? txData.amount / 100 : 0,
      gatewayResponse: txData.gateway_response,
      channel: txData.channel,
      customerEmail: txData.customer?.email,
      paidAt: txData.paid_at,
      raw: txData,
    };
  } catch (error: any) {
    console.error('[Paystack SDK Error] verifyPaystackTransaction:', error);
    return {
      success: false,
      error: error.message || 'Network error verifying Paystack transaction',
    };
  }
}

/**
 * Verify Paystack HMAC SHA512 Webhook Signature
 */
export function verifyPaystackWebhookSignature(requestBody: string, signature: string): boolean {
  if (PAYSTACK_SECRET_KEY.includes('mock')) {
    return true; // Bypass signature in mock mode
  }

  if (!signature) return false;

  const hash = crypto
    .createHmac('sha512', PAYSTACK_SECRET_KEY)
    .update(requestBody)
    .digest('hex');

  return hash === signature;
}
