import { useState } from 'react';
import {
  ArrowRight, ArrowUpRight, CheckCircle2, Download, Globe, Lock,
  Palette, PenLine, Percent, Play, Printer, Shield, Smartphone, Sparkles,
  Users, Wand2, Eye, Mail, Check,
} from 'lucide-react';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';
import { useLang } from '../i18n/LanguageContext';
import './../landing.css';

/* ============================================================
   Données du mini-carrousel de forfaits (panneau encre)
   ============================================================ */
const PLANS = [
  { key: 'starter', name: 'Starter', usd: '$4.29', fcfa: '2 500 FCFA' },
  { key: 'pro', name: 'Pro', usd: '$11.15', fcfa: '6 500 FCFA' },
  { key: 'business', name: 'Business', usd: '$17.15', fcfa: '10 000 FCFA' },
];

/* Étiquette de section : petit point accent + texte */
function Eyebrow({ children, dark = false }) {
  return (
    <span className={`lp-eyebrow${dark ? ' lp-eyebrow--dark' : ''}`}>
      <i aria-hidden />
      {children}
    </span>
  );
}

/* Petite facture illustrée qui flotte sur la photo du hero */
function HeroInvoice({ t }) {
  return (
    <div className="lp-invoice" role="img" aria-label={t('lp.invoice')}>
      <div className="lp-invoice-top">
        <span className="lp-invoice-brand">Acme Studio</span>
        <span className="lp-invoice-num">N° INV-042</span>
      </div>
      <div className="lp-invoice-line">
        <span>{t('lp.item1')}</span>
        <span>50 000</span>
      </div>
      <div className="lp-invoice-line">
        <span>{t('lp.item2')}</span>
        <span>25 000</span>
      </div>
      <div className="lp-invoice-line lp-invoice-line--muted">
        <span>{t('lp.vat')} (18%)</span>
        <span>13 500</span>
      </div>
      <div className="lp-invoice-total">
        <span>{t('preview.grandTotal')}</span>
        <strong>88 500 FCFA</strong>
      </div>
      <div className="lp-invoice-tags">
        <span className="lp-tag">PDF</span>
        <span className="lp-tag">XOF</span>
        <span className="lp-tag lp-tag--ok">{t('lp.paid')}</span>
      </div>
    </div>
  );
}

/* ============================================================
   HERO — carte blanche, titre encre, mot accent en vert lime
   ============================================================ */
