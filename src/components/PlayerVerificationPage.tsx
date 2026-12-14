import { useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, LoaderCircle, ScanLine, Search } from 'lucide-react';
import type { VerifiedPlayer } from '../paymentTypes';
import { EquippedOutfits } from './EquippedOutfits';
import { verifyPlayer } from '../utils/paymentApi';
import { isPlayerUid, wrongUidMessage } from '../utils/playerUid';

function IndiaServer() {
  return (
    <span className="shop-player-region">
      <img src="/assets/store/flag-in.png" width={12} height={9} alt="" />
      Free Fire India server
    </span>
  );
}

function PlayerAvatar({ player }: { player: VerifiedPlayer }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="shop-player-avatar" aria-hidden="true">
      {player.headPic && !failed
        ? <img src={'/api/player-image?id=' + encodeURIComponent(player.headPic)} alt="" onError={() => setFailed(true)} />
        : Array.from(player.nickname)[0]?.toUpperCase()}
    </span>
  );
}

interface Props {
  player: VerifiedPlayer | null;
  sessionStatus: 'loading' | 'ready' | 'error';
  onRetrySession: () => void;
  onVerified: (player: VerifiedPlayer) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function PlayerVerificationPage({ player, sessionStatus, onRetrySession, onVerified, onContinue, onBack }: Props) {
  const request = useRef<AbortController | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [editing, setEditing] = useState(false);
  const [uid, setUid] = useState('');
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState('');
  const confirmedPlayer = !editing && sessionStatus === 'ready' ? player : null;

  useLayoutEffect(() => () => request.current?.abort(), []);

  useLayoutEffect(() => {
    if (confirmedPlayer) window.scrollTo({ top: 0, behavior: 'instant' });
    heading.current?.focus({ preventScroll: true });
  }, [confirmedPlayer]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = uid.trim();
    if (!isPlayerUid(value)) {
      setError(wrongUidMessage);
      input.current?.focus({ preventScroll: true });
      return;
    }
    if (request.current) return;
    input.current?.blur();
    const controller = new AbortController();
    request.current = controller;
    setChecking(true);
    setError('');
    try {
      const result = await verifyPlayer(value, controller.signal);
      if (controller.signal.aborted) return;
      setEditing(false);
      onVerified(result.player);
    } catch (cause) {
      if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : 'Unable to find this player.');
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setChecking(false);
    }
  }

  function useAnotherUid() {
    setUid('');
    setError('');
    setEditing(true);
  }

  return (
    <main id="main-content" className="store-shell uid-page">
      <button className="checkout-back uid-page-back" type="button" onClick={onBack}>
        <ArrowLeft size={17} aria-hidden="true" /> Back to home
      </button>
      <div className="uid-page-panel" data-verified={Boolean(confirmedPlayer)}>
        <div className="uid-page-content">
          <header className="shop-player-header">
            <h1 ref={heading} tabIndex={-1}>{confirmedPlayer ? 'UID verified' : 'Verify your UID'}</h1>
            <p>{confirmedPlayer ? 'Check the player details below to continue.' : 'Enter your Free Fire UID'}</p>
          </header>

          {sessionStatus === 'loading' ? (
            <p className="shop-player-body uid-page-status" role="status">
              <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> Checking your player session…
            </p>
          ) : sessionStatus === 'error' ? (
            <div className="shop-player-body">
              <p className="checkout-error" role="alert">We couldn’t check your player session. Please try again.</p>
              <button className="store-button store-button-primary w-full" type="button" onClick={onRetrySession}>Try again</button>
            </div>
          ) : confirmedPlayer ? (
            <div className="shop-player-body uid-result-body">
              <div className="uid-result-identity">
                <div className="shop-player-card">
                  <PlayerAvatar key={confirmedPlayer.uid + ':' + (confirmedPlayer.headPic ?? '')} player={confirmedPlayer} />
                  <div className="min-w-0">
                    <p className="shop-player-name">{confirmedPlayer.nickname}</p>
                    <p className="shop-player-uid">UID {confirmedPlayer.uid} · Level {confirmedPlayer.level}</p>
                    <IndiaServer />
                  </div>
                </div>
                <dl className="shop-player-facts">
                  <div><dt>Likes</dt><dd>{confirmedPlayer.likes?.toLocaleString('en-IN') ?? '—'}</dd></div>
                  <div><dt>Guild</dt><dd>{confirmedPlayer.clan || 'Not available'}</dd></div>
                </dl>
              </div>
              <div className="uid-result-details">
                <section className="shop-player-details">
                  <h2>Player signature</h2>
                  <p className="shop-player-signature">{confirmedPlayer.signature || 'No signature available'}</p>
                </section>
                <EquippedOutfits key={confirmedPlayer.uid + ':' + confirmedPlayer.clothes?.join(',')} items={confirmedPlayer.clothes} />
              </div>
              <div className="uid-result-actions">
                <button className="store-button store-button-primary w-full" type="button" onClick={onContinue}>
                  Continue <ArrowRight size={17} aria-hidden="true" />
                </button>
                <button className="shop-player-change" type="button" onClick={useAnotherUid}>Use another UID</button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="shop-player-body">
              <div className="shop-player-field">
                <div className="shop-player-field-heading">
                  <label htmlFor="verify-uid">Player UID</label>
                  <IndiaServer />
                </div>
                <div className="shop-player-input">
                  <Search size={17} aria-hidden="true" />
                  <input className="checkout-input" id="verify-uid" ref={input} inputMode="numeric" autoComplete="off"
                    maxLength={15} placeholder="Enter your UID" value={uid} readOnly={checking}
                    enterKeyHint="go" aria-invalid={Boolean(error)} aria-describedby={error ? 'uid-error' : 'uid-hint'}
                    onChange={event => { setUid(event.target.value); setError(''); }} />
                </div>
                <p id="uid-hint" className="shop-player-hint">Find your UID on your in-game profile.</p>
              </div>
              {error && <p id="uid-error" className="checkout-error" role="alert">{error}</p>}
              <p className="sr-only" role="status">{checking ? 'Verifying your UID…' : ''}</p>
              <button className="store-button store-button-primary w-full uid-verify-button" disabled={checking}
                data-checking={checking || undefined} type="submit">
                {checking ? (
                  <>
                    <span className="uid-verify-scan" aria-hidden="true"><ScanLine size={22} /></span>
                    <span className="uid-verify-copy">
                      <strong>Verifying your UID…</strong>
                      <span>{uid}</span>
                    </span>
                    <span className="uid-verify-progress" aria-hidden="true" />
                  </>
                ) : (
                  <>Verify UID <ArrowRight size={17} aria-hidden="true" /></>
                )}
              </button>
            </form>
          )}
        </div>
        {!confirmedPlayer && <div className="uid-page-art" aria-hidden="true" />}
      </div>
    </main>
  );
}
