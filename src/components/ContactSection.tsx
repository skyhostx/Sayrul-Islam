import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  Mail, 
  Globe, 
  Send, 
  Copy, 
  Check, 
  Clock, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp,
  MapPin,
  CreditCard,
  ShoppingBag,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { PERSONAL_INFO, FAQS, SERVICES } from '../data/portfolioData';
import {
  PAYMENT_METHODS,
  WEBSITE_NAME,
  WEBSITE_URL,
  SubmissionType,
  OrderSummaryPayload,
  consumePendingOrderDraft,
  generateOrderId,
  formatOrderTimestamp,
  sendOrderSummaryEmail,
  buildMailtoFallbackUrl,
} from '../utils/emailService';
import { Reveal, StaggerContainer, StaggerItem, SMOOTH_EASE } from './MotionPrimitives';

interface ContactSectionProps {
  initialMessage?: string;
}

const SERVICE_OPTIONS_LIST = [
  ...SERVICES.map((s) => s.title),
  'High-Impact Landing Page',
  'Custom Brand Website',
  'UI/UX Design & Prototyping',
  'Full-Stack E-Commerce Store',
  'SEO & Speed Optimization',
  'Full Web Analysis & Audit',
  'Full Stack Custom Application',
  'Other / General Consultation',
];

const BUDGET_PRESETS = [
  'Under $500',
  '$500 - $1,500',
  '$1,500 - $3,500',
  '$3,500+',
];

