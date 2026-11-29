import { useMemo, useRef, useState } from 'react';
import { FileUp, Sparkles, X, Check, Trash2, AlertCircle, ClipboardPaste } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { parseNotes } from '../utils/notesToInvoice';
import { formatMoney } from '../utils/currencies';

const ACCEPTED = ['.txt', '.md', '.csv', '.text'];
const SAMPLE = `3 x Sac de ciment 4 500
Transport 15 000
2 pcs Vis 5 mm à 250`;

export default function NotesDropzone({ onImport, currency = 'XOF' }) {
  const { t } = useLang();
  const inputRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState('');
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [rows, setRows] = useState([]);

  const plural = (oneKey, manyKey, count) =>
    t(count === 1 ? oneKey : manyKey).replace('{n}', String(count));

  const total = useMemo(
    () => rows.filter((r) => r.include).reduce((sum, r) => sum + (r.quantity || 0) * (r.unitPrice || 0), 0),
    [rows],
  );

  const run = (input) => {
    const parsed = parseNotes(input);
    setResult(parsed);
    setRows(
      parsed.items.map((item, index) => ({
        id: `${index}-${item.description}`,
        ...item,
        include: true,
      })),
    );
    if (!parsed.items.length) setError(t('form.notesImport.empty'));
    else setError('');
  };

  const readFile = async (file) => {
    setError('');
    if (!file) return;
    const ok = ACCEPTED.some((ext) => file.name.toLowerCase().endsWith(ext)) || file.type.startsWith('text/');
    if (!ok) {
      setError(t('form.notesImport.unsupported'));
      return;
    }
    if (file.size > 512 * 1024) {
      setError(t('form.notesImport.tooBig'));
      return;
    }
    const content = await file.text();
    setText(content);
    setFileName(file.name);
    setOpen(true);
    run(content);
  };

  const onDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer?.files?.[0];
    if (file) readFile(file);
  };

  const patch = (id, field, value) =>
    setRows((list) =>
      list.map((row) => (row.id === id ? { ...row, [field]: field === 'include' ? value : Number(value) || 0 } : row)),
    );

  const confirm = () => {
    const chosen = rows.filter((r) => r.include && r.description.trim());
    if (!chosen.length) return;
    onImport({
      items: chosen.map(({ description, quantity, unitPrice }) => ({ description, quantity, unitPrice })),
      meta: result?.meta || {},
    });
    reset();
  };

  const reset = () => {
    setText('');
    setFileName('');
    setResult(null);
    setRows([]);
    setError('');
    setOpen(false);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="notes-import">
      <div
        className={`notes-drop ${dragging ? 'is-dragging' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => {
          setOpen(true);
          inputRef.current?.click();
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(true);
            inputRef.current?.click();
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".txt,.md,.csv,text/plain"
          className="notes-file"
          onChange={(e) => readFile(e.target.files?.[0])}
        />
        <span className="notes-drop-icon">
          <FileUp size={18} strokeWidth={2.4} />
        </span>
        <div className="notes-drop-text">
          <strong>{t('form.notesImport.dropTitle')}</strong>
          <span>{t('form.notesImport.dropHint')}</span>
        </div>
        <span className="notes-drop-cta">
          <ClipboardPaste size={14} strokeWidth={2.4} />
          {t('form.notesImport.paste')}
        </span>
      </div>

      {fileName && (
        <p className="notes-file-name">
          {fileName}
          <button type="button" onClick={reset} aria-label={t('form.notesImport.clear')}>
            <X size={13} />
          </button>
        </p>
      )}

      {open && !result && (
        <div className="notes-paste">
          <textarea
            rows={4}
            autoFocus
            value={text}
            placeholder={SAMPLE}
            onChange={(e) => setText(e.target.value)}
            onPaste={(e) => {
              const pasted = e.clipboardData?.getData('text');
              if (pasted && pasted.length > 40) setTimeout(() => run(pasted), 0);
            }}
          />
          <div className="notes-paste-actions">
            <button type="button" className="btn btn-ghost-2" onClick={reset}>
              {t('form.notesImport.cancel')}
            </button>
            <button type="button" className="btn btn-primary-2" disabled={!text.trim()} onClick={() => run(text)}>
              <Sparkles size={15} strokeWidth={2.4} />
              {t('form.notesImport.analyse')}
            </button>
          </div>
        </div>
      )}

      {error && (
        <p className="notes-error" role="alert">
          <AlertCircle size={14} strokeWidth={2.4} /> {error}
        </p>
      )}

      {result && rows.length > 0 && (
        <div className="notes-preview">
          <div className="notes-preview-head">
            <div>
              <strong>{plural('form.notesImport.detectedOne', 'form.notesImport.detectedMany', rows.length)}</strong>
              {result.meta.client && <span className="notes-chip">{t('form.notesImport.client')} · {result.meta.client}</span>}
              {result.meta.taxRate != null && <span className="notes-chip">TVA {result.meta.taxRate}%</span>}
            </div>
            <button type="button" className="notes-preview-close" onClick={reset} aria-label={t('form.notesImport.clear')}>
              <Trash2 size={14} />
            </button>
          </div>

          <div className="notes-head" aria-hidden="true">
            <span />
            <span>{t('form.notesImport.colItem')}</span>
            <span>{t('form.notesImport.colQty')}</span>
            <span>{t('form.notesImport.colPrice')}</span>
            <span>{t('form.notesImport.colTotal')}</span>
          </div>
          <div className="notes-rows">
            {rows.map((row) => (
              <div key={row.id} className={`notes-row ${row.include ? '' : 'is-off'}`}>
                <button
                  type="button"
                  className="notes-check"
                  aria-pressed={row.include}
                  aria-label={t('form.notesImport.toggle')}
                  onClick={() => patch(row.id, 'include', !row.include)}
                >
                  {row.include && <Check size={12} strokeWidth={3.2} />}
                </button>
                <input
                  className="notes-row-desc"
                  value={row.description}
                  onChange={(e) => setRows((list) => list.map((r) => (r.id === row.id ? { ...r, description: e.target.value } : r)))}
                  aria-label={t('form.description')}
                />
                <input
                  className="notes-row-num"
                  inputMode="decimal"
                  value={row.quantity}
                  onChange={(e) => patch(row.id, 'quantity', e.target.value)}
                  aria-label={t('form.quantity')}
                />
                <input
                  className="notes-row-num"
                  inputMode="decimal"
                  value={row.unitPrice}
                  onChange={(e) => patch(row.id, 'unitPrice', e.target.value)}
                  aria-label={t('form.unitPrice')}
                />
                <span className="notes-row-total">{formatMoney((row.quantity || 0) * (row.unitPrice || 0), currency)}</span>
              </div>
            ))}
          </div>

          {result.ignored.length > 0 && (
            <p className="notes-ignored">
              <AlertCircle size={13} strokeWidth={2.4} />
              {plural('form.notesImport.ignoredOne', 'form.notesImport.ignoredMany', result.ignored.length)}
            </p>
          )}

          <div className="notes-preview-foot">
            <span>
              {t('form.notesImport.subtotal')} <strong>{formatMoney(total, currency)}</strong>
            </span>
            <div className="notes-preview-actions">
              <button type="button" className="btn btn-ghost-2" onClick={reset}>
                {t('form.notesImport.cancel')}
              </button>
              <button type="button" className="btn btn-primary-2" onClick={confirm} disabled={!total}>
                <Check size={15} strokeWidth={2.6} />
                {t('form.notesImport.import')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
