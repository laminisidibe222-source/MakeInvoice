import { useState } from 'react';
import {
  ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, FileText, Download,
  Shield, CheckCircle2, Lock, Globe, Printer, Sparkles, Palette, Percent,
  Wand2, PenLine, Smartphone, Users, Eye, Mail,
} from 'lucide-react';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';
import { useLang } from '../i18n/LanguageContext';
import './../landing.css';

/* ============================================================
   Données du mini-carrousel de forfaits (panneau vert profond)
   ============================================================ */
const PLANS = [
  { key: 'starter', name: 'Starter', usd: '$4.29', fcfa: '2 500 FCFA' },
  { key: 'pro', name: 'Pro', usd: '$11.15', fcfa: '6 500 FCFA' },
  { key: 'business', name: 'Business', usd: '$17.15', fcfa: '10 000 FCFA' },
];

/* Petite facture illustrée qui chevauche la séparation des deux panneaux */
function HeroInvoice({ t }) {
  return (
    <div className="bpin-invoice" role="img" aria-label={t('lp.invoice')}>
      <div className="bpin-inv-top">
        <div>
          <span className="bpin-inv-badge">
            <FileText size={11} strokeWidth={2.8} /> {t('lp.invoice')}
          </span>
          <div className="bpin-inv-brand">Acme Studio</div>
        </div>
        <div className="bpin-inv-meta">
          N° INV-042
          <br />
          29 / 11 / 2026
        </div>
      </div>

      <div className="bpin-inv-client">
        {t('preview.billedTo')} <strong>Aly Diop</strong>
      </div>

      <div className="bpin-inv-lines">
        <div>
          <span>{t('lp.item1')}</span>
          <span>50 000 FCFA</span>
        </div>
        <div>
          <span>{t('lp.item2')}</span>
          <span>25 000 FCFA</span>
        </div>
        <div>
          <span>{t('lp.vat')} (18%)</span>
          <span>13 500 FCFA</span>
        </div>
      </div>

      <div className="bpin-inv-total">
        <span>{t('preview.grandTotal')}</span>
        <strong>88 500 FCFA</strong>
      </div>

      <div className="bpin-inv-foot">
        <span className="bpin-tag">PDF</span>
        <span className="bpin-tag">XOF</span>
        <span className="bpin-tag bpin-tag--ok">{t('lp.paid')}</span>
      </div>
    </div>
  );
}