function Hero({ onGetStarted }) {
  const { t } = useLang();
  const [idx, setIdx] = useState(1);
  const plan = PLANS[idx];
  const move = (d) => setIdx((v) => (v + d + PLANS.length) % PLANS.length);

  const links = [
    { label: t('nav.features'), href: '#fonctionnalites' },
    { label: t('nav.useCases'), href: '#cas-usage' },
    { label: t('nav.pricing'), href: '#tarifs' },
  ];

  return (
    <section className="lp-hero-card" id="top">
      <header className="lp-nav">
        <a className="lp-brand" href="#top" aria-label="MakeInvoice">
          <span className="lp-brand-mark" aria-hidden>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 19V7.5C5 6.67 5.67 6 6.5 6H7.4C7.77 6 8.12 6.19 8.32 6.5L12 12.4L15.68 6.5C15.88 6.19 16.23 6 16.6 6H17.5C18.33 6 19 6.67 19 7.5V19"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="lp-brand-name">
            MakeInvoice<span>.</span>
          </span>
        </a>

        <nav className="lp-nav-links" aria-label="Navigation principale">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className={i === 0 ? 'is-active' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="lp-nav-tools">
          <LanguageSwitcher />
          <button type="button" className="lp-pill lp-pill--ink" onClick={onGetStarted}>
            {t('nav.login')}
            <ArrowRight size={14} strokeWidth={2.6} />
          </button>
        </div>
      </header>

      <div className="lp-hero">
        {/* ── copie ─────────────────────────────────────────── */}
        <div className="lp-hero-copy">
          <Eyebrow>{t('lp.kicker')}</Eyebrow>

          <h1 className="lp-hero-title">
            {t('hero.titleLine1')}
            <br />
            <span className="lp-hero-mark">
              {t('hero.titleLine2')}
              <svg className="lp-squiggle" viewBox="0 0 320 18" preserveAspectRatio="none" aria-hidden>
                <path
                  d="M3 12c48-9 96-11 150-8 40 2 78 5 164 2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="lp-lead">{t('hero.subtitle')}</p>

          <div className="lp-actions">
            <button type="button" className="lp-pill lp-pill--lime lp-pill--lg" onClick={onGetStarted}>
              {t('hero.cta')}
              <i aria-hidden>
                <ArrowRight size={15} strokeWidth={2.6} />
              </i>
            </button>
            <a className="lp-ghost" href="#notes">
              <span className="lp-ghost-icon" aria-hidden>
                <Play size={13} strokeWidth={2.6} />
              </span>
              {t('lp.ctaSecondary')}
            </a>
          </div>

          <ul className="lp-points">
            <li>
              <Percent size={13} strokeWidth={2.6} /> {t('lp.chip2')}
            </li>
            <li>
              <Download size={13} strokeWidth={2.6} /> {t('lp.chip1')}
            </li>
            <li>
              <Globe size={13} strokeWidth={2.6} /> {t('lp.chip3')}
            </li>
          </ul>
        </div>

        {/* ── visuel ────────────────────────────────────────── */}
        <div className="lp-hero-media">
          <img src="/images/workspace.jpg" alt={t('lp.photoAlt')} />

          <span className="lp-float lp-float--chip">
            <span className="lp-float-dot" aria-hidden>
              <Check size={13} strokeWidth={3} />
            </span>
            <span>
              <strong>{t('lp.chipPdf')}</strong>
              <em>{t('lp.chipPdfSub')}</em>
            </span>
            <ArrowUpRight size={14} strokeWidth={2.4} />
          </span>

          <div className="lp-float lp-float--invoice">
            <HeroInvoice t={t} />
          </div>

          <span className="lp-float lp-float--plan">
            <div>
              <em>
                Forfait {plan.name} · {t('pricing.perMonth')}
              </em>
              <strong>{plan.usd}</strong>
              <span>{plan.fcfa}</span>
            </div>
            <div className="lp-plan-arrows">
              <button type="button" onClick={() => move(-1)} aria-label="Forfait précédent">
                <ArrowRight size={13} strokeWidth={2.6} style={{ transform: 'rotate(180deg)' }} />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Forfait suivant">
                <ArrowRight size={13} strokeWidth={2.6} />
              </button>
            </div>
          </span>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   NOTES → FACTURE
   ============================================================ */
function NotesDemo({ onGetStarted }) {
  const { t } = useLang();
  return (
    <section className="lp-sec lp-notes" id="notes">
      <div className="lp-notes-copy">
        <Eyebrow>{t('lp.notesEyebrow')}</Eyebrow>
        <h2 className="lp-h2">
          {t('lp.notesTitle1')}
          <br />
          <span className="lp-h2-quiet">{t('lp.notesTitle2')}</span>
        </h2>
        <p className="lp-lead">{t('lp.notesLead')}</p>

        <ol className="lp-steps">
          {[t('lp.notesStep1'), t('lp.notesStep2'), t('lp.notesStep3')].map((step, i) => (
            <li key={i}>
              <span className="lp-step-num">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <button type="button" className="lp-pill lp-pill--ink lp-pill--lg" onClick={onGetStarted}>
          {t('lp.notesCta')}
          <i aria-hidden>
            <ArrowRight size={15} strokeWidth={2.6} />
          </i>
        </button>
      </div>

      <div className="lp-convert">
        <div className="lp-note">
          <span className="lp-note-label">note.txt</span>
          {t('lp.noteLine1')}
          <br />
          {t('lp.noteLine2')}
          <br />
          {t('lp.noteLine3')}
          <br />
          <del>{t('lp.noteLine4')}</del>
        </div>

        <span className="lp-convert-arrow" aria-hidden>
          <Wand2 size={16} strokeWidth={2.4} />
        </span>

        <div className="lp-converted">
          <div>
            <span>{t('lp.mini1')}</span>
            <span>3 × 4 500 = 13 500</span>
          </div>
          <div>
            <span>{t('lp.mini2')}</span>
            <span>15 000</span>
          </div>
          <div>
            <span>{t('lp.mini3')}</span>
            <span>2 × 250 = 500</span>
          </div>
          <div>
            <span>{t('lp.vat')} (18%)</span>
            <span>5 220</span>
          </div>
          <div className="lp-converted-total">
            <span>{t('preview.grandTotal')}</span>
            <strong>34 220 FCFA</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FONCTIONNALITÉS — grille de cartes illustrées
   ============================================================ */
function Features() {
  const { t } = useLang();
  const items = [
    {
      cat: t('lp.cat1'),
      title: t('features.liveTitle'),
      desc: t('features.liveDesc'),
      icon: <Eye size={15} strokeWidth={2.6} />,
      media: 'photo-workspace',
      stat: '0,2 s',
      statLabel: t('lp.statLabelLive'),
    },
    {
      cat: t('lp.cat2'),
      title: t('features.pdfTitle'),
      desc: t('features.pdfDesc'),
      icon: <Download size={15} strokeWidth={2.6} />,
      media: 'photo-boutique',
      stat: 'PDF',
      statLabel: t('lp.statLabelPdf'),
    },
    {
      cat: t('lp.cat3'),
      title: t('features.vatTitle'),
      desc: t('features.vatDesc'),
      icon: <Percent size={15} strokeWidth={2.6} />,
      media: 'lime',
      stat: '18 %',
      statLabel: t('lp.statLabelVat'),
    },
  ];

  return (
    <section className="lp-sec lp-features" id="fonctionnalites">
      <div className="lp-sec-head">
        <div>
          <Eyebrow>{t('lp.cat1')}</Eyebrow>
          <h2 className="lp-h2">
            {t('lp.featTitle1')}
            <br />
            <span className="lp-h2-quiet">{t('lp.featTitle2')}</span>
          </h2>
          <p className="lp-lead">{t('lp.featLead')}</p>
        </div>
        <a className="lp-inline-link" href="#tarifs">
          {t('nav.pricing')} <ArrowRight size={14} strokeWidth={2.6} />
        </a>
      </div>

      <div className="lp-cards">
        {items.map((f, i) => (
          <article className={`lp-card${f.media === 'lime' ? ' lp-card--lime' : ''}`} key={i}>
            <div className="lp-card-media">
              {f.media === 'photo-workspace' && <img src="/images/workspace.jpg" alt="" loading="lazy" />}
              {f.media === 'photo-boutique' && <img src="/images/boutique.jpg" alt="" loading="lazy" />}
              {f.media === 'lime' && (
                <span className="lp-card-mock" aria-hidden>
                  <b>50 000</b>
                  <i>+ 18 %</i>
                  <u>59 000 FCFA</u>
                </span>
              )}
              <span className="lp-card-cat">
                {f.icon}
                {f.cat}
              </span>
              <span className="lp-card-go" aria-hidden>
                <ArrowUpRight size={15} strokeWidth={2.6} />
              </span>
            </div>

            <div className="lp-card-body">
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              <div className="lp-card-foot">
                <span>
                  <strong>{f.stat}</strong>
                  {f.statLabel}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   CAS D'USAGE
   ============================================================ */
function SectionUseCases() {
  const { t } = useLang();
  const rows = [
    { icon: <PenLine size={16} strokeWidth={2.4} />, title: t('useCases.freelancers'), desc: t('useCases.freelancersDesc') },
    { icon: <Smartphone size={16} strokeWidth={2.4} />, title: t('useCases.smallBusiness'), desc: t('useCases.smallBusinessDesc') },
    { icon: <Palette size={16} strokeWidth={2.4} />, title: t('lp.use3Title'), desc: t('lp.use3Desc') },
  ];

  return (
    <section className="lp-sec lp-uses" id="cas-usage">
      <div className="lp-uses-media">
        <img src="/images/boutique.jpg" alt={t('lp.usePhotoAlt')} loading="lazy" />
        <span className="lp-badge">
          <span className="lp-badge-dot" aria-hidden>
            <CheckCircle2 size={13} strokeWidth={3} />
          </span>
          {t('lp.useChip')}
        </span>
      </div>

      <div className="lp-uses-copy">
        <Eyebrow>{t('lp.useEyebrow')}</Eyebrow>
        <h2 className="lp-h2">{t('lp.useTitle')}</h2>

        <div className="lp-uses-list">
          {rows.map((r, i) => (
            <div className="lp-use" key={i}>
              <span className="lp-use-icon">{r.icon}</span>
              <div>
                <h4>{r.title}</h4>
                <p>{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   TARIFS
   ============================================================ */
function Pricing({ onGetStarted }) {
  const { t } = useLang();
  const plans = [
    {
      key: 'starter', name: t('pricing.starter'), priceUSD: 4.29, priceFCFA: 2500,
      features: [t('pricing.feat10'), t('pricing.featPdf'), t('pricing.featVat'), t('pricing.featEmail')],
    },
    {
      key: 'pro', name: t('pricing.pro'), priceUSD: 11.15, priceFCFA: 6500,
      features: [t('pricing.feat30'), t('pricing.featAllTemplates'), t('pricing.featPdfCsv'), t('pricing.featPriority')],
      popular: true,
    },
    {
      key: 'business', name: t('pricing.business'), priceUSD: 17.15, priceFCFA: 10000,
      features: [t('pricing.feat100'), t('pricing.featApi'), t('pricing.featDedicated'), t('pricing.featMulti')],
    },
  ];

  return (
    <section className="lp-sec lp-pricing" id="tarifs">
      <div className="lp-pricing-head">
        <Eyebrow>{t('nav.pricing')}</Eyebrow>
        <h2 className="lp-h2">{t('pricing.title')}</h2>
        <p className="lp-lead">{t('pricing.subtitle')}</p>
      </div>

      <div className="lp-plans">
        {plans.map((p) => (
          <div key={p.key} className={`lp-plan${p.popular ? ' lp-plan--ink' : ''}`}>
            <div className="lp-plan-top">
              <span className="lp-plan-name">{p.name}</span>
              {p.popular && (
                <span className="lp-plan-badge">
                  <Sparkles size={11} strokeWidth={2.6} /> {t('pricing.recommended')}
                </span>
              )}
            </div>

            <div className="lp-plan-price">
              <strong>${p.priceUSD}</strong>
              <span>
                {p.priceFCFA.toLocaleString('fr-SN')} {t('pricing.perMonth')}
              </span>
            </div>

            <ul className="lp-plan-features">
              {p.features.map((f, i) => (
                <li key={i}>
                  <Check size={13} strokeWidth={3} /> {f}
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={`lp-pill lp-pill--full ${p.popular ? 'lp-pill--lime' : 'lp-pill--outline'}`}
              onClick={onGetStarted}
            >
              {t('pricing.choose')} {p.name}
              <ArrowRight size={14} strokeWidth={2.6} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   CTA FINAL — carte photo, bouton pilule encre
   ============================================================ */
function FinalCTA({ onGetStarted }) {
  const { t } = useLang();
  return (
    <section className="lp-sec lp-final">
      <div className="lp-final-copy">
        <Eyebrow>{t('lp.finalEyebrow')}</Eyebrow>
        <h2 className="lp-h2">
          {t('finalCta.title1')}
          <br />
          <span className="lp-h2-quiet">{t('finalCta.title2')}</span>
        </h2>
        <p className="lp-lead">{t('finalCta.subtitle')}</p>

        <div className="lp-actions">
          <button type="button" className="lp-pill lp-pill--ink lp-pill--lg" onClick={onGetStarted}>
            {t('finalCta.cta')}
            <i aria-hidden>
              <ArrowRight size={15} strokeWidth={2.6} />
            </i>
          </button>
        </div>

        <div className="lp-final-badges">
          <span>
            <Lock size={12} strokeWidth={2.6} /> {t('finalCta.secure')}
          </span>
          <span>
            <Globe size={12} strokeWidth={2.6} /> {t('finalCta.senegal')}
          </span>
          <span>
            <Printer size={12} strokeWidth={2.6} /> {t('finalCta.pdf')}
          </span>
        </div>
      </div>

      <div className="lp-final-media">
        <img src="/images/workspace.jpg" alt="" loading="lazy" />
        <span className="lp-final-stamp" aria-hidden>
          <Shield size={19} strokeWidth={2.2} />
          <em>Facture</em>
          <em>prête</em>
        </span>
      </div>
    </section>
  );
}

/* ============================================================
   PIED DE PAGE — bandeau encre, chiffres clés
   ============================================================ */
function Footer({ onGetStarted }) {
  const { t } = useLang();
  const stats = [
    { value: '50+', label: t('lp.footStat1') },
    { value: '2 min', label: t('lp.footStat2') },
    { value: '18 %', label: t('lp.footStat3') },
    { value: '3', label: t('lp.footStat4') },
  ];

  return (
    <footer className="lp-foot">
      <div className="lp-foot-top">
        <div className="lp-foot-brand">
          <Logo size={26} variant="light" />
          <p>{t('footer.tagline')}</p>
        </div>

        <div className="lp-foot-stats">
          {stats.map((s, i) => (
            <div key={i}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <button type="button" className="lp-pill lp-pill--ghost" onClick={onGetStarted}>
          {t('footer.login')}
          <ArrowRight size={14} strokeWidth={2.6} />
        </button>
      </div>

      <div className="lp-foot-links">
        <nav>
          <a href="#fonctionnalites">{t('footer.features')}</a>
          <a href="#cas-usage">{t('footer.useCases')}</a>
          <a href="#tarifs">{t('footer.pricing')}</a>
          <a href="mailto:contact@makeinvoice.app">contact@makeinvoice.app</a>
        </nav>
        <div className="lp-foot-meta">
          <span>
            <Users size={12} strokeWidth={2.4} /> Dakar · Sénégal
          </span>
          <span>
            <Mail size={12} strokeWidth={2.4} /> {t('lp.footReply')}
          </span>
        </div>
      </div>

      <div className="lp-foot-bottom">
        © {new Date().getFullYear()} MakeInvoice — {t('footer.rights')}
      </div>
    </footer>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
export default function LandingPage({ onGetStarted }) {
  const { t } = useLang();
  return (
    <div className="lp-page">
      <div className="lp-shell">
        <Hero onGetStarted={onGetStarted} />

        <nav className="lp-anchors" aria-label={t('lp.sections')}>
          <a className="is-active" href="#fonctionnalites">
            {t('lp.cat1')}
          </a>
          <a href="#notes">{t('lp.anchorNotes')}</a>
          <a href="#cas-usage">{t('nav.useCases')}</a>
          <a href="#tarifs">{t('nav.pricing')}</a>
        </nav>

        <Features />
        <NotesDemo onGetStarted={onGetStarted} />
        <SectionUseCases />
        <Pricing onGetStarted={onGetStarted} />
        <FinalCTA onGetStarted={onGetStarted} />
        <Footer onGetStarted={onGetStarted} />
      </div>
    </div>
  );
}
