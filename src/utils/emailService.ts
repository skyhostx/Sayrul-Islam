export const ORDER_NOTIFICATION_EMAIL = 'sayrulislam22@gmail.com';
export const WEBSITE_NAME = 'Sayrul Islam Digital Agency (sayrulislam.com)';
export const WEBSITE_URL = 'https://sayrulislam.com';

export type SubmissionType = 'Service Order' | 'Project Inquiry' | 'Cost Estimate Order';

export const PAYMENT_METHODS = [
  'bKash',
  'Nagad',
  'Rocket',
  'Bank Transfer',
  'Stripe (Credit / Debit Card)',
  'PayPal',
  'Wise',
  'Payoneer',
  'Discuss Payment Later',
] as const;

export interface OrderSummaryPayload {
  orderId: string;
  websiteName: string;
  websiteUrl: string;
  submissionType: SubmissionType;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  orderedItem: string;
  quantity: string;
  totalAmount: string;
  paymentMethod: string;
  paymentReference?: string;
  orderDetails: string;
  sourcePage: string;
  submittedAt: string;
}

export interface PendingOrderDraft {
  submissionType?: SubmissionType;
  service?: string;
  quantity?: number;
  unitLabel?: string;
  budget?: string;
  message?: string;
}

const PENDING_ORDER_STORAGE_KEY = 'sayrul_pending_order_draft';

export function generateOrderId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SI-${y}${m}${d}-${rand}`;
}

export function formatOrderTimestamp(date: Date = new Date()): string {
  try {
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      timeZoneName: 'short',
    });
  } catch {
    return date.toISOString();
  }
}

export function savePendingOrderDraft(draft: PendingOrderDraft): void {
  try {
    window.sessionStorage.setItem(PENDING_ORDER_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // ignore storage errors in restricted environments
  }
}

export function consumePendingOrderDraft(): PendingOrderDraft | null {
  try {
    const raw = window.sessionStorage.getItem(PENDING_ORDER_STORAGE_KEY);
    if (!raw) return null;
    window.sessionStorage.removeItem(PENDING_ORDER_STORAGE_KEY);
    return JSON.parse(raw) as PendingOrderDraft;
  } catch {
    return null;
  }
}

export function buildMailtoFallbackUrl(payload: OrderSummaryPayload): string {
  const subject = `[sayrulislam.com] New ${payload.submissionType}: ${payload.orderedItem} (${payload.orderId})`;
  const bodyLines = [
    `Order / Submission Summary`,
    `========================================`,
    `Website Name: ${payload.websiteName}`,
    `Website URL: ${payload.websiteUrl}`,
    `Order / Reference ID: ${payload.orderId}`,
    `Submission Type: ${payload.submissionType}`,
    `Date & Time: ${payload.submittedAt}`,
    ``,
    `Customer Information:`,
    `- Name / Company: ${payload.customerName}`,
    `- Email: ${payload.customerEmail}`,
    `- WhatsApp / Phone: ${payload.customerPhone || 'Not provided'}`,
    ``,
    `Order Details:`,
    `- Ordered Service / Item: ${payload.orderedItem}`,
    `- Quantity / Scope: ${payload.quantity}`,
    `- Total Amount / Budget: ${payload.totalAmount}`,
    `- Payment Method: ${payload.paymentMethod}`,
    `- Payment Reference / TrxID: ${payload.paymentReference || 'N/A'}`,
    ``,
    `Full Description & Requirements:`,
    payload.orderDetails,
    ``,
    `Submitted From: ${payload.sourcePage}`,
  ];

  return `mailto:${ORDER_NOTIFICATION_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

export interface EmailSendResult {
  success: boolean;
  error?: string;
}

export async function sendOrderSummaryEmail(payload: OrderSummaryPayload): Promise<EmailSendResult> {
  const endpoint = `https://formsubmit.co/ajax/${ORDER_NOTIFICATION_EMAIL}`;

  const bodyData: Record<string, string> = {
    _subject: `[sayrulislam.com] New ${payload.submissionType}: ${payload.orderedItem} (${payload.orderId})`,
    _template: 'table',
    _captcha: 'false',
    _replyto: payload.customerEmail,
    'Website Name': payload.websiteName,
    'Website URL': payload.websiteUrl,
    'Order / Reference ID': payload.orderId,
    'Submission Type': payload.submissionType,
    'Customer Name': payload.customerName,
    'Customer Email': payload.customerEmail,
    'WhatsApp / Phone': payload.customerPhone || 'Not provided',
    'Ordered Service / Item': payload.orderedItem,
    'Quantity / Scope': payload.quantity,
    'Total Amount / Budget': payload.totalAmount,
    'Payment Method': payload.paymentMethod,
    'Payment Reference / TrxID': payload.paymentReference || 'N/A',
    'Full Order Details': payload.orderDetails,
    'Submitted From Page': payload.sourcePage,
    'Date & Time': payload.submittedAt,
  };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(bodyData),
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Email service responded with status ${response.status}.`,
      };
    }

    const result = await response.json();
    if (result?.success === 'false' || result?.success === false) {
      return {
        success: false,
        error: result?.message || 'Unable to deliver email right now.',
      };
    }

    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Network error while sending order summary.',
    };
  }
}