/* ============================================================
   HERO — deux panneaux (60 % glacé / 40 % vert profond)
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
    <div className="bpin-top" id="top">
      {/* ── panneau clair (60 %) ─────────────────────────────── */}
      <div className="bpin-pane bpin-pane--light">
        <header className="bpin-nav">
          <a className="bpin-brandpill" href="#top" aria-label="MakeInvoice">
            <span className="bpin-branddot" aria-hidden>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 19V7.5C5 6.67 5.67 6 6.5 6H7.4C7.77 6 8.12 6.19 8.32 6.5L12 12.4L15.68 6.5C15.88 6.19 16.23 6 16.6 6H17.5C18.33 6 19 6.67 19 7.5V19"
                  stroke="white"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="bpin-brandname">
              MakeInvoice<span>.</span>
            </span>
          </a>

          <nav className="bpin-links" aria-label="Navigation principale">
            {links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="bpin-navtools">
            <LanguageSwitcher />
            <button type="button" className="bpin-login" onClick={onGetStarted}>
              {t('nav.login')}
            </button>
          </div>
        </header>

        <div className="bpin-hero">
          <span className="bpin-kicker">{t('lp.kicker')}</span>
          <h1>
            {t('hero.titleLine1')}
            <br />
            <em>{t('hero.titleLine2')}</em>
          </h1>
          <p className="bpin-lead">{t('hero.subtitle')}</p>

          <div className="bpin-actions">
            <button type="button" className="bpin-btn" onClick={onGetStarted}>
              <span>{t('hero.cta')}</span>
              <i aria-hidden>
                <ArrowRight size={14} strokeWidth={2.6} />
              </i>
            </button>
            <a className="bpin-textlink" href="#notes">
              {t('lp.ctaSecondary')}
            </a>
          </div>

          <ul className="bpin-mini-points">
            <li>
              <Percent size={13} strokeWidth={2.4} /> {t('lp.chip2')}
            </li>
            <li>
              <Download size={13} strokeWidth={2.4} /> {t('lp.chip1')}
            </li>
            <li>
              <Globe size={13} strokeWidth={2.4} /> {t('lp.chip3')}
            </li>
          </ul>
        </div>
      </div>

      {/* ── panneau vert profond (40 %) ──────────────────────── */}
      <div className="bpin-pane bpin-pane--deep">
        <aside className="bpin-quote">
          <div className="bpin-quote-top">
            <span className="bpin-quote-label">Sénégal · Facturation</span>
            <span className="bpin-marks" aria-hidden>
              ✦ ✦ ✦ ✦ ✦
            </span>
          </div>
          <div className="bpin-quote-row">
            <span className="bpin-avatar" aria-hidden>
              AD
            </span>
            <p>
              « {t('lp.useChip')} — {t('lp.chip3')} »
            </p>
          </div>
          <span className="bpin-sign" aria-hidden>
            MakeInvoice.
          </span>
        </aside>

        <div className="bpin-inset" aria-hidden="true">
          <span>
            <FileText size={15} strokeWidth={2.2} />
          </span>
          <span>
            <Percent size={15} strokeWidth={2.2} />
          </span>
          <span>
            <Download size={15} strokeWidth={2.2} />
          </span>
          <span>
            <CheckCircle2 size={15} strokeWidth={2.2} />
          </span>
        </div>

        <div className="bpin-planbox">
          <div>
            <span className="bpin-planlabel">Forfait {plan.name}</span>
            <strong className="bpin-planprice">{plan.usd}</strong>
            <span className="bpin-plansub">{plan.fcfa} {t('pricing.perMonth')}</span>
          </div>
          <div className="bpin-planarrows">
            <button type="button" onClick={() => move(-1)} aria-label="Forfait précédent">
              <ChevronLeft size={15} strokeWidth={2.4} />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Forfait suivant">
              <ChevronRight size={15} strokeWidth={2.4} />
            </button>
          </div>
        </div>

        <div className="bpin-socials" aria-hidden="true">
          <span>
            <Globe size={14} strokeWidth={2.2} />
          </span>
          <span>
            <Mail size={14} strokeWidth={2.2} />
          </span>
          <span>
            <Shield size={14} strokeWidth={2.2} />
          </span>
        </div>
      </div>

      {/* ── facture qui chevauche les deux panneaux ───────────── */}
      <div className="bpin-visual">
        <HeroInvoice t={t} />
      </div>
    </div>
  );
}

/* ============================================================
   NOTES → FACTURE
   ============================================================ */
