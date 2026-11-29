/**
 * Turns free-form notes (WhatsApp message, dictation, .txt file) into invoice lines.
 *
 * Handles the shapes people actually type:
 *   3 x Sac de ciment 4500
 *   Sac de ciment — 3 × 4 500 FCFA
 *   Ciment : 3 @ 4 500
 *   Batterie iPhone 11 (x2) 12 000
 *   Transport 15 000
 *   - 2 pcs Vis 5 mm à 250
 *
 * Anything it could not read goes into `ignored`, never silently dropped.
 */

const CURRENCY = /(fcfa|cfa|xof|€|\$|eur|usd|francs?)/gi;
const BULLET = /^\s*(?:[-–—•*·]|\d+[.)])\s+/;
const TOTAL_LINE = /^(sous[- ]?total|total|montant|net\s*à\s*payer|net a payer|tva|remise|acompte|arrhes)\b/i;
const CLIENT_LINE = /^(?:client|nom du client|pour|factur[ée] à|facture a)\s*[:\-–]\s*(.+)$/i;
const TAX_LINE = /^tva\s*(?:à|a)?\s*(\d{1,2}(?:[.,]\d+)?)\s*%?\s*$/i;
const DATE_LINE = /^(?:date|le)\s*[:\-–]\s*(.+)$/i;

/** "4 500", "4.500", "4,50", "1 234,56", "4500 FCFA" → number */
export function parseAmount(raw) {
  if (raw == null) return null;
  let s = String(raw).trim().replace(CURRENCY, '').replace(/\u00a0/g, ' ').trim();
  s = s.replace(/\s/g, '');
  if (!s) return null;

  const hasComma = s.includes(',');
  const hasDot = s.includes('.');

  if (hasComma && hasDot) {
    const lastComma = s.lastIndexOf(',');
    const lastDot = s.lastIndexOf('.');
    if (lastComma > lastDot) s = s.replace(/\./g, '').replace(',', '.');
    else s = s.replace(/,/g, '');
  } else if (hasComma) {
    s = /,\d{3}$/.test(s) && !/,\d{1,2}$/.test(s) ? s.replace(',', '') : s.replace(',', '.');
  } else if (hasDot) {
    s = /\.\d{3}$/.test(s) && !/\.\d{1,2}$/.test(s) ? s.replace(/\./g, '') : s;
  }

  const value = Number(s);
  return Number.isFinite(value) ? value : null;
}

const MONEY = /(\d{1,3}(?:[ .\u00a0]\d{3})+(?:[.,]\d{1,2})?|\d+(?:[.,]\d{1,2})?)\s*(?:fcfa|cfa|xof|€|\$|eur|usd|francs?)?/gi;

/** All money-looking numbers of a line, in order. */
function moneyTokens(line) {
  const out = [];
  MONEY.lastIndex = 0;
  let m;
  while ((m = MONEY.exec(line)) !== null) {
    out.push({ raw: m[0].trim(), value: parseAmount(m[1]), index: m.index, end: m.index + m[0].length });
  }
  return out.filter((t) => t.value != null);
}

function tidy(text) {
  return text
    .replace(CURRENCY, '')
    .replace(/\(\s*\)/g, ' ')
    .replace(/^[\s:;,.\-–—@]+/, '')
    .replace(/[\s:;,.:\-–—@]+$/, '')
    .replace(/\s+(?:à|a|at|pour|le|la|les|de|du)\s*$/i, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function parseNotes(input) {
  const text = String(input || '').replace(/\r\n?/g, '\n');
  const lines = text
    .split('\n')
    .map((l) => l.replace(BULLET, '').trim())
    .filter(Boolean);

  const items = [];
  const ignored = [];
  const meta = { client: '', taxRate: null, date: '' };

  for (const original of lines) {
    const line = original.replace(/×/g, 'x');

    const client = line.match(CLIENT_LINE);
    if (client) {
      meta.client = tidy(client[1]);
      continue;
    }

    const tax = line.match(TAX_LINE);
    if (tax) {
      const rate = parseAmount(tax[1]);
      if (rate != null && rate >= 0 && rate <= 100) meta.taxRate = rate;
      continue;
    }

    if (TOTAL_LINE.test(line)) {
      ignored.push({ line: original, reason: 'total' });
      continue;
    }

    const date = line.match(DATE_LINE);
    if (date && moneyTokens(line).length === 0) {
      meta.date = tidy(date[1]);
      continue;
    }

    // ── quantity: explicit markers only, so prices are never mistaken for qty
    let body = line;
    let quantity = 1;

    const qtyPatterns = [
      /\(\s*x\s*(\d+(?:[.,]\d+)?)\s*\)/i, // (x2)
      /(?:\b|x\s*)(\d+(?:[.,]\d+)?)\s*x\b/i, // 3 x / x 3
      /\bx\s*(\d+(?:[.,]\d+)?)\b/i, // x2
      /\b(\d+)\s*(?:pcs?|pi[eè]ces?|unit[ée]s?|u)\b/i, // 2 pcs
      /(?:^|\s)(\d+)\s*(?:@|à|a)\s/i, // 3 @ 4 500
    ];

    for (const pattern of qtyPatterns) {
      const m = body.match(pattern);
      if (!m) continue;
      const qty = parseAmount(m[1]);
      if (qty != null && qty > 0 && qty < 100000) {
        quantity = qty;
        body = body.replace(m[0], ' ');
        break;
      }
    }

    // ── price: the last money-looking number of the line
    const tokens = moneyTokens(body);
    if (!tokens.length) {
      ignored.push({ line: original, reason: 'no-price' });
      continue;
    }

    const last = tokens[tokens.length - 1];
    const unitPrice = last.value;
    const description = tidy(body.slice(0, last.index)) || tidy(original) || 'Article';

    items.push({ description, quantity, unitPrice });
  }

  return { items, ignored, meta };
}
