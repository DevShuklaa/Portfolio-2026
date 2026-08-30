import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, ExternalLink } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [lastMailtoUrl, setLastMailtoUrl] = useState('');

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please include a message.';
    } else if (formData.message.trim().length < 5) {
      newErrors.message = 'Message must be at least 5 characters long.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');

    // Construct direct mailto note payload
    const subject = `Direct Note from ${formData.name} (Portfolio)`;
    const body = `Hi Devesh,\n\n${formData.message}\n\n---\nFrom: ${formData.name}\nEmail: ${formData.email}`;
    const mailtoUrl = `mailto:${portfolioData.personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setLastMailtoUrl(mailtoUrl);

    // Simulate snappy submission and open direct mailto note
    await new Promise(resolve => setTimeout(resolve, 600));

    // Open default mail composer
    window.location.href = mailtoUrl;

    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="w-full bg-[#e8e5de] border-4 border-[#133e3e] rounded-3xl p-6 sm:p-10 hand-shadow relative">
      
      {/* Form Header */}
      <div className="pb-6 mb-6 border-b-2 border-[#133e3e]/15 flex items-center justify-between">
        <div>
          <h3 className="font-display font-black text-2xl sm:text-3xl text-[#133e3e] tracking-tight">
            Send a Direct Note
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[#133e3e]/70 font-medium">
            Drafts directly to {portfolioData.personalInfo.email}
          </p>
        </div>
        <span className="font-hand font-bold text-base sm:text-lg text-[#ea6c28] hidden sm:block">
          Drop a line ✍️
        </span>
      </div>

      {/* Success / Delivery Notification */}
      {status === 'success' && (
        <div className="mb-6 p-4 bg-[#133e3e] text-[#dedad3] border-2 border-[#133e3e] rounded-2xl flex items-start gap-3 hand-shadow-sm animate-fadeIn">
          <CheckCircle2 className="w-6 h-6 text-[#ea6c28] shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-display font-extrabold text-sm sm:text-base text-white">
              Direct Note Ready!
            </h4>
            <p className="font-sans text-xs sm:text-sm text-white/85 mt-0.5 leading-relaxed">
              Your direct note has been drafted to <span className="font-bold underline">{portfolioData.personalInfo.email}</span>. If your mail client didn't open automatically, click below:
            </p>
            <div className="flex items-center gap-3 mt-3 flex-wrap">
              <a
                href={lastMailtoUrl}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#ea6c28] hover:bg-[#cf5513] text-white text-xs font-display font-bold transition-transform hover:-translate-y-0.5"
              >
                <Mail size={13} />
                <span>Open Mail App</span>
              </a>
              <button
                onClick={() => setStatus('idle')}
                className="text-xs font-bold uppercase tracking-wider text-[#ea6c28] underline hover:text-white cursor-pointer"
              >
                Send another note
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {status === 'error' && (
        <div className="mb-6 p-4 bg-red-100 text-red-900 border-2 border-red-900 rounded-2xl flex items-start gap-3">
          <AlertCircle className="w-6 h-6 text-red-600 shrink-0" />
          <div>
            <h4 className="font-bold text-sm">Something went wrong</h4>
            <p className="text-xs mt-0.5">Please try again or email directly at {portfolioData.personalInfo.email}.</p>
          </div>
        </div>
      )}

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" noValidate>
        {/* Name Input */}
        <div>
          <label htmlFor="contact-name" className="block font-display font-extrabold text-xs sm:text-sm uppercase tracking-wider text-[#133e3e] mb-1.5">
            Your Name <span className="text-[#ea6c28]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: '' });
            }}
            placeholder={portfolioData.contact.formFields.namePlaceholder}
            className={`w-full px-4 py-3 bg-[#dedad3] border-2 rounded-2xl font-sans text-sm sm:text-base text-[#133e3e] placeholder-[#133e3e]/40 focus:outline-none focus:ring-2 focus:ring-[#ea6c28] transition-all ${
              errors.name ? 'border-red-600 bg-red-50' : 'border-[#133e3e]'
            }`}
          />
          {errors.name && (
            <p className="mt-1 font-sans text-xs font-semibold text-red-700 flex items-center gap-1">
              <AlertCircle size={12} /> {errors.name}
            </p>
          )}
        </div>

        {/* Email Input */}
        <div>
          <label htmlFor="contact-email" className="block font-display font-extrabold text-xs sm:text-sm uppercase tracking-wider text-[#133e3e] mb-1.5">
            Your Email <span className="text-[#ea6c28]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: '' });
            }}
            placeholder={portfolioData.contact.formFields.emailPlaceholder}
            className={`w-full px-4 py-3 bg-[#dedad3] border-2 rounded-2xl font-sans text-sm sm:text-base text-[#133e3e] placeholder-[#133e3e]/40 focus:outline-none focus:ring-2 focus:ring-[#ea6c28] transition-all ${
              errors.email ? 'border-red-600 bg-red-50' : 'border-[#133e3e]'
            }`}
          />
          {errors.email && (
            <p className="mt-1 font-sans text-xs font-semibold text-red-700 flex items-center gap-1">
              <AlertCircle size={12} /> {errors.email}
            </p>
          )}
        </div>

        {/* Message Input */}
        <div>
          <label htmlFor="contact-message" className="block font-display font-extrabold text-xs sm:text-sm uppercase tracking-wider text-[#133e3e] mb-1.5">
            Your Message <span className="text-[#ea6c28]">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={formData.message}
            onChange={(e) => {
              setFormData({ ...formData, message: e.target.value });
              if (errors.message) setErrors({ ...errors, message: '' });
            }}
            placeholder={portfolioData.contact.formFields.messagePlaceholder}
            className={`w-full px-4 py-3 bg-[#dedad3] border-2 rounded-2xl font-sans text-sm sm:text-base text-[#133e3e] placeholder-[#133e3e]/40 focus:outline-none focus:ring-2 focus:ring-[#ea6c28] transition-all resize-none ${
              errors.message ? 'border-red-600 bg-red-50' : 'border-[#133e3e]'
            }`}
          />
          {errors.message && (
            <p className="mt-1 font-sans text-xs font-semibold text-red-700 flex items-center gap-1">
              <AlertCircle size={12} /> {errors.message}
            </p>
          )}
        </div>

        {/* Submit CTA */}
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full py-4 bg-[#ea6c28] hover:bg-[#cf5513] disabled:opacity-75 text-white font-display font-black text-base sm:text-lg tracking-wide rounded-2xl border-[3px] border-[#133e3e] hand-shadow flex items-center justify-center gap-2 transform active:scale-98 hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>DRAFTING DIRECT NOTE...</span>
            </>
          ) : (
            <>
              <span>{portfolioData.contact.formFields.buttonText}</span>
              <Send size={18} />
            </>
          )}
        </button>
      </form>
    </div>
  );
};
