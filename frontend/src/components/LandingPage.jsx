import {
  FileText, Eye, Download, Shield, CheckCircle2, ArrowRight, Lock, Globe,
  Printer, Sparkles, Palette, Percent, Wand2, PenLine, Smartphone, Users,
} from 'lucide-react';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';
import Tilt3D from './Tilt3D';
import { useLang } from '../i18n/LanguageContext';
import './../landing.css';

/* ============================================
   NAV
   ============================================ */
function Nav({ onGetStarted }) {
  const { t } = useLang();
  return (
    <header className="jl-nav">
      <Logo size={28} />

      <nav className="jl-nav-links">
        <a href="#fonctionnalites">{t('nav.features')}</a>
        <a href="#cas-usage">{t('nav.useCases')}</a>
        <a href="#tarifs">{t('nav.pricing')}</a>
      </nav>

      <div className="jl-nav-right">
        <LanguageSwitcher />
        <button className="jl-nav-cta" onClick={onGetStarted}>
          {t('nav.login')}
        </button>
      </div>
    </header>
  );
}

/* ============================================
   HERO — 3D invoice stack
   ============================================ */
function Hero({ onGetStarted }) {
  const { t } = useLang();

  return (
    <section className="mi-hero">
      <div className="mi-hero-grid">
        <div>
          <span className="mi-kicker">
            <Sparkles size={12} strokeWidth={2.6} />
            {t('lp.kicker')}
          </span>

          <h1>
            {t('hero.titleLine1')}
            <br />
            <em>{t('hero.titleLine2')}</em>
          </h1>

          <p className="mi-hero-sub">{t('hero.subtitle')}</p>

          <div className="mi-hero-actions">
            <button className="jl-btn-primary" onClick={onGetStarted}>
              {t('hero.cta')}
              <ArrowRight size={16} />
            </button>
            <a className="mi-hero-link" href="#notes">
              {t('lp.ctaSecondary')}
            </a>
          </div>

          <div className="mi-hero-chips">
            <span><Download size={13} /> {t('lp.chip1')}</span>
            <span><Percent size={13} /> {t('lp.chip2')}</span>
            <span><Globe size={13} /> {t('lp.chip3')}</span>
          </div>
        </div>

        <div className="mi-stage">
          <Tilt3D max={10} baseX={7} baseY={-11} radius={22}>
            <div className="mi-card mi-card--main">
              <div className="mi-card-top">
                <div>
                  <span className="mi-badge">
                    <FileText size={11} strokeWidth={2.8} /> {t('lp.invoice')}
                  </span>
                  <div className="mi-card-brand" style={{ marginTop: 8 }}>Acme Studio</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="mi-card-num">N° INV-042</div>
                  <div className="mi-card-num">29 / 11 / 2026</div>
                </div>
              </div>

              <div className="mi-card-client">
                {t('preview.billedTo')}
                <strong>Aly Diop</strong>
              </div>

              <div className="mi-lines">
                <div className="mi-line"><span>{t('lp.item1')}</span><span>50 000 FCFA</span></div>
                <div className="mi-line"><span>{t('lp.item2')}</span><span>25 000 FCFA</span></div>
                <div className="mi-line"><span>{t('lp.vat')} (18%)</span><span>13 500 FCFA</span></div>
              </div>

              <div className="mi-total">
                <span>{t('preview.grandTotal')}</span>
                <strong>88 500 FCFA</strong>
              </div>

              <div className="mi-card-foot">
                <span className="mi-pill">PDF</span>
                <span className="mi-pill">XOF</span>
                <span className="mi-pill mi-pill--green">{t('lp.paid')}</span>
              </div>
            </div>

            <div className="mi-chip mi-chip--1 mi-layer-2 mi-float">
              <span className="mi-chip-icon"><Download size={13} strokeWidth={2.6} /></span>
              <span>{t('lp.chipPdf')}<small>{t('lp.chipPdfSub')}</small></span>
            </div>

            <div className="mi-chip mi-chip--2 mi-layer-2 mi-float mi-float--slow">
              <span className="mi-chip-icon mi-chip-icon--green"><CheckCircle2 size={13} strokeWidth={2.8} /></span>
              <span>{t('lp.chipPaid')}<small>{t('lp.chipPaidSub')}</small></span>
            </div>
          </Tilt3D>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   MARQUEE
   ============================================ */
function Marquee() {
  const { t } = useLang();
  const items = [t('lp.m1'), t('lp.m2'), t('lp.m3'), t('lp.m4'), t('lp.m5'), t('lp.m6')];

  return (
    <div className="mi-marquee" aria-hidden="true">
      <div className="mi-marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} style={{ display: 'flex', gap: 40 }}>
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
   PHOTO BAND
   ============================================ */
function PhotoBand({ onGetStarted }) {
  const { t } = useLang();
  return (
    <section className="mi-photo-band">
      <Tilt3D max={4} baseX={2} baseY={-2} radius={26} glare={false}>
        <div className="mi-photo-card">
          <img src="/images/workspace.jpg" alt={t('lp.photoAlt')} loading="lazy" />
          <div className="mi-photo-caption">
            <p>{t('lp.photoEyebrow')}</p>
            <h3>{t('lp.photoTitle')}</h3>
            <span>{t('lp.photoSub')}</span>
            <button
              className="jl-btn-primary"
              style={{ marginTop: 18, background: '#FFFFFF', color: '#10131F' }}
              onClick={onGetStarted}
            >
              {t('hero.cta')}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </Tilt3D>
    </section>
  );
}

/* ============================================
   NOTES → INVOICE DEMO
   ============================================ */
function NotesDemo({ onGetStarted }) {
  const { t } = useLang();
  return (
    <section className="mi-notes" id="notes">
      <div>
        <span className="mi-kicker">
          <Wand2 size={12} strokeWidth={2.6} />
          {t('lp.notesEyebrow')}
        </span>
        <h2>
          {t('lp.notesTitle1')}
          <br />
          <em>{t('lp.notesTitle2')}</em>
        </h2>
        <p className="lead">{t('lp.notesLead')}</p>

        <ol className="mi-notes-steps">
          {[t('lp.notesStep1'), t('lp.notesStep2'), t('lp.notesStep3')].map((step, i) => (
            <li key={i}>
              <span className="mi-step-num">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <button className="jl-btn-primary" style={{ marginTop: 22 }} onClick={onGetStarted}>
          {t('lp.notesCta')}
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="mi-convert">
        <div className="mi-note-bubble">
          {t('lp.noteLine1')}<br />
          {t('lp.noteLine2')}<br />
          {t('lp.noteLine3')}<br />
          <del>{t('lp.noteLine4')}</del>
        </div>

        <div className="mi-note-arrow">
          <ArrowRight size={18} strokeWidth={2.4} />
        </div>

        <div className="mi-invoice-mini">
          <div className="mi-line"><span>{t('lp.mini1')}</span><span>3 × 4 500 = 13 500</span></div>
          <div className="mi-line"><span>{t('lp.mini2')}</span><span>15 000</span></div>
          <div className="mi-line"><span>{t('lp.mini3')}</span><span>2 × 250 = 500</span></div>
          <div className="mi-line"><span>{t('lp.vat')} (18%)</span><span>5 220</span></div>
          <div className="mi-total">
            <span>{t('preview.grandTotal')}</span>
            <strong>34 220 FCFA</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   FEATURES
   ============================================ */
function FeatureCards() {
  const { t } = useLang();
  const items = [
    { icon: <Eye size={20} />, title: t('features.liveTitle'), desc: t('features.liveDesc') },
    { icon: <Download size={20} />, title: t('features.pdfTitle'), desc: t('features.pdfDesc') },
    { icon: <Shield size={20} />, title: t('features.vatTitle'), desc: t('features.vatDesc') },
  ];

  return (
    <section className="mi-features" id="fonctionnalites">
      {items.map((f, i) => (
        <article className="mi-feature" key={i}>
          <div className="mi-feature-icon">{f.icon}</div>
          <h3>{f.title}</h3>
          <p>{f.desc}</p>
        </article>
      ))}
    </section>
  );
}

/* ============================================
   USE CASES
   ============================================ */
function SectionUseCases() {
  const { t } = useLang();
  return (
    <section className="mi-usecases" id="cas-usage">
      <div className="mi-usecases-photo">
        <img src="/images/boutique.jpg" alt={t('lp.usePhotoAlt')} loading="lazy" />
        <span className="mi-chip">
          <span className="mi-chip-icon"><CheckCircle2 size={13} strokeWidth={2.8} /></span>
          {t('lp.useChip')}
        </span>
      </div>

      <div>
        <span className="mi-kicker">
          <Users size={12} strokeWidth={2.6} />
          {t('lp.useEyebrow')}
        </span>
        <h2>{t('lp.useTitle')}</h2>

        <div className="mi-uc-item">
          <PenLine size={17} strokeWidth={2.2} style={{ color: '#6C5CE7', flexShrink: 0, marginTop: 2 }} />
          <div>
            <h4>{t('useCases.freelancers')}</h4>
            <p>{t('useCases.freelancersDesc')}</p>
          </div>
        </div>

        <div className="mi-uc-item">
          <Smartphone size={17} strokeWidth={2.2} style={{ color: '#6C5CE7', flexShrink: 0, marginTop: 2 }} />
          <div>
            <h4>{t('useCases.smallBusiness')}</h4>
            <p>{t('useCases.smallBusinessDesc')}</p>
          </div>
        </div>

        <div className="mi-uc-item">
          <Palette size={17} strokeWidth={2.2} style={{ color: '#6C5CE7', flexShrink: 0, marginTop: 2 }} />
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
   PRICING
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
    <section className="bf-pricing" id="tarifs">
      <div className="bf-pricing-head">
        <h2>{t('pricing.title')}</h2>
        <p>{t('pricing.subtitle')}</p>
      </div>

      <div className="bf-pricing-grid">
        {plans.map((p) => (
          <div key={p.key} className={`bf-plan ${p.popular ? 'bf-plan--popular' : ''}`}>
            {p.popular && <div className="bf-plan-badge">{t('pricing.recommended')}</div>}
            <div className="bf-plan-name">{p.name}</div>
            <div className="bf-plan-price">
              <span className="bf-plan-usd">${p.priceUSD}</span>
              <span className="bf-plan-fcfa">
                {p.priceFCFA.toLocaleString('fr-SN')} {t('pricing.perMonth')}
              </span>
            </div>
            <ul className="bf-plan-features">
              {p.features.map((f, i) => (
                <li key={i}><CheckCircle2 size={15} /> {f}</li>
              ))}
            </ul>
            <button className="bf-plan-btn" onClick={onGetStarted}>
              {t('pricing.choose')} {p.name}
              <ArrowRight size={15} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================
   FINAL CTA
   ============================================ */
function FinalCTA({ onGetStarted }) {
  const { t } = useLang();
  return (
    <section className="jl-final">
      <div className="jl-final-inner">
        <Sparkles size={28} className="jl-final-icon" />
        <h2>{t('finalCta.title1')}<br /> {t('finalCta.title2')}</h2>
        <p>{t('finalCta.subtitle')}</p>

        <div className="jl-final-badges">
          <span className="jl-final-badge"><Lock size={12} /> {t('finalCta.secure')}</span>
          <span className="jl-final-badge"><Globe size={12} /> {t('finalCta.senegal')}</span>
          <span className="jl-final-badge"><Printer size={12} /> {t('finalCta.pdf')}</span>
        </div>

        <button className="jl-btn-primary jl-btn-primary--light" onClick={onGetStarted}>
          {t('finalCta.cta')}
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}

/* ============================================
   FOOTER
   ============================================ */
function Footer({ onGetStarted }) {
  const { t } = useLang();
  return (
    <footer className="jl-footer">
      <div className="jl-footer-inner">
        <div className="jl-footer-col jl-footer-col--brand">
          <Logo size={28} />
          <p>{t('footer.tagline')}</p>
        </div>

        <div className="jl-footer-col">
          <h4>{t('footer.product')}</h4>
          <ul>
            <li><a href="#fonctionnalites">{t('footer.features')}</a></li>
            <li><a href="#cas-usage">{t('footer.useCases')}</a></li>
            <li><a href="#tarifs">{t('footer.pricing')}</a></li>
          </ul>
        </div>

        <div className="jl-footer-col">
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

        <div className="jl-footer-col">
          <h4>{t('footer.contact')}</h4>
          <ul>
            <li>
              <a href="mailto:contact@makeinvoice.app">contact@makeinvoice.app</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="jl-footer-bottom">
        © {new Date().getFullYear()} MakeInvoice — {t('footer.rights')}
      </div>
    </footer>
  );
}

/* ============================================
   MAIN
   ============================================ */
export default function LandingPage({ onGetStarted }) {
  return (
    <div className="jl-page mi-landing">
      <span className="mi-glow mi-glow--a" aria-hidden="true" />
      <span className="mi-glow mi-glow--b" aria-hidden="true" />
      <span className="mi-glow mi-glow--c" aria-hidden="true" />
      <Nav onGetStarted={onGetStarted} />
      <main>
        <Hero onGetStarted={onGetStarted} />
        <Marquee />
        <PhotoBand onGetStarted={onGetStarted} />
        <NotesDemo onGetStarted={onGetStarted} />
        <FeatureCards />
        <SectionUseCases />
        <Pricing onGetStarted={onGetStarted} />
        <FinalCTA onGetStarted={onGetStarted} />
      </main>
      <Footer onGetStarted={onGetStarted} />
    </div>
  );
}
