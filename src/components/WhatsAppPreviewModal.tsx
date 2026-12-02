import {Check, CheckCircle2, Copy, X} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {PrivateLabelBrief, QuoteBasketItem} from '../types/catalogue';
import {formatWhatsAppQuotationText} from '../utils/whatsappFormatter';

interface WhatsAppPreviewModalProps {
  isOpen: boolean;
  items: QuoteBasketItem[];
  privateLabelBrief?: PrivateLabelBrief;
  onClose: () => void;
  onLogDemoEnquiry: (requesterLabel: string, generalNote: string) => void;
}

export function WhatsAppPreviewModal({
  isOpen,
  items,
  privateLabelBrief,
  onClose,
  onLogDemoEnquiry,
}: WhatsAppPreviewModalProps) {
  const [requesterLabel, setRequesterLabel] = useState(
    'Atelier Buyer Desk (Concept Demo)'
  );
  const [generalNote, setGeneralNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setCopied(false);
    setLogged(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const formattedMessage = useMemo(
    () =>
      formatWhatsAppQuotationText({
        items,
        requesterLabel,
        privateLabelBrief,
        generalNote,
      }),
    [items, requesterLabel, privateLabelBrief, generalNote]
  );

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback copy via textarea
      const textarea = document.createElement('textarea');
      textarea.value = formattedMessage;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleLog = () => {
    onLogDemoEnquiry(requesterLabel, generalNote);
    setLogged(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-[2px] p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#F7F4ED] text-[#111312] w-full max-w-3xl border border-[#C9A96E]/45 shadow-2xl my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#092D26] text-[#F7F4ED] px-6 py-4 flex items-center justify-between border-b border-[#C9A96E]/25">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#C9A96E]">
              WhatsApp Enquiry Preview
            </p>
            <h2 id="wa-preview-title" className="font-serif text-2xl font-medium">
              Structured Wholesale Quotation Request
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close WhatsApp preview"
            className="p-1.5 text-[#F7F4ED]/75 hover:text-[#C9A96E] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-5">
          <div className="bg-[#EFE9DC] border border-[#092D26]/15 px-4 py-3 text-xs text-[#092D26]">
            <strong>Preview Only:</strong> This utility formats your selected
            catalogue specifications for clipboard copy. No real WhatsApp
            messages are transmitted and no real personal data should be entered.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="wa-requester"
                className="block text-xs font-medium text-[#111312]/75 mb-1.5"
              >
                Demo Requester / Brand Label
              </label>
              <input
                id="wa-requester"
                type="text"
                value={requesterLabel}
                onChange={(e) => setRequesterLabel(e.target.value)}
                className="w-full bg-white border border-[#092D26]/20 px-3 py-2 text-xs text-[#111312] rounded-sm"
              />
            </div>
            <div>
              <label
                htmlFor="wa-general-note"
                className="block text-xs font-medium text-[#111312]/75 mb-1.5"
              >
                Additional Requirements (Optional)
              </label>
              <input
                id="wa-general-note"
                type="text"
                value={generalNote}
                onChange={(e) => setGeneralNote(e.target.value)}
                placeholder="e.g. Sample kit request, target delivery region..."
                className="w-full bg-white border border-[#092D26]/20 px-3 py-2 text-xs text-[#111312] rounded-sm"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#111312]/75 mb-1.5">
              Copyable Formatted Request
            </span>
            <pre className="bg-[#061E19] text-[#F7F4ED] border border-[#C9A96E]/30 p-5 text-xs font-mono leading-relaxed whitespace-pre-wrap overflow-x-auto max-h-72">
              {formattedMessage}
            </pre>
          </div>
        </div>

        <div className="bg-white border-t border-[#092D26]/15 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleLog}
            disabled={logged || (items.length === 0 && !privateLabelBrief)}
            className="inline-flex items-center gap-2 border border-[#092D26]/25 text-[#092D26] hover:border-[#092D26] disabled:opacity-50 px-4 py-2.5 text-xs font-medium rounded-sm transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>
              {logged ? 'Saved to Demo Dashboard' : 'Save as Demo Enquiry'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 bg-[#092D26] text-[#F7F4ED] hover:bg-[#061E19] px-5 py-2.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#C9A96E]" aria-hidden="true" />
                <span>Copied to Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#C9A96E]" aria-hidden="true" />
                <span>Copy Quotation Request</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
