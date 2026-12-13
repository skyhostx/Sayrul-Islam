import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  MessageSquare, 
  Clock, 
  Send,
  ShoppingCart,
  X,
  Loader2,
  AlertCircle,
  Mail
} from 'lucide-react';
import {
  PAYMENT_METHODS,
  WEBSITE_NAME,
  WEBSITE_URL,
  PendingOrderDraft,
  OrderSummaryPayload,
  generateOrderId,
  formatOrderTimestamp,
  sendOrderSummaryEmail,
  buildMailtoFallbackUrl,
} from '../utils/emailService';
import { Reveal, SMOOTH_EASE } from './MotionPrimitives';

interface EstimatorSectionProps {
  onApplyEstimateToForm?: (summaryText: string, draft?: PendingOrderDraft) => void;
}

interface ServiceOption {
  id: string;
  name: string;
  basePrice: number;
  baseDays: number;
  description: string;
}

const SERVICE_OPTIONS: ServiceOption[] = [
  { id: 'landing-page', name: 'High-Impact Landing Page', basePrice: 280, baseDays: 4, description: 'Conversion-engineered single page for launches & ad campaigns' },
  { id: 'web-design', name: 'Custom Brand Website', basePrice: 480, baseDays: 7, description: 'Bespoke multi-page business website with fluid responsive design' },
  { id: 'ui-ux', name: 'UI/UX Design & Prototyping', basePrice: 420, baseDays: 6, description: 'Research, Figma wireframing, clickable prototypes & design system' },
  { id: 'ecommerce', name: 'Full-Stack E-Commerce Store', basePrice: 750, baseDays: 12, description: 'WooCommerce / custom checkout, payment gateways & inventory' },
  { id: 'seo-speed', name: 'SEO & Speed Optimization', basePrice: 240, baseDays: 3, description: '95+ Google PageSpeed, schema markup & technical crawl audit' },
  { id: 'web-analysis', name: 'Full Web Analysis & Audit', basePrice: 190, baseDays: 2, description: 'Comprehensive UX friction, database and security bottleneck audit' }
];

const ADDONS = [
  { id: 'payments', label: 'Payment Gateway Integration (Stripe/PayPal/Local)', price: 120, days: 2 },
  { id: 'cms', label: 'Custom WordPress / Headless CMS Admin', price: 180, days: 3 },
  { id: 'speed', label: '95+ Google PageSpeed Guarantee', price: 100, days: 1 },
  { id: 'multilang', label: 'Multi-Language (i18n) Support', price: 140, days: 2 },
  { id: 'motion', label: 'Advanced Motion / 60fps Micro-Interactions', price: 110, days: 2 },
  { id: 'seo', label: 'Technical SEO & JSON-LD Schema Suite', price: 90, days: 1 }
];