export const ContactSection: React.FC<ContactSectionProps> = ({ initialMessage = '' }) => {
  const [submissionType, setSubmissionType] = useState<SubmissionType>('Service Order');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Web Design',
    quantity: 1,
    unitLabel: 'Project / Package',
    budget: '$500 - $1,500',
    paymentMethod: 'bKash',
    paymentReference: '',
    message: initialMessage,
  });

  useEffect(() => {
    const draft = consumePendingOrderDraft();
    if (draft) {
      if (draft.submissionType) {
        setSubmissionType(draft.submissionType);
      }
      setFormData((prev) => ({
        ...prev,
        service: draft.service || prev.service,
        quantity: draft.quantity && draft.quantity > 0 ? draft.quantity : prev.quantity,
        unitLabel: draft.unitLabel || prev.unitLabel,
        budget: draft.budget || prev.budget,
        message: draft.message || prev.message,
      }));
    }
  }, []);

  useEffect(() => {
    if (initialMessage) {
      setFormData((prev) => ({ ...prev, message: initialMessage }));
    }
  }, [initialMessage]);

  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<OrderSummaryPayload | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [failedPayload, setFailedPayload] = useState<OrderSummaryPayload | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const copyToClipboard = (text: string, type: string) => {
    try {
      if (navigator?.clipboard?.writeText) {
        navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedItem(type);
      setTimeout(() => setCopiedItem(null), 2500);
    } catch {
      setCopiedItem(type);
      setTimeout(() => setCopiedItem(null), 2500);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setFailedPayload(null);

    const payload: OrderSummaryPayload = {
      orderId: generateOrderId(),
      websiteName: WEBSITE_NAME,
      websiteUrl: WEBSITE_URL,
      submissionType,
      customerName: formData.name.trim(),
      customerEmail: formData.email.trim(),
      customerPhone: formData.phone.trim(),
      orderedItem: formData.service,
      quantity: `${formData.quantity} (${formData.unitLabel})`,
      totalAmount: formData.budget.trim() || 'To Be Quoted',
      paymentMethod: formData.paymentMethod,
      paymentReference: formData.paymentReference.trim(),
      orderDetails: formData.message.trim(),
      sourcePage: typeof window !== 'undefined' ? window.location.href : WEBSITE_URL,
      submittedAt: formatOrderTimestamp(),
    };

    const result = await sendOrderSummaryEmail(payload);
    setIsSubmitting(false);

    if (result.success) {
      setSubmittedOrder(payload);
    } else {
      setFailedPayload(payload);
      setSubmitError(
        result.error ||
          'We could not send your order summary automatically. Please try again or send directly via email.'
      );
    }
  };

  const handleResetForm = () => {
    setSubmittedOrder(null);
    setSubmitError(null);
    setFailedPayload(null);
    setFormData((prev) => ({
      ...prev,
      quantity: 1,
      unitLabel: 'Project / Package',
      paymentReference: '',
      message: '',
    }));
  };

  // Ensure current selected service is always present in dropdown options
  const availableServices = SERVICE_OPTIONS_LIST.includes(formData.service)
    ? SERVICE_OPTIONS_LIST
    : [formData.service, ...SERVICE_OPTIONS_LIST];

  return (
    <section
      id="contact"
      className="py-24 bg-[#0D1322] relative border-t border-slate-800/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <Reveal direction="up" className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono uppercase tracking-wider">
            <span>Let's Build Something High-Impact</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white tracking-tight">
            Start Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 animate-gradient-text">Project</span> or Place an Order
          </h2>
          
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Ready to build a minimal, fast, and conversion-focused web presence? Reach out directly via WhatsApp or submit your order and project brief below.
          </p>
        </Reveal>

        {/* 2-Column Contact Info & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left Column: Direct Channels & Fast Connect */}
          <Reveal direction="left" className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp Priority Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/40 shadow-xl space-y-4 animate-emerald-glow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <MessageSquare className="w-6 h-6 fill-emerald-400/20" />
                  </div>
                  <div>
                    <h3 className="text-base font-heading font-bold text-white">
                      Direct WhatsApp
                    </h3>
                    <p className="text-xs text-emerald-400 font-mono">
                      Fastest Response (&lt; 15 mins)
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyToClipboard(PERSONAL_INFO.whatsappNumber, 'whatsapp')}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                  title="Copy Phone Number"
                >
                  {copiedItem === 'whatsapp' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="text-lg sm:text-xl font-mono font-bold text-white">
                {PERSONAL_INFO.whatsappDisplay}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Connect directly with Sayrul Islam for immediate scope discussions, wireframe reviews, and instant estimates.
              </p>

              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5"
              >
                <MessageSquare className="w-4 h-4 fill-slate-950" />
                <span>Open WhatsApp Chat Now</span>
              </a>
            </div>

            {/* Email & Website Info Cards */}
            <div className="space-y-3">
              {/* Email */}
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-mono">Email Address</div>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm font-semibold text-slate-200 hover:text-amber-400">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(PERSONAL_INFO.email, 'email')}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                  title="Copy email"
                >
                  {copiedItem === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Website */}
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-mono">Official Website</div>
                    <a href="https://sayrulislam.com" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-200 hover:text-sky-400">
                      {PERSONAL_INFO.website}
                    </a>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10">
                  Live
                </span>
              </div>

              {/* Location */}
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Location &amp; Working Hours</div>
                  <div className="text-xs font-semibold text-slate-200">
                    Dhaka, Bangladesh &bull; UTC+6 (Flexible for US, UK &amp; AU Timezones)
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Guarantees */}
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>NDA &amp; Confidentiality Protected</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Proposal &amp; Wireframe within 24 Hours</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-sky-400" />
                <span>Supports bKash, Nagad, Bank, Stripe, PayPal, Wise &amp; Payoneer</span>
              </div>
            </div>

          </Reveal>

          {/* Right Column: Interactive Order & Contact Form */}
          <Reveal direction="right" className="lg:col-span-7 bg-slate-900/80 border border-slate-800/90 rounded-2xl p-6 sm:p-8 shadow-2xl">
            {submittedOrder ? (
              <div className="py-6 space-y-6">
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-lg">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-white">
                    {submittedOrder.submissionType} Submitted!
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Thank you, <strong className="text-white">{submittedOrder.customerName}</strong>. Your complete order summary has been sent to our team, and Sayrul Islam will follow up within 24 hours.
                  </p>
                </div>

                {/* Order Summary Receipt */}
                <div className="p-5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
                    <span className="font-mono text-amber-400 font-bold uppercase tracking-wider">
                      Order Summary Receipt
                    </span>
                    <span className="font-mono text-slate-400">{submittedOrder.orderId}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Website:</span>
                    <span className="text-white font-semibold text-right">{submittedOrder.websiteName}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Ordered Service:</span>
                    <span className="text-amber-300 font-semibold text-right">{submittedOrder.orderedItem}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Quantity / Scope:</span>
                    <span className="text-slate-200 font-mono text-right">{submittedOrder.quantity}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Amount / Budget:</span>
                    <span className="text-emerald-400 font-mono font-bold text-right">{submittedOrder.totalAmount}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Payment Method:</span>
                    <span className="text-slate-200 font-semibold text-right">{submittedOrder.paymentMethod}</span>
                  </div>
                  {submittedOrder.paymentReference && (
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-400">Payment Ref / TrxID:</span>
                      <span className="text-slate-200 font-mono text-right">{submittedOrder.paymentReference}</span>
                    </div>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/8801788911722?text=${encodeURIComponent(
                      `Hi Sayrul, I just submitted ${submittedOrder.submissionType} (${submittedOrder.orderId}) on sayrulislam.com:\n- Service: ${submittedOrder.orderedItem}\n- Quantity: ${submittedOrder.quantity}\n- Budget/Amount: ${submittedOrder.totalAmount}\n- Payment Method: ${submittedOrder.paymentMethod}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Confirm on WhatsApp for Priority</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="text-xs text-slate-400 hover:text-white underline font-mono"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                  <div>
                    <h3 className="text-lg font-heading font-bold text-white flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-amber-400" />
                      <span>Order a Service / Send Inquiry</span>
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Complete summary is emailed instantly upon submission
                    </p>
                  </div>

                  {/* Mode Switcher */}
                  <div className="inline-flex p-1 rounded-xl bg-slate-950 border border-slate-800 self-start sm:self-auto">
                    {(['Service Order', 'Project Inquiry'] as SubmissionType[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setSubmissionType(mode)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          submissionType === mode || (mode === 'Service Order' && submissionType === 'Cost Estimate Order')
                            ? 'bg-amber-500 text-slate-950 shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {mode === 'Service Order' ? 'Place Order' : 'Inquiry'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Error Alert with Mailto Fallback */}
                {submitError && (
                  <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-200 space-y-2.5">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-rose-300">Automatic email delivery encountered an issue</p>
                        <p className="text-rose-200/80 mt-0.5">{submitError}</p>
                      </div>
                    </div>
                    {failedPayload && (
                      <a
                        href={buildMailtoFallbackUrl(failedPayload)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-100 border border-rose-400/30 font-semibold transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send Order Summary via Email App</span>
                      </a>
                    )}
                  </div>
                )}

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Your Name / Company *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Johnson"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950/80 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950/80 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60"
                    />
                  </div>
                </div>

                {/* Phone & Service Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      WhatsApp / Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+8801XXXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950/80 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Service / Item Ordered *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950/80 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500/60"
                    >
                      {availableServices.map((serviceName) => (
                        <option key={serviceName} value={serviceName}>
                          {serviceName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Quantity & Order Amount / Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Quantity / Units *
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        max={100}
                        required
                        value={formData.quantity}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            quantity: Math.max(1, parseInt(e.target.value, 10) || 1),
                          })
                        }
                        className="w-24 px-3 py-2.5 text-sm bg-slate-950/80 border border-slate-800 rounded-xl text-white font-mono focus:outline-none focus:border-amber-500/60"
                      />
                      <input
                        type="text"
                        value={formData.unitLabel}
                        onChange={(e) => setFormData({ ...formData, unitLabel: e.target.value })}
                        placeholder="e.g. Package / Pages"
                        className="flex-1 px-3 py-2.5 text-sm bg-slate-950/80 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/60"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Order Amount / Budget (USD) *
                    </label>
                    <input
                      type="text"
                      list="order-budget-presets"
                      required
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      placeholder="e.g. $500 USD or $500 - $1,500"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950/80 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60"
                    />
                    <datalist id="order-budget-presets">
                      {BUDGET_PRESETS.map((preset) => (
                        <option key={preset} value={preset} />
                      ))}
                    </datalist>
                  </div>
                </div>

                {/* Payment Method & Optional Reference */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Payment Method *
                    </label>
                    <select
                      value={formData.paymentMethod}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950/80 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500/60"
                    >
                      {PAYMENT_METHODS.map((method) => (
                        <option key={method} value={method}>
                          {method}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Transaction ID / Payment Note (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.paymentReference}
                      onChange={(e) => setFormData({ ...formData, paymentReference: e.target.value })}
                      placeholder="TrxID, Last 4 digits, or Invoice request"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-950/80 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Project / Order Details &amp; Requirements *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your order, website goals, preferred timeline, reference links..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-950/80 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60 leading-relaxed font-sans"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-shimmer w-full py-3.5 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Order Summary...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>
                        {submissionType === 'Project Inquiry'
                          ? 'Send Project Request'
                          : 'Confirm & Submit Order'}
                      </span>
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>

        </div>

        {/* Frequently Asked Questions Accordion */}
        <div className="pt-12 border-t border-slate-800/80 max-w-4xl mx-auto">
          <Reveal direction="up" className="text-center mb-10 space-y-2">
            <h3 className="text-2xl font-heading font-bold text-white">
              Frequently Asked Questions
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Clear answers about project workflows, billing, and technical deliverables.
            </p>
          </Reveal>

          <StaggerContainer staggerDelay={0.07} className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <StaggerItem key={idx} direction="up">
                  <div className="rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 overflow-hidden transition-colors">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                    >
                      <span className="font-heading font-bold text-sm sm:text-base text-slate-200">
                        {faq.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                        className="text-amber-400 shrink-0"
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-slate-800/60">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

      </div>
    </section>
  );
};
