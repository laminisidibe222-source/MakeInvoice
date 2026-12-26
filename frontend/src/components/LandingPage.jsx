import {
  Search, ArrowRight, ArrowUpRight, FileText, Download, Shield,
  CheckCircle2, Lock, Globe, Printer, Sparkles, Palette, Percent, Wand2,
  PenLine, Smartphone, Users, Eye, Plus, Receipt,
} from 'lucide-react';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';
import { useLang } from '../i18n/LanguageContext';
import './../landing.css';

/* ============================================
   NAV — logo centré, bouton rond à gauche, pastilles à droite
   ============================================ */
function Nav({ onGetStarted }) {
  const { t } = useLang();
  return (
    <header className="sk-nav">
      <div className="sk-nav-left">
        <a className="sk-round sk-round--dark sk-nav-search" href="#fonctionnalites" aria-label={t('nav.features')}>
          <Search size={16} strokeWidth={2.4} />
        </a>
        <nav className="sk-nav-links" aria-label="Navigation principale">
          <a href="#fonctionnalites">{t('nav.features')}</a>
          <a href="#cas-usage">{t('nav.useCases')}</a>
          <a href="#tarifs">{t('nav.pricing')}</a>
        </nav>
      </div>

      <a href="#top" className="sk-nav-logo" aria-label="MakeInvoice">
        <Logo size={30} />
      </a>

      <div className="sk-nav-right">
        <LanguageSwitcher />
        <button type="button" className="sk-pill sk-nav-login" onClick={onGetStarted}>
          {t('nav.login')}
        </button>
        <a className="sk-round sk-round--line sk-nav-icon" href="#notes" aria-label={t('lp.notesEyebrow')}>
          <Receipt size={16} strokeWidth={2.2} />
        </a>
        <button type="button" className="sk-cart" onClick={onGetStarted}>
          <span className="sk-cart-label">{t('sidebar.newInvoice')}</span>
          <span className="sk-cart-circle">
            <Plus size={17} strokeWidth={2.6} />
          </span>
        </button>
      </div>
    </header>
  );
}

/* ============================================
   HERO — titre + validation à droite, panneau gris, facture qui déborde
   ============================================ */