export const EstimatorSection: React.FC<EstimatorSectionProps> = ({ onApplyEstimateToForm }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('web-design');
  const [pageCount, setPageCount] = useState<number>(5);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['speed', 'seo']);
  const [timelineSpeed, setTimelineSpeed] = useState<'standard' | 'express' | 'rush'>('standard');

  // Direct quick order modal state
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderForm, setOrderForm] = useState({
    name: '',
    email: '',
    phone: '',
    packageQuantity: 1,
    paymentMethod: 'bKash',
    paymentReference: '',
    notes: '',
  });
  const [isSendingOrder, setIsSendingOrder] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderSummaryPayload | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [failedOrderPayload, setFailedOrderPayload] = useState<OrderSummaryPayload | null>(null);

  const selectedService = useMemo(() => {
    return SERVICE_OPTIONS.find(s => s.id === selectedServiceId) || SERVICE_OPTIONS[0];
  }, [selectedServiceId]);

  const toggleAddon = (addonId: string) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter(id => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  const calculation = useMemo(() => {
    let price = selectedService.basePrice;
    let days = selectedService.baseDays;

    // Extra pages (above base 1 page)
    if (selectedService.id !== 'landing-page' && pageCount > 1) {
      const extraPages = pageCount - 1;
      price += extraPages * 45;
      days += Math.ceil(extraPages * 0.8);
    }

    // Addons
    selectedAddons.forEach(addonId => {
      const addon = ADDONS.find(a => a.id === addonId);
      if (addon) {
        price += addon.price;
        days += addon.days;
      }
    });

    // Speed multiplier
    if (timelineSpeed === 'express') {
      price = Math.round(price * 1.2);
      days = Math.max(2, Math.round(days * 0.7));
    } else if (timelineSpeed === 'rush') {
      price = Math.round(price * 1.4);
      days = Math.max(1, Math.round(days * 0.5));
    }

    return { price, days };
  }, [selectedService, pageCount, selectedAddons, timelineSpeed]);

  const generateSummaryText = () => {
    const addonNames = selectedAddons.map(id => ADDONS.find(a => a.id === id)?.label).filter(Boolean).join(', ');
    return `Hi Sayrul, I generated an estimate on sayrulislam.com:
- Service: ${selectedService.name}
- Page Count: ${selectedService.id === 'landing-page' ? 1 : pageCount} pages
- Add-ons: ${addonNames || 'None'}
- Urgency: ${timelineSpeed.toUpperCase()}
- Estimated Budget: ~$${calculation.price} USD (${calculation.days} business days)
Let's discuss my project requirements!`;
  };

  const whatsappHref = useMemo(() => {
    const addonNames = selectedAddons.map(id => ADDONS.find(a => a.id === id)?.label).filter(Boolean).join(', ');
    const text = `Hi Sayrul, I generated an estimate on sayrulislam.com:\n- Service: ${selectedService.name}\n- Page Count: ${selectedService.id === 'landing-page' ? 1 : pageCount} pages\n- Add-ons: ${addonNames || 'None'}\n- Urgency: ${timelineSpeed.toUpperCase()}\n- Estimated Budget: ~$${calculation.price} USD (${calculation.days} business days)\nLet's discuss my project requirements!`;
    return `https://wa.me/8801788911722?text=${encodeURIComponent(text)}`;
  }, [selectedService, pageCount, selectedAddons, timelineSpeed, calculation]);

  const handleApplyToForm = () => {
    const summaryText = generateSummaryText();
    const effectivePages = selectedService.id === 'landing-page' ? 1 : pageCount;
    if (onApplyEstimateToForm) {
      onApplyEstimateToForm(summaryText, {
        submissionType: 'Cost Estimate Order',
        service: selectedService.name,
        quantity: effectivePages,
        unitLabel: effectivePages === 1 ? 'Page' : 'Pages',
        budget: `$${calculation.price} USD`,
        message: summaryText,
      });
    }
  };

  const handleDirectOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderForm.name.trim() || !orderForm.email.trim()) return;

    setIsSendingOrder(true);
    setOrderError(null);
    setFailedOrderPayload(null);

    const qty = Math.max(1, orderForm.packageQuantity);
    const totalUsd = calculation.price * qty;
    const effectivePages = selectedService.id === 'landing-page' ? 1 : pageCount;
    const addonNames = selectedAddons
      .map((id) => ADDONS.find((a) => a.id === id)?.label)
      .filter(Boolean)
      .join(', ');

    const payload: OrderSummaryPayload = {
      orderId: generateOrderId(),
      websiteName: WEBSITE_NAME,
      websiteUrl: WEBSITE_URL,
      submissionType: 'Cost Estimate Order',
      customerName: orderForm.name.trim(),
      customerEmail: orderForm.email.trim(),
      customerPhone: orderForm.phone.trim(),
      orderedItem: selectedService.name,
      quantity: `${qty} Package(s) x ${effectivePages} Page(s)`,
      totalAmount: `$${totalUsd} USD ($${calculation.price} x ${qty})`,
      paymentMethod: orderForm.paymentMethod,
      paymentReference: orderForm.paymentReference.trim(),
      orderDetails: `Package: ${selectedService.name}\nPages: ${effectivePages}\nAdd-ons: ${addonNames || 'None'}\nDelivery Urgency: ${timelineSpeed.toUpperCase()} (~${calculation.days} business days)\nAdditional Notes: ${orderForm.notes.trim() || 'None'}`,
      sourcePage: typeof window !== 'undefined' ? window.location.href : WEBSITE_URL,
      submittedAt: formatOrderTimestamp(),
    };

    const result = await sendOrderSummaryEmail(payload);
    setIsSendingOrder(false);

    if (result.success) {
      setConfirmedOrder(payload);
    } else {
      setFailedOrderPayload(payload);
      setOrderError(
        result.error || 'Could not send order summary automatically. Please retry or use the email button below.'
      );
    }
  };

  return (
    <section
      id="estimator"
      className="py-24 bg-[#090D16] relative border-t border-slate-800/80 overflow-hidden"
    >
      {/* Subtle Continuous Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-0 w-[340px] h-[300px] bg-amber-500/6 blur-[130px] rounded-full pointer-events-none animate-orb-drift"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <Reveal direction="up" className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono uppercase tracking-wider">
            <span>Transparent Pricing Engine</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white tracking-tight">
            Interactive <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 animate-gradient-text">Project Cost</span> &amp; Timeline Estimator
          </h2>
          
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Configure your project scope, select customized feature add-ons, and get an instant accurate estimate with 1-click WhatsApp dispatch.
          </p>
        </Reveal>

        {/* 2-Column Calculator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Controls */}
          <Reveal direction="left" className="lg:col-span-7 bg-slate-900/80 border border-slate-800/90 rounded-2xl p-6 sm:p-8 space-y-8 shadow-xl">
            
            {/* Step 1: Select Service */}
            <div>
              <label className="block text-sm font-heading font-bold text-white mb-3 flex items-center justify-between">
                <span>1. Select Service Type</span>
                <span className="text-xs font-mono text-amber-400 font-normal">Base package</span>
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICE_OPTIONS.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setSelectedServiceId(srv.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                      selectedServiceId === srv.id
                        ? 'bg-amber-500/10 border-amber-500 text-white shadow-md'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div>
                      <div className="text-xs sm:text-sm font-bold font-heading text-white">
                        {srv.name}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                        {srv.description}
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs font-mono pt-2 border-t border-slate-800/60">
                      <span className="text-amber-400 font-bold">from ${srv.basePrice}</span>
                      <span className="text-slate-500">{srv.baseDays} days</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Page / Screen Count Slider */}
            {selectedService.id !== 'landing-page' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-heading font-bold text-white">
                    2. Approximate Pages / Screens
                  </label>
                  <span className="px-3 py-1 rounded-md bg-amber-500/20 text-amber-300 font-mono text-sm font-bold border border-amber-500/30">
                    {pageCount} {pageCount === 1 ? 'Page' : 'Pages'}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="15"
                  value={pageCount}
                  onChange={(e) => setPageCount(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-500">
                  <span>1 Page (Single-page)</span>
                  <span>5 Pages (Standard)</span>
                  <span>10+ Pages (Complex)</span>
                </div>
              </div>
            )}

            {/* Step 3: Add-on Features */}
            <div>
              <label className="block text-sm font-heading font-bold text-white mb-3">
                3. Technical Add-ons &amp; Enhancements
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ADDONS.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3 rounded-xl border text-left transition-all duration-150 flex items-start justify-between gap-2 ${
                        isChecked
                          ? 'bg-amber-500/10 border-amber-500/60 text-white'
                          : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <div
                          className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 ${
                            isChecked
                              ? 'bg-amber-500 text-slate-950 font-bold'
                              : 'border border-slate-700 bg-slate-900'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <div>
                          <div className="text-xs font-medium text-slate-200 leading-snug">
                            {addon.label}
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-amber-400 shrink-0 font-bold">
                        +${addon.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Urgency / Delivery Speed */}
            <div>
              <label className="block text-sm font-heading font-bold text-white mb-3">
                4. Project Urgency &amp; Delivery Speed
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'standard', name: 'Standard Pace', desc: 'Optimal workflow' },
                  { id: 'express', name: 'Express Speed', desc: '30% faster delivery' },
                  { id: 'rush', name: 'Priority Rush', desc: 'Direct priority queue' }
                ].map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setTimelineSpeed(tier.id as any)}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      timelineSpeed === tier.id
                        ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-heading font-bold">{tier.name}</div>
                    <div className={`text-[10px] mt-0.5 ${timelineSpeed === tier.id ? 'text-slate-900 font-medium' : 'text-slate-500'}`}>
                      {tier.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </Reveal>

          {/* Right Column: Dynamic Price Summary Card */}
          <Reveal direction="right" className="lg:col-span-5 sticky top-24 space-y-4">
            <div className="rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 border border-amber-500/40 p-6 sm:p-8 shadow-2xl shadow-black/60 relative overflow-hidden animate-border-glow">
              
              {/* Subtle top ambient glow */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-amber-500/15 rounded-full blur-2xl pointer-events-none animate-pulse-glow" />

              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="text-xs font-mono text-amber-400 uppercase tracking-wider">
                  Estimate Breakdown
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Fixed-Price Guarantee
                </span>
              </div>

              {/* Big Price Display */}
              <div className="py-6 text-center space-y-1">
                <div className="text-xs text-slate-400 font-mono">Estimated Investment</div>
                <motion.div
                  key={calculation.price}
                  initial={{ opacity: 0.65, scale: 0.94, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                  className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight flex items-center justify-center"
                >
                  <span className="text-amber-400">$</span>
                  {calculation.price}
                  <span className="text-sm text-slate-500 font-normal ml-1">USD</span>
                </motion.div>
                <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-mono pt-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Estimated Turnaround: ~{calculation.days} Business Days</span>
                </div>
              </div>

              {/* Selected Summary Items */}
              <div className="space-y-2.5 py-4 border-t border-b border-slate-800 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Selected Package:</span>
                  <span className="font-semibold text-white">{selectedService.name}</span>
                </div>

                {selectedService.id !== 'landing-page' && (
                  <div className="flex justify-between text-slate-300">
                    <span>Scope:</span>
                    <span className="font-mono text-slate-200">{pageCount} Custom Pages</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-300">
                  <span>Active Add-ons:</span>
                  <span className="font-mono text-amber-400">{selectedAddons.length} Selected</span>
                </div>

                <div className="flex justify-between text-slate-300">
                  <span>Delivery Urgency:</span>
                  <span className="capitalize text-slate-200">{timelineSpeed}</span>
                </div>
              </div>

              {/* CTAs to Dispatch Estimate / Place Order */}
              <div className="pt-6 space-y-3">
                <button
                  type="button"
                  id="estimator-direct-order-btn"
                  onClick={() => {
                    setConfirmedOrder(null);
                    setOrderError(null);
                    setFailedOrderPayload(null);
                    setShowOrderModal(true);
                  }}
                  className="btn-shimmer w-full py-3.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Order This Package Now (${calculation.price} USD)</span>
                </button>

                <a
                  id="estimator-whatsapp-send"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Estimate to WhatsApp (+8801788911722)</span>
                </a>

                <button
                  type="button"
                  onClick={handleApplyToForm}
                  className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5 text-amber-400" />
                  <span>Apply Estimate to Full Order Form</span>
                </button>
              </div>

              {/* Guarantees */}
              <div className="mt-4 pt-4 border-t border-slate-800/80 text-[11px] text-slate-400 text-center space-y-1">
                <p>&bull; Includes 30 Days Free Post-Launch Support &amp; QA</p>
                <p>&bull; 100% Milestone-Based Secure Billing (50/50 split)</p>
              </div>

            </div>
          </Reveal>

        </div>

      </div>

      {/* Direct Package Order Checkout Modal */}
      <AnimatePresence>
        {showOrderModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => !isSendingOrder && setShowOrderModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.28, ease: SMOOTH_EASE }}
              className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0F172A] border border-amber-500/40 p-6 sm:p-7 shadow-2xl space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
            <button
              type="button"
              disabled={isSendingOrder}
              onClick={() => setShowOrderModal(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              aria-label="Close order modal"
            >
              <X className="w-5 h-5" />
            </button>

            {confirmedOrder ? (
              <div className="py-4 space-y-5 text-center">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7 stroke-[3]" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-heading font-bold text-white">Order Confirmed!</h3>
                  <p className="text-xs text-slate-300">
                    Your complete order summary has been emailed to our team.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-left space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Order ID:</span>
                    <span className="font-mono text-amber-400 font-bold">{confirmedOrder.orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Website:</span>
                    <span className="text-white font-semibold">{confirmedOrder.websiteName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Package:</span>
                    <span className="text-amber-300 font-semibold">{confirmedOrder.orderedItem}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Quantity:</span>
                    <span className="text-slate-200 font-mono">{confirmedOrder.quantity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Amount:</span>
                    <span className="text-emerald-400 font-mono font-bold">{confirmedOrder.totalAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Payment Method:</span>
                    <span className="text-white font-semibold">{confirmedOrder.paymentMethod}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowOrderModal(false)}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleDirectOrderSubmit} className="space-y-4">
                <div className="pr-8">
                  <span className="text-[11px] font-mono text-amber-400 uppercase tracking-wider">
                    Direct Order Checkout &bull; sayrulislam.com
                  </span>
                  <h3 className="text-xl font-heading font-bold text-white mt-0.5">
                    {selectedService.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Unit Price: <strong className="text-amber-400">${calculation.price} USD</strong> &bull;{' '}
                    {selectedService.id === 'landing-page' ? '1 Page' : `${pageCount} Pages`} &bull; ~{calculation.days} Days
                  </p>
                </div>

                {orderError && (
                  <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-200 space-y-2">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>{orderError}</span>
                    </div>
                    {failedOrderPayload && (
                      <a
                        href={buildMailtoFallbackUrl(failedOrderPayload)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-100 border border-rose-400/30 font-semibold"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send Summary via Email App</span>
                      </a>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={orderForm.name}
                      onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={orderForm.email}
                      onChange={(e) => setOrderForm({ ...orderForm, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">WhatsApp / Phone</label>
                    <input
                      type="tel"
                      value={orderForm.phone}
                      onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                      placeholder="+8801XXXXXXXXX"
                      className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">Package Quantity *</label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      required
                      value={orderForm.packageQuantity}
                      onChange={(e) =>
                        setOrderForm({
                          ...orderForm,
                          packageQuantity: Math.max(1, parseInt(e.target.value, 10) || 1),
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-800 rounded-xl text-white font-mono focus:outline-none focus:border-amber-500/60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">Payment Method *</label>
                    <select
                      value={orderForm.paymentMethod}
                      onChange={(e) => setOrderForm({ ...orderForm, paymentMethod: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500/60"
                    >
                      {PAYMENT_METHODS.map((method) => (
                        <option key={method} value={method}>
                          {method}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">TrxID / Payment Note</label>
                    <input
                      type="text"
                      value={orderForm.paymentReference}
                      onChange={(e) => setOrderForm({ ...orderForm, paymentReference: e.target.value })}
                      placeholder="Optional TrxID or note"
                      className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Additional Requirements</label>
                  <textarea
                    rows={2}
                    value={orderForm.notes}
                    onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                    placeholder="Domain name, design references, or special notes..."
                    className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60"
                  />
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400">
                    Total Order ({orderForm.packageQuantity} x ${calculation.price}):
                  </span>
                  <span className="text-lg font-mono font-extrabold text-amber-400">
                    ${calculation.price * Math.max(1, orderForm.packageQuantity)} USD
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSendingOrder}
                  className="w-full py-3.5 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
                >
                  {isSendingOrder ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Order...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Confirm &amp; Place Order</span>
                    </>
                  )}
                </button>
              </form>
            )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
