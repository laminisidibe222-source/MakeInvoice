import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Loader2, Mail } from 'lucide-react';
import { apiFetch } from '../lib/api.js';

/**
 * « Mot de passe oublié ». La réponse ne dit jamais si l'adresse existe.
 */
export default function ForgotPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const trimmed = email.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(trimmed)) return setError('Adresse e-mail invalide.');

    setBusy(true);
    const { error: err } = await apiFetch('/api/auth', {
      body: { action: 'reset', email: trimmed },
      requireAuth: false,
    });
    setBusy(false);
    if (err) return setError(err.message);
    setSent(true);
  };

  return (
    <div className="auth2-page">
      <div className="auth2-card slide-up" style={{ gridTemplateColumns: '1fr' }}>
        <div className="auth2-right">
          <button type="button" className="auth2-back" onClick={() => navigate('/')}>
            <ArrowLeft size={14} strokeWidth={2.4} /> Retour
          </button>

          <h1 className="auth2-title">{sent ? 'Vérifiez votre boîte.' : 'Mot de passe oublié ?'}</h1>
          <p className="auth2-subtitle">
            {sent
              ? 'Si un compte existe pour cette adresse, un lien vient de partir. Il ne sert qu’une fois et expire dans 60 minutes.'
              : 'Entrez l’adresse de votre compte : nous vous envoyons un lien pour en choisir un nouveau.'}
          </p>

          {error && <div className="auth2-error">{error}</div>}

          {sent ? (
            <div className="mi-recover-note">
              Rien après deux minutes ? Regardez les indésirables, puis l’orthographe de{' '}
              <strong>{email.trim().toLowerCase()}</strong>.
              <button type="button" className="auth2-toggle" onClick={() => setSent(false)}>
                Utiliser une autre adresse
              </button>
            </div>
          ) : (
            <form className="auth2-form" onSubmit={submit}>
              <label className="auth2-field">
                <span className="auth2-label">Email</span>
                <div className="auth2-input-wrap">
                  <Mail size={16} className="auth2-input-icon" />
                  <input
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="vous@exemple.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </label>

              <button type="submit" className="auth2-submit" disabled={busy}>
                {busy ? <Loader2 size={16} className="spin" /> : null}
                {busy ? 'Envoi…' : 'Recevoir le lien'}
                {!busy && <ArrowRight size={16} />}
              </button>
            </form>
          )}

          <p className="auth2-toggle" style={{ textAlign: 'center', marginTop: 18 }}>
            <Link to="/">← Revenir à la connexion</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