function Hero({ onGetStarted }) {
  const { t } = useLang();

  return (
    <section className="sk-hero" id="top">
      <div className="sk-hero-top">
        <h1 className="sk-hero-title">
          <span>{t('hero.titleLine1')}</span>{' '}
          <span className="sk-chip-emoji" aria-hidden="true">
            🧾
          </span>{' '}
          <span className="sk-chip-bolt" aria-hidden="true">
            ⚡
          </span>
          <br />
          <span className="sk-hero-title-soft">{t('hero.titleLine2')}</span>
        </h1>

        <div className="sk-proof">
          <div className="sk-avatars" aria-hidden="true">
            <span className="sk-avatar"><Download size={14} strokeWidth={2.2} /></span>
            <span className="sk-avatar"><Percent size={14} strokeWidth={2.2} /></span>
            <span className="sk-avatar"><Globe size={14} strokeWidth={2.2} /></span>
            <span className="sk-avatar sk-avatar--plus">+</span>
          </div>
          <p className="sk-proof-text">{t('lp.useChip')}</p>
          <div className="sk-proof-dots" aria-hidden="true">
            <i /><i /><i /><i /><i />
          </div>
        </div>
      </div>

      {/* Scène : panneau gris chaud + facture en PWA qui déborde + cartes */}
      <div className="sk-stage">
        <div className="sk-panel" aria-hidden="true">
          <span className="sk-panel-handle" />
        </div>

        <div className="sk-invoice" role="img" aria-label={t('lp.invoice')}>
          <div className="sk-inv-top">
            <div>
              <span className="sk-inv-badge">
                <FileText size={11} strokeWidth={2.8} /> {t('lp.invoice')}
              </span>
              <div className="sk-inv-brand">Acme Studio</div>
            </div>
            <div className="sk-inv-meta">
              N° INV-042
              <br />
              29 / 11 / 2026
            </div>
          </div>

          <div className="sk-inv-client">
            {t('preview.billedTo')} <strong>Aly Diop</strong>
          </div>

          <div className="sk-inv-lines">
            <div><span>{t('lp.item1')}</span><span>50 000 FCFA</span></div>
            <div><span>{t('lp.item2')}</span><span>25 000 FCFA</span></div>
            <div><span>{t('lp.vat')} (18%)</span><span>13 500 FCFA</span></div>
          </div>

          <div className="sk-inv-total">
            <span>{t('preview.grandTotal')}</span>
            <strong>88 500 FCFA</strong>
          </div>

          <div className="sk-inv-foot">
            <span className="sk-tag">PDF</span>
            <span className="sk-tag">XOF</span>
            <span className="sk-tag sk-tag--ok">{t('lp.paid')}</span>
          </div>
        </div>

        <div className="sk-float sk-float--pdf" aria-hidden="true">
          <span className="sk-float-icon"><Download size={13} strokeWidth={2.6} /></span>
          <span>
            {t('lp.chipPdf')}
            <small>{t('lp.chipPdfSub')}</small>
          </span>
        </div>

        <div className="sk-float sk-float--paid" aria-hidden="true">
          <span className="sk-float-icon sk-float-icon--ok"><CheckCircle2 size={13} strokeWidth={2.8} /></span>
          <span>
            {t('lp.chipPaid')}
            <small>{t('lp.chipPaidSub')}</small>
          </span>
        </div>

        <div className="sk-info">
          <h3>{t('lp.invoice')}</h3>
          <p className="sk-info-sub">Facture standard · TVA 18 %</p>
          <p className="sk-info-text">{t('lp.chip1')} · {t('lp.chip2')} · {t('lp.chip3')}</p>
        </div>

        <button type="button" className="sk-red-cta" onClick={onGetStarted} aria-label={t('hero.cta')}>
          <ArrowRight size={22} strokeWidth={2.2} />
        </button>

        <div className="sk-mini" aria-hidden="true">
          <span className="sk-mini-ghost" />
          <div className="sk-mini-card">
            <span className="sk-mini-thumb"><FileText size={16} strokeWidth={2.2} /></span>
            <span>
              <strong>{t('lp.chip3')}</strong>
              <small>{t('lp.vat')} &amp; {t('lp.chip2')}</small>
            </span>
          </div>
          <span className="sk-mini-ghost" />
        </div>
      </div>

      <div className="sk-hero-actions">
        <button type="button" className="sk-btn sk-btn--dark" onClick={onGetStarted}>
          {t('hero.cta')}
          <ArrowUpRight size={16} strokeWidth={2.4} />
        </button>
        <a className="sk-link" href="#notes">
          {t('lp.ctaSecondary')}
        </a>
      </div>
    </section>
  );
}

/* ============================================
   BANDEAU DÉFILANT
   ============================================ */
