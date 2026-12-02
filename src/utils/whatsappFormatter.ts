import {PrivateLabelBrief, QuoteBasketItem} from '../types/catalogue';

export function formatWhatsAppQuotationText(params: {
  items: QuoteBasketItem[];
  requesterLabel?: string;
  referenceCode?: string;
  privateLabelBrief?: PrivateLabelBrief;
  generalNote?: string;
}): string {
  const {
    items,
    requesterLabel = 'Concept Buyer Desk (Demo)',
    referenceCode = 'HD-DEMO-DRAFT',
    privateLabelBrief,
    generalNote,
  } = params;

  const lines: string[] = [
    '*HD TRADING — WHOLESALE QUOTATION REQUEST*',
    '[UNOFFICIAL CONCEPT DEMO — ILLUSTRATIVE PREVIEW ONLY]',
    `Reference: ${referenceCode}`,
    `Requested By: ${requesterLabel}`,
    `Pricing Terms: Request Quote (No automated rates)`,
    '',
  ];

  if (items.length > 0) {
    lines.push('*SELECTED CATALOGUE ITEMS:*');
    items.forEach((item, index) => {
      lines.push(
        `${index + 1}. [${item.sampleCode}] ${item.name} (${item.category})`
      );
      lines.push(`   Quantity: ${item.quantity} ${item.unit}`);
      if (item.note.trim()) {
        lines.push(`   Note: ${item.note.trim()}`);
      }
    });
    lines.push('');
  }

  if (privateLabelBrief) {
    lines.push('*PRIVATE-LABEL BRIEF SPECIFICATIONS:*');
    lines.push(`- Brand / Concept: ${privateLabelBrief.conceptName || 'Untitled Concept'}`);
    lines.push(`- Fragrance Direction: ${privateLabelBrief.fragranceFamily}`);
    lines.push(`- Bottle Silhouette: ${privateLabelBrief.bottleStyle}`);
    lines.push(`- Closure & Atomizer: ${privateLabelBrief.closureSpec}`);
    lines.push(`- Packaging Architecture: ${privateLabelBrief.packagingType}`);
    lines.push(
      `- Target Volume: ${privateLabelBrief.approximateQuantity || 'TBD'} ${privateLabelBrief.unit}`
    );
    if (privateLabelBrief.brandingFinish.length > 0) {
      lines.push(
        `- Branding & Finish: ${privateLabelBrief.brandingFinish.join(', ')}`
      );
    }
    if (privateLabelBrief.notes.trim()) {
      lines.push(`- Project Notes: ${privateLabelBrief.notes.trim()}`);
    }
    lines.push('');
  }

  if (generalNote && generalNote.trim()) {
    lines.push(`*ADDITIONAL REQUIREMENTS:*`);
    lines.push(generalNote.trim());
    lines.push('');
  }

  lines.push(
    'Note: Generated locally in the HD Trading concept demo. No real WhatsApp message or order is transmitted.'
  );

  return lines.join('\n');
}
