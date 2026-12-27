import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, Calendar, FileText, Plus, PlusCircle,
  TrendingUp, Users, Wallet, Sparkles,
} from 'lucide-react';
import { from } from '../lib/db.js';
import { useLang } from '../i18n/LanguageContext';
import '../dashboard.css';

const MONTHS_FR = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
const DONUT_COLORS = ['#c8f165', '#0e120f', '#8fae2e', '#d6d8cf'];

function fmtFCFA(n) {
  const v = Number(n) || 0;
  return v.toLocaleString('fr-SN') + ' FCFA';
}

function shortFCFA(n) {
  const v = Number(n) || 0;
  if (v >= 1_000_000) return (v / 1_000_000).toFixed(1).replace('.0', '') + 'M';
  if (v >= 1_000) return Math.round(v / 1_000) + 'k';
  return String(v);
}

export default function Dashboard({ profile }) {
  const { t } = useLang();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await from('invoices')
          .select('id, invoice_number, client_name, total, issue_date, created_at')
          .order('created_at', { ascending: false })
          .limit(60);
        setInvoices(data || []);
      } catch {
        setInvoices([]);
      }
      setLoading(false);
    })();
  }, []);

  const stats = useMemo(() => {
    const totalBilled = invoices.reduce((s, i) => s + (Number(i.total) || 0), 0);
    const now = new Date();
    const monthKey = (d) => `${d.getFullYear()}-${d.getMonth()}`;

    // 6 derniers mois (barres)
    const months = [];
    for (let k = 5; k >= 0; k--) {
      const d = new Date(now.getFullYear(), now.getMonth() - k, 1);
      months.push({ key: monthKey(d), label: MONTHS_FR[d.getMonth()], value: 0 });
    }
    const byKey = Object.fromEntries(months.map((m) => [m.key, m]));

    // clients
    const clients = new Map();
    invoices.forEach((inv) => {
      const date = new Date(inv.issue_date || inv.created_at || now);
      const k = monthKey(date);
      if (byKey[k]) byKey[k].value += Number(inv.total) || 0;
      const name = (inv.client_name || '—').trim();
      clients.set(name, (clients.get(name) || 0) + (Number(inv.total) || 0));
    });

    const top = [...clients.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, value]) => ({ name, value }));

    const thisMonth = byKey[monthKey(now)]?.value ?? 0;
    const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonth = byKey[monthKey(lastMonthDate)]?.value ?? 0;
    const delta = lastMonth > 0 ? Math.round(((thisMonth - lastMonth) / lastMonth) * 100) : 0;

    return {
      totalBilled,
      months,
      maxMonth: Math.max(...months.map((m) => m.value), 1),
      top,
      topMax: top[0]?.value || 1,
      thisMonth,
      delta,
      count: invoices.length,
    };
  }, [invoices]);

  const quotaPercent = profile
    ? Math.min((profile.invoices_generated / (profile.invoices_limit || 1)) * 100, 100)
    : 0;

  const donut = useMemo(() => {
    const total = stats.top.reduce((acc, c) => acc + c.value, 0) || 1;
    const C = 2 * Math.PI * 52;
    const segs = stats.top.map((c, i) => {
      const share = c.value / total;
      return {
        ...c,
        share,
        dash: share * C,
        gap: C - share * C,
        color: DONUT_COLORS[i % DONUT_COLORS.length],
      };
    });
    return segs.map((seg, i) => ({
      ...seg,
      offset: segs.slice(0, i).reduce((acc, prev) => acc + prev.dash, 0),
    }));
  }, [stats.top]);

  const firstName = profile?.full_name?.split(' ')[0] || profile?.name?.split(' ')[0] || '';

  return (
    <main className="mi-workspace db-wrap">
      <div className="db-head">
        <div>
          <h1 className="db-title">{t('dashboard.hello')}</h1>
          <p className="db-sub">{t('dashboard.subtitle')}</p>
        </div>
        <div className="db-head-actions">
          <span className="db-datechip">
            <Calendar size={14} />
            {new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
          </span>
          <Link to="/new" className="db-newbtn">
            <Plus size={16} strokeWidth={2.6} />
            {t('dashboard.newInvoice')}
          </Link>
        </div>
      </div>

      <div className="db-grid">
        {/* ── colonne principale ───────────────────────────── */}
        <div className="db-left">
          <div className="db-kpis">
            <div className="db-greet">
              <span className="db-greet-tag">
                <Sparkles size={13} />
                {firstName ? `Bonjour ${firstName}` : t('sidebar.invoices')}
              </span>
              <p className="db-greet-text">
                {t('dashboard.invoicesThisMonth')}{' '}
                <strong>
                  {stats.thisMonth > 0 ? fmtFCFA(stats.thisMonth) : fmtFCFA(0)}
                </strong>{' '}
                {stats.delta !== 0 && (
                  <em className={stats.delta > 0 ? 'is-up' : 'is-down'}>
                    {stats.delta > 0 ? '+' : ''}{stats.delta}%
                  </em>
                )}
              </p>
              <Link to="/history" className="db-greet-link">
                {t('dashboard.viewAll')} <ArrowUpRight size={14} />
              </Link>
            </div>

            <div className="db-kpi">
              <div className="db-kpi-top">
                <span className="db-kpi-label">{t('dashboard.totalBilled')}</span>
                <span className="db-kpi-icon"><Wallet size={15} /></span>
              </div>
              <div className="db-kpi-value">{fmtFCFA(stats.totalBilled)}</div>
              <div className="db-kpi-foot">
                <span className={stats.delta >= 0 ? 'is-up' : 'is-down'}>
                  <TrendingUp size={13} />
                  {stats.delta >= 0 ? '+' : ''}{stats.delta}%
                </span>
                <span className="db-kpi-note">{t('dashboard.lastFive')}</span>
              </div>
            </div>

            <div className="db-kpi">
              <div className="db-kpi-top">
                <span className="db-kpi-label">{t('dashboard.invoicesThisMonth')}</span>
                <span className="db-kpi-icon"><FileText size={15} /></span>
              </div>
              <div className="db-kpi-value db-kpi-value--split">
                {profile?.invoices_generated ?? 0}
                <span>/{profile?.invoices_limit ?? 10}</span>
              </div>
              <div className="db-quota">
                <div className="db-quota-fill" style={{ width: `${quotaPercent}%` }} />
              </div>
            </div>
          </div>

          <div className="db-cols">
            <section className="db-panel">
              <div className="db-panel-head">
                <h2>{t('dashboard.recentInvoices')}</h2>
                <Link to="/history" className="db-panel-link">
                  {t('dashboard.viewAll')} <ArrowRight size={14} />
                </Link>
              </div>

              {loading ? (
                <div className="db-empty">{t('dashboard.loading')}</div>
              ) : invoices.length === 0 ? (
                <div className="db-empty">
                  <FileText size={26} />
                  <p>{t('dashboard.noInvoices')}</p>
                  <Link to="/new" className="db-newbtn" style={{ marginTop: 12 }}>
                    <Plus size={15} /> {t('dashboard.createFirst')}
                  </Link>
                </div>
              ) : (
                <div className="db-rows">
                  {invoices.slice(0, 5).map((inv) => (
                    <div className="db-row" key={inv.id}>
                      <span className="db-row-icon">
                        <FileText size={16} />
                      </span>
                      <span className="db-row-main">
                        <strong>{inv.client_name || '—'}</strong>
                        <em>{inv.invoice_number}</em>
                      </span>
                      <span className="db-row-date">{inv.issue_date || '—'}</span>
                      <span className="db-row-total">{fmtFCFA(inv.total)}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <div className="db-side-stack">
              <section className="db-panel db-chart">
                <div className="db-panel-head">
                  <h2>Revenus</h2>
                  <span className="db-legend">
                    <i className="db-dot db-dot--lime" /> 6 mois
                  </span>
                </div>
                <div className="db-bars">
                  {stats.months.map((m) => (
                    <div className="db-bar-col" key={m.key} title={`${m.label} · ${fmtFCFA(m.value)}`}>
                      <div className="db-bar-track">
                        <div
                          className="db-bar-fill"
                          style={{ height: `${Math.max(Math.round((m.value / stats.maxMonth) * 110), 6)}px` }}
                        />
                      </div>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="db-panel db-share">
                <div className="db-panel-head">
                  <h2>Meilleurs clients</h2>
                  <Users size={16} className="db-panel-ico" />
                </div>
                {stats.top.length === 0 ? (
                  <div className="db-empty db-empty--sm">Aucune facture pour l’instant.</div>
                ) : (
                  <div className="db-share-list">
                    {stats.top.map((c, i) => (
                      <div className="db-share-item" key={c.name}>
                        <div className="db-share-top">
                          <span>{c.name}</span>
                          <strong>{fmtFCFA(c.value)}</strong>
                        </div>
                        <div className="db-share-track">
                          <div
                            className="db-share-fill"
                            style={{
                              width: `${Math.max((c.value / stats.topMax) * 100, 6)}%`,
                              background: DONUT_COLORS[i % DONUT_COLORS.length],
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        </div>

        {/* ── colonne latérale ────────────────────────────── */}
        <aside className="db-right">
          <section className="db-panel db-donut-card">
            <div className="db-panel-head">
              <h2>Répartition</h2>
            </div>
            <div className="db-donut">
              <svg viewBox="0 0 130 130" className="db-donut-svg">
                <circle cx="65" cy="65" r="52" fill="none" stroke="#eef0e9" strokeWidth="17" />
                {donut.map((s) => (
                  <circle
                    key={s.name}
                    cx="65" cy="65" r="52" fill="none"
                    stroke={s.color}
                    strokeWidth="17"
                    strokeDasharray={`${s.dash} ${s.gap}`}
                    strokeDashoffset={-s.offset}
                    transform="rotate(-90 65 65)"
                    strokeLinecap="butt"
                  />
                ))}
              </svg>
              <div className="db-donut-center">
                <span>Total</span>
                <strong>{shortFCFA(stats.totalBilled)}</strong>
              </div>
            </div>
            <ul className="db-donut-legend">
              {donut.map((s) => (
                <li key={s.name}>
                  <i style={{ background: s.color }} />
                  <span>{s.name}</span>
                  <strong>{Math.round(s.share * 100)}%</strong>
                </li>
              ))}
              {donut.length === 0 && <li className="db-empty db-empty--sm">—</li>}
            </ul>
            <Link to="/history" className="db-outline-btn">
              Voir le détail <ArrowRight size={14} />
            </Link>
          </section>

          <section className="db-promo">
            <span className="db-promo-tag">
              <PlusCircle size={14} /> {t('dashboard.newInvoice')}
            </span>
            <h3>{t('dashboard.newInvoiceDesc')}</h3>
            <Link to="/new" className="db-promo-btn">
              {t('dashboard.createFirst')} <ArrowRight size={15} />
            </Link>
          </section>
        </aside>
      </div>
    </main>
  );
}
