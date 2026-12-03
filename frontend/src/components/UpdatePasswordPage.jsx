import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Loader2, Lock } from 'lucide-react';
import { apiFetch } from '../lib/api.js';

/**
 * Page ouverte depuis l'e-mail. Le jeton ne vit que dans l'URL, il est consommé
 * une seule fois ; la session est ensuite déjà ouverte.
 */
export default function UpdatePasswordPage() {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!token) return setError('Lien incomplet : rouvrez le lien reçu par e-mail.');
    if (password.length < 6) return setError('Le mot de passe doit faire au moins 6 caractères.');
    if (password !== confirm) return setError('Les deux mots de passe ne sont pas identiques.');

    setBusy(true);
    const { error: err } = await apiFetch('/api/auth', {
      body: { action: 'update-password', token, password },
      requireAuth: false,
    });
    setBusy(false);
    if (err) return setError(err.message);

    // Le cookie de session est déjà posé : un rechargement repart de la session neuve.
    window.location.replace('/');
  };

  return (
    <div className="auth2-page">
      <div className="auth2-card slide-up" style={{ gridTemplateColumns: '1fr' }}>
        <div className="auth2-right">
          <button type="button" className="auth2-back" onClick={() => navigate('/')}>
            <ArrowLeft size={14} strokeWidth={2.4} /> Retour
          </button>

          <h1 className="auth2-title">Nouveau mot de passe.</h1>
          <p className="auth2-subtitle">
            Choisissez-le long plutôt que compliqué : 6 caractères minimum, et toutes vos sessions ouvertes
            seront fermées.
          </p>

          {!token && <div className="auth2-error">Lien incomplet : rouvrez le lien reçu par e-mail.</div>}
          {error && <div className="auth2-error">{error}</div>}

          <form className="auth2-form" onSubmit={submit}>
            <label className="auth2-field">
              <span className="auth2-label">Nouveau mot de passe</span>
              <div className="auth2-input-wrap">
                <Lock size={16} className="auth2-input-icon" />
                <input
                  type={showPw ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button type="button" className="auth2-eye" onClick={() => setShowPw((v) => !v)} tabIndex={-1}>
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </label>

            <label className="auth2-field">
              <span className="auth2-label">Confirmer le mot de passe</span>
              <div className="auth2-input-wrap">
                <Lock size={16} className="auth2-input-icon" />
                <input
                  type={showPw ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  placeholder="••••••••"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                />
              </div>
            </label>

            <button type="submit" className="auth2-submit" disabled={busy || !token}>
              {busy ? <Loader2 size={16} className="spin" /> : null}
              {busy ? 'Enregistrement…' : 'Enregistrer et entrer'}
              {!busy && <ArrowRight size={16} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
