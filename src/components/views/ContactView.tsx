'use client';

import React, { useState, FormEvent } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/portfolioData';

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setStatusMessage(null);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (accessKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: name || 'Portfolio Visitor',
            email,
            subject: subject || 'Engineering Opportunity',
            message,
            to_email: PERSONAL_INFO.email,
          }),
        });
        const data = await res.json();
        if (res.ok && data?.success) {
          setStatusMessage(`Message delivered directly to ${PERSONAL_INFO.email}.`);
          setMessage('');
          setIsSubmitting(false);
          return;
        }
      } catch {
        // Fall through to mailto dispatch
      }
    }

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subject || 'Engineering Opportunity'
    )}&body=${encodeURIComponent(
      `From: ${name || 'Visitor'} (${email})\n\n${message}`
    )}`;

    try {
      await navigator.clipboard.writeText(
        `To: ${PERSONAL_INFO.email}\nSubject: ${subject || 'Engineering Opportunity'}\n\n${message}`
      );
    } catch {
      // Ignore clipboard failure
    }

    window.location.href = mailtoUrl;
    setStatusMessage(
      `Opening your mail client to ${PERSONAL_INFO.email} (draft also copied to clipboard).`
    );
    setIsSubmitting(false);
  };

  return (
    <div className="space-y-8 max-w-2xl">
      {/* Header */}
      <div className="pb-5 border-b border-[#222226]">
        <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5a5a63] mb-2">
          05 / CONTACT
        </div>
        <h2 className="text-2xl font-medium tracking-tight text-[#ededef]">
          Direct Contact
        </h2>
        <p className="text-sm text-[#8a8a93] mt-1">
          Open to 2027 Software Engineering, Cloud Infrastructure, and Applied AI internships or full-time roles.
        </p>
      </div>

      {/* Direct Channels Strip */}
      <div className="border border-[#222226] bg-[#111113] divide-y sm:divide-y-0 sm:divide-x divide-[#222226] grid grid-cols-1 sm:grid-cols-2">
        <div className="p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#5a5a63]">
              Email
            </div>
            <div className="text-xs font-mono text-[#ededef] truncate mt-1">
              {PERSONAL_INFO.email}
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-mono border border-[#222226] bg-[#0d0d0f] text-[#b8b8c0] hover:text-[#ededef] hover:border-[#34343b] transition-colors shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-[#52a86c]" />
                <span className="text-[#52a86c]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="p-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#5a5a63]">
              Phone · Location
            </div>
            <div className="text-xs font-mono text-[#ededef] tabular-nums mt-1">
              <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:underline">
                {PERSONAL_INFO.phone}
              </a>
              <span className="text-[#5a5a63]"> · {PERSONAL_INFO.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Direct Message Form */}
      <form
        onSubmit={handleSubmit}
        className="border border-[#222226] bg-[#111113] p-5 sm:p-6 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-[11px] font-mono text-[#8a8a93] mb-1.5"
            >
              Name / Team
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex · Infra Recruiting"
              className="touch-target w-full px-3 py-2 text-xs font-mono border border-[#222226] bg-[#0a0a0b] text-[#ededef] placeholder-[#5a5a63] focus:border-[#ededef] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-[11px] font-mono text-[#8a8a93] mb-1.5"
            >
              Work Email *
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="touch-target w-full px-3 py-2 text-xs font-mono border border-[#222226] bg-[#0a0a0b] text-[#ededef] placeholder-[#5a5a63] focus:border-[#ededef] focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-[11px] font-mono text-[#8a8a93] mb-1.5"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Role, team, or engineering discussion"
            className="touch-target w-full px-3 py-2 text-xs font-mono border border-[#222226] bg-[#0a0a0b] text-[#ededef] placeholder-[#5a5a63] focus:border-[#ededef] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-[11px] font-mono text-[#8a8a93] mb-1.5"
          >
            Message *
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share details on the role, team, or systems problem..."
            className="w-full px-3 py-2.5 text-xs font-mono border border-[#222226] bg-[#0a0a0b] text-[#ededef] placeholder-[#5a5a63] focus:border-[#ededef] focus:outline-none transition-colors leading-relaxed"
          />
        </div>

        {statusMessage && (
          <div className="p-3 border border-[#3a5c44] bg-[#0f1511] text-xs font-mono text-[#52a86c]">
            {statusMessage}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <span className="text-[11px] font-mono text-[#5a5a63]">
            Routes directly to {PERSONAL_INFO.email}
          </span>
          <button
            type="submit"
            disabled={isSubmitting}
            className="touch-target sm:min-h-0 inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-mono border border-[#ededef] bg-[#ededef] text-[#0a0a0b] hover:bg-[#d8d8dc] disabled:opacity-50 transition-colors cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isSubmitting ? 'Sending…' : 'Send Message'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
