import {X} from 'lucide-react';
import {useState} from 'react';

export function DemoNoticeBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Concept demonstration disclosure"
      className="bg-[#111312] text-[#F7F4ED] border-b border-[#C9A96E]/25 px-4 sm:px-6 h-9 flex items-center justify-between gap-4 text-xs"
    >
      <p className="truncate font-normal tracking-wide">
        <span className="font-semibold text-[#C9A96E]">Unofficial Concept Demo</span>
        <span className="mx-2 text-[#C9A96E]/60" aria-hidden="true">
          ·
        </span>
        <span className="text-[#F7F4ED]/85">
          Fictional sample products, demonstration enquiries, and illustrative imagery only. No real pricing, orders, or WhatsApp messages.
        </span>
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss concept demo notice"
        className="shrink-0 p-1 text-[#F7F4ED]/70 hover:text-[#C9A96E] transition-colors rounded"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
