import {
  ArrowLeft,
  Check,
  Copy,
  Eye,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {EnquiryRecord, EnquiryStatus} from '../types/catalogue';
import {formatWhatsAppQuotationText} from '../utils/whatsappFormatter';

interface EnquiryDashboardProps {
  enquiries: EnquiryRecord[];
  onUpdateStatus: (id: string, status: EnquiryStatus) => void;
  onResetDemo: () => void;
  onBackToCatalogue: () => void;
}

const STATUS_OPTIONS: EnquiryStatus[] = [
  'New Enquiry',
  'Quotation Prepared',
  'Follow-up',
  'Confirmed',
];

function statusStyle(status: EnquiryStatus): string {
  switch (status) {
    case 'New Enquiry':
      return 'bg-[#092D26]/10 text-[#092D26] border-[#092D26]/25';
    case 'Quotation Prepared':
      return 'bg-[#C9A96E]/20 text-[#6F5320] border-[#C9A96E]/50';
    case 'Follow-up':
      return 'bg-amber-50 text-amber-900 border-amber-300';
    case 'Confirmed':
      return 'bg-emerald-50 text-emerald-900 border-emerald-300';
  }
}

export function EnquiryDashboard({
  enquiries,
  onUpdateStatus,
  onResetDemo,
  onBackToCatalogue,
}: EnquiryDashboardProps) {
  const [statusFilter, setStatusFilter] = useState<EnquiryStatus | 'All'>('All');
  const [channelFilter, setChannelFilter] = useState<
    'All' | 'Catalogue Quote' | 'Private Label Brief'
  >('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedEnquiry, setInspectedEnquiry] =
    useState<EnquiryRecord | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const summaryCounts = useMemo(() => {
    const counts: Record<EnquiryStatus, number> = {
      'New Enquiry': 0,
      'Quotation Prepared': 0,
      'Follow-up': 0,
      Confirmed: 0,
    };
    enquiries.forEach((enq) => {
      counts[enq.status] += 1;
    });
    return counts;
  }, [enquiries]);

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((enq) => {
      if (statusFilter !== 'All' && enq.status !== statusFilter) return false;
      if (channelFilter !== 'All' && enq.channel !== channelFilter) return false;
      if (!q) return true;
      return (
        enq.referenceCode.toLowerCase().includes(q) ||
        enq.clientConceptName.toLowerCase().includes(q) ||
        enq.summaryNote.toLowerCase().includes(q)
      );
    });
  }, [enquiries, statusFilter, channelFilter, searchQuery]);

  const activeInspected = useMemo(() => {
    if (!inspectedEnquiry) return null;
    return enquiries.find((e) => e.id === inspectedEnquiry.id) || null;
  }, [enquiries, inspectedEnquiry]);

  const copyFormattedRecord = async (record: EnquiryRecord) => {
    const text = formatWhatsAppQuotationText({
      items: record.items,
      requesterLabel: `${record.clientConceptName} — ${record.contactAlias}`,
      referenceCode: record.referenceCode,
      privateLabelBrief: record.privateLabelBrief,
      generalNote: record.summaryNote,
    });
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(record.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      aria-label="Customer Enquiry Dashboard"
      className="min-h-[75vh] bg-[#F7F4ED] text-[#111312] py-10 lg:py-14"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#092D26]/15">
          <div>
            <button
              type="button"
              onClick={onBackToCatalogue}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#092D26] hover:text-[#C9A96E] mb-3 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Return to Catalogue</span>
            </button>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#092D26]/70 mb-1.5">
              Fictional Demonstration Records · Local Browser State
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#092D26]">
              Customer Enquiry &amp; Quotation Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex items-center gap-2 border border-[#092D26]/25 bg-white text-[#092D26] hover:border-[#092D26] px-4 py-2.5 text-xs font-medium rounded-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Demo Data</span>
            </button>
          </div>
        </div>

        {/* Summary Reporting Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 py-6 border-b border-[#092D26]/12">
          <div className="bg-white border border-[#092D26]/12 p-4">
            <p className="text-xs text-[#111312]/65 mb-1">Total Demo Enquiries</p>
            <p className="font-serif text-3xl font-semibold text-[#092D26] tabular-nums">
              {enquiries.length}
            </p>
          </div>
          {STATUS_OPTIONS.map((status) => (
            <div key={status} className="bg-white border border-[#092D26]/12 p-4">
              <p className="text-xs text-[#111312]/65 mb-1">{status}</p>
              <p className="font-serif text-3xl font-semibold text-[#111312] tabular-nums">
                {summaryCounts[status]}
              </p>
            </div>
          ))}
        </div>

        {/* Filters Toolbar */}
        <div className="py-5 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          <div
            role="tablist"
            aria-label="Filter enquiries by status"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {(['All', ...STATUS_OPTIONS] as const).map((st) => {
              const active = statusFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#092D26] text-[#F7F4ED] border-[#092D26]'
                      : 'bg-white text-[#111312]/80 border-[#092D26]/15 hover:border-[#092D26]/45'
                  }`}
                >
                  {st === 'All' ? 'All Statuses' : st}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <select
              aria-label="Filter by enquiry channel"
              value={channelFilter}
              onChange={(e) =>
                setChannelFilter(
                  e.target.value as
                    | 'All'
                    | 'Catalogue Quote'
                    | 'Private Label Brief'
                )
              }
              className="bg-white border border-[#092D26]/20 px-3 py-2 text-xs font-medium text-[#092D26] rounded-sm"
            >
              <option value="All">All Channels</option>
              <option value="Catalogue Quote">Catalogue Quote</option>
              <option value="Private Label Brief">Private Label Brief</option>
            </select>

            <div className="relative min-w-[240px]">
              <Search
                className="w-4 h-4 text-[#092D26]/55 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reference or concept..."
                aria-label="Search demo enquiries"
                className="w-full bg-white border border-[#092D26]/20 pl-9 pr-3 py-2 text-xs text-[#111312] rounded-sm"
              />
            </div>
          </div>
        </div>

        {/* Enquiries Data Table */}
        <div className="bg-white border border-[#092D26]/15 overflow-x-auto">
          {filteredEnquiries.length === 0 ? (
            <div className="py-14 px-6 text-center">
              <p className="font-serif text-2xl text-[#092D26] mb-2">
                No matching demonstration enquiries
              </p>
              <p className="text-xs text-[#111312]/65 mb-5">
                Adjust your status filter or restore the initial sample records.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('All');
                  setChannelFilter('All');
                  setSearchQuery('');
                }}
                className="bg-[#092D26] text-[#F7F4ED] px-4 py-2 text-xs font-medium rounded-sm cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="border-b border-[#092D26]/15 bg-[#EFE9DC]/65 text-[11px] font-semibold uppercase tracking-wider text-[#092D26]/75">
                  <th className="py-3.5 px-4">Reference</th>
                  <th className="py-3.5 px-4">Sample Client Concept</th>
                  <th className="py-3.5 px-4">Channel</th>
                  <th className="py-3.5 px-4">Items / Scope</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#092D26]/10 text-xs">
                {filteredEnquiries.map((record) => (
                  <tr
                    key={record.id}
                    className="hover:bg-[#F7F4ED]/70 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-mono tabular-nums text-[#092D26] font-medium whitespace-nowrap">
                      {record.referenceCode}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#111312]">
                        {record.clientConceptName}
                      </p>
                      <p className="text-[11px] text-[#111312]/60">
                        {record.contactAlias}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-[#111312]/80">
                      {record.channel}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <p className="truncate text-[#111312]/80">
                        {record.items.length > 0
                          ? `${record.items.length} line item${
                              record.items.length > 1 ? 's' : ''
                            } · ${record.summaryNote}`
                          : record.summaryNote}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-[#111312]/70 whitespace-nowrap">
                      {record.createdAt}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <select
                        aria-label={`Update status for ${record.referenceCode}`}
                        value={record.status}
                        onChange={(e) =>
                          onUpdateStatus(
                            record.id,
                            e.target.value as EnquiryStatus
                          )
                        }
                        className={`border px-2.5 py-1.5 text-xs font-medium rounded-sm cursor-pointer ${statusStyle(
                          record.status
                        )}`}
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setInspectedEnquiry(record)}
                        className="inline-flex items-center gap-1.5 border border-[#092D26]/20 hover:border-[#092D26] text-[#092D26] px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Inspect</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Inspection Modal */}
      {activeInspected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspect-enq-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4 overflow-y-auto"
          onClick={() => setInspectedEnquiry(null)}
        >
          <div
            className="bg-[#F7F4ED] text-[#111312] w-full max-w-2xl border border-[#C9A96E]/40 shadow-2xl my-auto max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#092D26] text-[#F7F4ED] px-6 py-4 flex items-center justify-between border-b border-[#C9A96E]/25">
              <div>
                <p className="text-[11px] font-mono text-[#C9A96E]">
                  {activeInspected.referenceCode} · Sample Demo Record
                </p>
                <h2
                  id="inspect-enq-title"
                  className="font-serif text-2xl font-medium"
                >
                  {activeInspected.clientConceptName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setInspectedEnquiry(null)}
                aria-label="Close enquiry inspection"
                className="p-1.5 text-[#F7F4ED]/80 hover:text-[#C9A96E] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 space-y-5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-[#092D26]/12 p-4">
                <div>
                  <span className="text-[#111312]/60 block mb-0.5">
                    Enquiry Channel &amp; Date
                  </span>
                  <span className="font-medium text-[#111312] tabular-nums">
                    {activeInspected.channel} · {activeInspected.createdAt}
                  </span>
                </div>
                <div>
                  <label
                    htmlFor="modal-status-select"
                    className="text-[#111312]/60 block mb-1"
                  >
                    Workflow Status
                  </label>
                  <select
                    id="modal-status-select"
                    value={activeInspected.status}
                    onChange={(e) =>
                      onUpdateStatus(
                        activeInspected.id,
                        e.target.value as EnquiryStatus
                      )
                    }
                    className={`border px-3 py-1.5 text-xs font-medium rounded-sm ${statusStyle(
                      activeInspected.status
                    )}`}
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {activeInspected.items.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#092D26] mb-2">
                    Requested Catalogue Items (Pricing: Request Quote)
                  </h3>
                  <div className="bg-white border border-[#092D26]/12 divide-y divide-[#092D26]/10">
                    {activeInspected.items.map((item) => (
                      <div
                        key={item.productId}
                        className="p-3.5 flex items-start justify-between gap-4"
                      >
                        <div>
                          <p className="font-mono text-[11px] text-[#092D26]">
                            {item.sampleCode} · {item.category}
                          </p>
                          <p className="font-medium text-sm text-[#111312]">
                            {item.name}
                          </p>
                          {item.note && (
                            <p className="text-[#111312]/65 mt-0.5">
                              Note: {item.note}
                            </p>
                          )}
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-mono tabular-nums font-semibold text-[#092D26]">
                            {item.quantity} {item.unit}
                          </p>
                          <p className="text-[11px] text-[#111312]/60">
                            Request Quote
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeInspected.privateLabelBrief && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#092D26] mb-2">
                    Private-Label Brief Details
                  </h3>
                  <dl className="bg-white border border-[#092D26]/12 divide-y divide-[#092D26]/10 px-4">
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#111312]/65">Fragrance Direction</dt>
                      <dd className="font-medium text-right">
                        {activeInspected.privateLabelBrief.fragranceFamily}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#111312]/65">Bottle Silhouette</dt>
                      <dd className="font-medium text-right">
                        {activeInspected.privateLabelBrief.bottleStyle}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#111312]/65">Closure &amp; Atomizer</dt>
                      <dd className="font-medium text-right">
                        {activeInspected.privateLabelBrief.closureSpec}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#111312]/65">Packaging</dt>
                      <dd className="font-medium text-right">
                        {activeInspected.privateLabelBrief.packagingType}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#111312]/65">Target Volume</dt>
                      <dd className="font-medium tabular-nums text-right">
                        {activeInspected.privateLabelBrief.approximateQuantity}{' '}
                        {activeInspected.privateLabelBrief.unit}
                      </dd>
                    </div>
                    {activeInspected.privateLabelBrief.brandingFinish.length >
                      0 && (
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="text-[#111312]/65">Branding Finishes</dt>
                        <dd className="font-medium text-right">
                          {activeInspected.privateLabelBrief.brandingFinish.join(
                            ', '
                          )}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}
            </div>

            <div className="bg-white border-t border-[#092D26]/15 px-6 py-4 flex items-center justify-between gap-3">
              <span className="text-[11px] text-[#111312]/60">
                Sample record stored locally in browser state.
              </span>
              <button
                type="button"
                onClick={() => copyFormattedRecord(activeInspected)}
                className="inline-flex items-center gap-2 bg-[#092D26] text-[#F7F4ED] hover:bg-[#061E19] px-4 py-2 text-xs font-medium rounded-sm cursor-pointer"
              >
                {copiedId === activeInspected.id ? (
                  <>
                    <Check className="w-4 h-4 text-[#C9A96E]" aria-hidden="true" />
                    <span>Copied WhatsApp Summary</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#C9A96E]" aria-hidden="true" />
                    <span>Copy WhatsApp Summary</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