function NotesDemo({ onGetStarted }) {
  const { t } = useLang();
  return (
    <section className="bpin-section bpin-notes" id="notes">
      <div className="bpin-notes-copy">
        <span className="bpin-kicker">
          <Wand2 size={12} strokeWidth={2.6} /> {t('lp.notesEyebrow')}
        </span>
        <h2 className="bpin-h2">
          {t('lp.notesTitle1')}
          <br />
          <em>{t('lp.notesTitle2')}</em>
        </h2>
        <p className="bpin-lead">{t('lp.notesLead')}</p>

        <ol className="bpin-steps">
          {[t('lp.notesStep1'), t('lp.notesStep2'), t('lp.notesStep3')].map((step, i) => (
            <li key={i}>
              <span className="bpin-step-num">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <button type="button" className="bpin-btn" onClick={onGetStarted}>
          <span>{t('lp.notesCta')}</span>
          <i aria-hidden>
            <ArrowRight size={14} strokeWidth={2.6} />
          </i>
        </button>
      </div>

      <div className="bpin-convert">
        <div className="bpin-note-bubble">
          {t('lp.noteLine1')}
          <br />
          {t('lp.noteLine2')}
          <br />
          {t('lp.noteLine3')}
          <br />
          <del>{t('lp.noteLine4')}</del>
        </div>

        <span className="bpin-convert-arrow" aria-hidden>
          <ArrowRight size={16} strokeWidth={2.4} />
        </span>

        <div className="bpin-invoice-mini">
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
          <div className="bpin-invoice-mini-total">
            <span>{t('preview.grandTotal')}</span>
            <strong>34 220 FCFA</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   BANDE PHOTO
   ============================================================ */
function PhotoBand({ onGetStarted }) {
  const { t } = useLang();
  return (
    <section className="bpin-section bpin-photo">
      <div className="bpin-photo-card">
        <img src="/images/workspace.jpg" alt={t('lp.photoAlt')} loading="lazy" />
        <div className="bpin-photo-caption">
          <p className="bpin-kicker bpin-kicker--lime">{t('lp.photoEyebrow')}</p>
          <h3>{t('lp.photoTitle')}</h3>
          <span>{t('lp.photoSub')}</span>
          <button type="button" className="bpin-btn bpin-btn--light" onClick={onGetStarted}>
            <span>{t('hero.cta')}</span>
            <i aria-hidden>
              <ArrowUpRight size={14} strokeWidth={2.6} />
            </i>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FONCTIONNALITÉS
   ============================================================ */
function FeatureCards() {
  const { t } = useLang();
  const items = [
    { icon: <Eye size={18} />, title: t('features.liveTitle'), desc: t('features.liveDesc') },
    { icon: <Download size={18} />, title: t('features.pdfTitle'), desc: t('features.pdfDesc') },
    { icon: <Shield size={18} />, title: t('features.vatTitle'), desc: t('features.vatDesc') },
  ];

  return (
    <section className="bpin-section bpin-features" id="fonctionnalites">
      {items.map((f, i) => (
        <article className="bpin-feature" key={i}>
          <span className="bpin-feature-icon">{f.icon}</span>
          <h3>{f.title}</h3>
          <p>{f.desc}</p>
        </article>
      ))}
    </section>
  );
}

/* ============================================================
   CAS D'USAGE
   ============================================================ */
function SectionUseCases() {
  const { t } = useLang();
  return (
    <section className="bpin-section bpin-usecases" id="cas-usage">
      <div className="bpin-usecases-photo">
        <img src="/images/boutique.jpg" alt={t('lp.usePhotoAlt')} loading="lazy" />
        <span className="bpin-chip">
          <span className="bpin-chip-icon">
            <CheckCircle2 size={13} strokeWidth={2.8} />
          </span>
          {t('lp.useChip')}
        </span>
      </div>

      <div>
        <span className="bpin-kicker">
          <Users size={12} strokeWidth={2.6} /> {t('lp.useEyebrow')}
        </span>
        <h2 className="bpin-h2">{t('lp.useTitle')}</h2>

        <div className="bpin-uc-item">
          <span className="bpin-uc-icon">
            <PenLine size={16} strokeWidth={2.2} />
          </span>
          <div>
            <h4>{t('useCases.freelancers')}</h4>
            <p>{t('useCases.freelancersDesc')}</p>
          </div>
        </div>

        <div className="bpin-uc-item">
          <span className="bpin-uc-icon">
            <Smartphone size={16} strokeWidth={2.2} />
          </span>
          <div>
            <h4>{t('useCases.smallBusiness')}</h4>
            <p>{t('useCases.smallBusinessDesc')}</p>
          </div>
        </div>

        <div className="bpin-uc-item">
          <span className="bpin-uc-icon">
            <Palette size={16} strokeWidth={2.2} />
          </span>
          <div>
            <h4>{t('lp.use3Title')}</h4>
            <p>{t('lp.use3Desc')}</p>
          </div>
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
    <section className="bpin-section bpin-pricing" id="tarifs">
      <div className="bpin-pricing-head">
        <span className="bpin-kicker">
          <Sparkles size={12} strokeWidth={2.6} /> {t('nav.pricing')}
        </span>
        <h2 className="bpin-h2">{t('pricing.title')}</h2>
        <p className="bpin-lead">{t('pricing.subtitle')}</p>
      </div>

      <div className="bpin-plans">
        {plans.map((p) => (
          <div key={p.key} className={`bpin-plan ${p.popular ? 'bpin-plan--deep' : ''}`}>
            <div className="bpin-plan-top">
              <span className="bpin-plan-name">{p.name}</span>
              {p.popular && <span className="bpin-plan-badge">{t('pricing.recommended')}</span>}
            </div>
            <div className="bpin-plan-price">
              <span className="bpin-plan-usd">${p.priceUSD}</span>
              <span className="bpin-plan-fcfa">
                {p.priceFCFA.toLocaleString('fr-SN')} {t('pricing.perMonth')}
              </span>
            </div>
            <ul className="bpin-plan-features">
              {p.features.map((f, i) => (
                <li key={i}>
                  <CheckCircle2 size={15} strokeWidth={2.4} /> {f}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className={`bpin-btn bpin-plan-btn ${p.popular ? 'bpin-btn--lime' : 'bpin-btn--outline'}`}
              onClick={onGetStarted}
            >
              <span>
                {t('pricing.choose')} {p.name}
              </span>
              <i aria-hidden>
                <ArrowRight size={14} strokeWidth={2.6} />
              </i>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   CTA FINAL
   ============================================================ */
function FinalCTA({ onGetStarted }) {
  const { t } = useLang();
  return (
    <section className="bpin-section bpin-final">
      <div className="bpin-final-inner">
        <span className="bpin-final-mark" aria-hidden>
          <Sparkles size={20} />
        </span>
        <h2>
          {t('finalCta.title1')}
          <br />
          <em>{t('finalCta.title2')}</em>
        </h2>
        <p>{t('finalCta.subtitle')}</p>

        <div className="bpin-final-badges">
          <span>
            <Lock size={12} /> {t('finalCta.secure')}
          </span>
          <span>
            <Globe size={12} /> {t('finalCta.senegal')}
          </span>
          <span>
            <Printer size={12} /> {t('finalCta.pdf')}
          </span>
        </div>

        <button type="button" className="bpin-btn bpin-btn--light" onClick={onGetStarted}>
          <span>{t('finalCta.cta')}</span>
          <i aria-hidden>
            <ArrowUpRight size={14} strokeWidth={2.6} />
          </i>
        </button>
      </div>
    </section>
  );
}

/* ============================================================
   PIED DE PAGE — bandeau clair, deux détails de contact
   ============================================================ */
function Footer({ onGetStarted }) {
  const { t } = useLang();
  return (
    <footer className="bpin-foot">
      <div className="bpin-foot-row">
        <Logo size={24} />
        <div className="bpin-foot-meta">
          <a href="mailto:contact@makeinvoice.app">contact@makeinvoice.app</a>
          <span>Dakar · Sénégal</span>
        </div>
        <div className="bpin-foot-links">
          <a href="#fonctionnalites">{t('footer.features')}</a>
          <a href="#cas-usage">{t('footer.useCases')}</a>
          <a href="#tarifs">{t('footer.pricing')}</a>
          <button type="button" onClick={onGetStarted}>
            {t('footer.login')}
          </button>
        </div>
      </div>
      <div className="bpin-foot-bottom">
        © {new Date().getFullYear()} MakeInvoice — {t('footer.rights')}
      </div>
    </footer>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
export default function LandingPage({ onGetStarted }) {
  return (
    <div className="bpin-page">
      <div className="bpin-shell">
        <Hero onGetStarted={onGetStarted} />
        <div className="bpin-rest">
          <NotesDemo onGetStarted={onGetStarted} />
          <PhotoBand onGetStarted={onGetStarted} />
          <FeatureCards />
          <SectionUseCases />
          <Pricing onGetStarted={onGetStarted} />
          <FinalCTA onGetStarted={onGetStarted} />
        </div>
        <Footer onGetStarted={onGetStarted} />
      </div>
    </div>
  );
}