function Marquee() {
  const { t } = useLang();
  const items = [t('lp.m1'), t('lp.m2'), t('lp.m3'), t('lp.m4'), t('lp.m5'), t('lp.m6')];

  return (
    <div className="sk-marquee" aria-hidden="true">
      <div className="sk-marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="sk-marquee-row">
            {items.map((item, i) => (
              <span key={`${copy}-${i}`}>{item}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================
   NOTES → FACTURE
   ============================================ */
function NotesDemo({ onGetStarted }) {
  const { t } = useLang();
  return (
    <section className="sk-section sk-notes" id="notes">
      <div className="sk-notes-copy">
        <span className="sk-kicker">
          <Wand2 size={12} strokeWidth={2.6} /> {t('lp.notesEyebrow')}
        </span>
        <h2 className="sk-h2">
          {t('lp.notesTitle1')}
          <br />
          <span className="sk-h2-muted">{t('lp.notesTitle2')}</span>
        </h2>
        <p className="sk-lead">{t('lp.notesLead')}</p>

        <ol className="sk-steps">
          {[t('lp.notesStep1'), t('lp.notesStep2'), t('lp.notesStep3')].map((step, i) => (
            <li key={i}>
              <span className="sk-step-num">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <button type="button" className="sk-btn sk-btn--dark" onClick={onGetStarted}>
          {t('lp.notesCta')}
          <ArrowRight size={16} strokeWidth={2.4} />
        </button>
      </div>

      <div className="sk-convert">
        <div className="sk-note-bubble">
          {t('lp.noteLine1')}
          <br />
          {t('lp.noteLine2')}
          <br />
          {t('lp.noteLine3')}
          <br />
          <del>{t('lp.noteLine4')}</del>
        </div>

        <span className="sk-convert-arrow" aria-hidden="true">
          <ArrowRight size={18} strokeWidth={2.4} />
        </span>

        <div className="sk-invoice-mini">
          <div><span>{t('lp.mini1')}</span><span>3 × 4 500 = 13 500</span></div>
          <div><span>{t('lp.mini2')}</span><span>15 000</span></div>
          <div><span>{t('lp.mini3')}</span><span>2 × 250 = 500</span></div>
          <div><span>{t('lp.vat')} (18%)</span><span>5 220</span></div>
          <div className="sk-invoice-mini-total">
            <span>{t('preview.grandTotal')}</span>
            <strong>34 220 FCFA</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   BANDE PHOTO
   ============================================ */
function PhotoBand({ onGetStarted }) {
  const { t } = useLang();
  return (
    <section className="sk-section sk-photo">
      <div className="sk-photo-card">
        <img src="/images/workspace.jpg" alt={t('lp.photoAlt')} loading="lazy" />
        <div className="sk-photo-caption">
          <p className="sk-kicker sk-kicker--light">{t('lp.photoEyebrow')}</p>
          <h3>{t('lp.photoTitle')}</h3>
          <span>{t('lp.photoSub')}</span>
          <button type="button" className="sk-btn sk-btn--light" onClick={onGetStarted}>
            {t('hero.cta')}
            <ArrowUpRight size={16} strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   FONCTIONNALITÉS
   ============================================ */
function FeatureCards() {
  const { t } = useLang();
  const items = [
    { icon: <Eye size={18} />, title: t('features.liveTitle'), desc: t('features.liveDesc') },
    { icon: <Download size={18} />, title: t('features.pdfTitle'), desc: t('features.pdfDesc') },
    { icon: <Shield size={18} />, title: t('features.vatTitle'), desc: t('features.vatDesc') },
  ];

  return (
    <section className="sk-section sk-features" id="fonctionnalites">
      {items.map((f, i) => (
        <article className="sk-feature" key={i}>
          <span className="sk-feature-icon">{f.icon}</span>
          <h3>{f.title}</h3>
          <p>{f.desc}</p>
        </article>
      ))}
    </section>
  );
}

/* ============================================
   CAS D'USAGE
   ============================================ */
function SectionUseCases() {
  const { t } = useLang();
  return (
    <section className="sk-section sk-usecases" id="cas-usage">
      <div className="sk-usecases-photo">
        <img src="/images/boutique.jpg" alt={t('lp.usePhotoAlt')} loading="lazy" />
        <span className="sk-chip">
          <span className="sk-chip-icon"><CheckCircle2 size={13} strokeWidth={2.8} /></span>
          {t('lp.useChip')}
        </span>
      </div>

      <div>
        <span className="sk-kicker">
          <Users size={12} strokeWidth={2.6} /> {t('lp.useEyebrow')}
        </span>
        <h2 className="sk-h2">{t('lp.useTitle')}</h2>

        <div className="sk-uc-item">
          <span className="sk-uc-icon"><PenLine size={16} strokeWidth={2.2} /></span>
          <div>
            <h4>{t('useCases.freelancers')}</h4>
            <p>{t('useCases.freelancersDesc')}</p>
          </div>
        </div>

        <div className="sk-uc-item">
          <span className="sk-uc-icon"><Smartphone size={16} strokeWidth={2.2} /></span>
          <div>
            <h4>{t('useCases.smallBusiness')}</h4>
            <p>{t('useCases.smallBusinessDesc')}</p>
          </div>
        </div>

        <div className="sk-uc-item">
          <span className="sk-uc-icon"><Palette size={16} strokeWidth={2.2} /></span>
          <div>
            <h4>{t('lp.use3Title')}</h4>
            <p>{t('lp.use3Desc')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   TARIFS
   ============================================ */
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
    <section className="sk-section sk-pricing" id="tarifs">
      <div className="sk-pricing-head">
        <span className="sk-kicker">
          <Sparkles size={12} strokeWidth={2.6} /> {t('nav.pricing')}
        </span>
        <h2 className="sk-h2">{t('pricing.title')}</h2>
        <p className="sk-lead">{t('pricing.subtitle')}</p>
      </div>

      <div className="sk-plans">
        {plans.map((p) => (
          <div key={p.key} className={`sk-plan ${p.popular ? 'sk-plan--dark' : ''}`}>
            <div className="sk-plan-top">
              <span className="sk-plan-name">{p.name}</span>
              {p.popular && <span className="sk-plan-badge">{t('pricing.recommended')}</span>}
            </div>
            <div className="sk-plan-price">
              <span className="sk-plan-usd">${p.priceUSD}</span>
              <span className="sk-plan-fcfa">
                {p.priceFCFA.toLocaleString('fr-SN')} {t('pricing.perMonth')}
              </span>
            </div>
            <ul className="sk-plan-features">
              {p.features.map((f, i) => (
                <li key={i}><CheckCircle2 size={15} strokeWidth={2.4} /> {f}</li>
              ))}
            </ul>
            <button
              type="button"
              className={`sk-btn sk-plan-btn ${p.popular ? 'sk-btn--red' : 'sk-btn--ghost'}`}
              onClick={onGetStarted}
            >
              {t('pricing.choose')} {p.name}
              <ArrowRight size={15} strokeWidth={2.4} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================
   CTA FINAL
   ============================================ */
function FinalCTA({ onGetStarted }) {
  const { t } = useLang();
  return (
    <section className="sk-section sk-final">
      <div className="sk-final-inner">
        <span className="sk-final-mark" aria-hidden="true"><Sparkles size={22} /></span>
        <h2>
          {t('finalCta.title1')}
          <br />
          {t('finalCta.title2')}
        </h2>
        <p>{t('finalCta.subtitle')}</p>

        <div className="sk-final-badges">
          <span><Lock size={12} /> {t('finalCta.secure')}</span>
          <span><Globe size={12} /> {t('finalCta.senegal')}</span>
          <span><Printer size={12} /> {t('finalCta.pdf')}</span>
        </div>

        <button type="button" className="sk-btn sk-btn--light" onClick={onGetStarted}>
          {t('finalCta.cta')}
          <ArrowUpRight size={16} strokeWidth={2.4} />
        </button>
      </div>
    </section>
  );
}

/* ============================================
   PIED DE PAGE
   ============================================ */
function Footer({ onGetStarted }) {
  const { t } = useLang();
  return (
    <footer className="sk-footer">
      <div className="sk-footer-inner">
        <div className="sk-footer-brand">
          <Logo size={28} />
          <p>{t('footer.tagline')}</p>
        </div>

        <div className="sk-footer-col">
          <h4>{t('footer.product')}</h4>
          <ul>
            <li><a href="#fonctionnalites">{t('footer.features')}</a></li>
            <li><a href="#cas-usage">{t('footer.useCases')}</a></li>
            <li><a href="#tarifs">{t('footer.pricing')}</a></li>
          </ul>
        </div>

        <div className="sk-footer-col">
          <h4>{t('footer.account')}</h4>
          <ul>
            <li>
              <a href="#" onClick={(e) => { e.preventDefault(); onGetStarted(); }}>
                {t('footer.login')}
              </a>
            </li>
            <li>
              <a href="#" onClick={(e) => { e.preventDefault(); onGetStarted(); }}>
                {t('footer.signup')}
              </a>
            </li>
          </ul>
        </div>

        <div className="sk-footer-col">
          <h4>{t('footer.contact')}</h4>
          <ul>
            <li><a href="mailto:contact@makeinvoice.app">contact@makeinvoice.app</a></li>
          </ul>
        </div>
      </div>

      <div className="sk-footer-bottom">
        © {new Date().getFullYear()} MakeInvoice — {t('footer.rights')}
      </div>
    </footer>
  );
}

/* ============================================
   PAGE
   ============================================ */
export default function LandingPage({ onGetStarted }) {
  return (
    <div className="sk-page">
      <div className="sk-frame">
        <Nav onGetStarted={onGetStarted} />
        <main>
          <Hero onGetStarted={onGetStarted} />
          <Marquee />
          <NotesDemo onGetStarted={onGetStarted} />
          <PhotoBand onGetStarted={onGetStarted} />
          <FeatureCards />
          <SectionUseCases />
          <Pricing onGetStarted={onGetStarted} />
          <FinalCTA onGetStarted={onGetStarted} />
        </main>
        <Footer onGetStarted={onGetStarted} />
      </div>
    </div>
  );
}
