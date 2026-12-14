import { useState } from 'react';
import { CheckCircle2, Gamepad2, RefreshCw, UserRound } from 'lucide-react';
import type { VerifiedPlayer } from '../paymentTypes';
import { StoreLink } from './StoreLink';

function NavbarPlayerAvatar({ player }: { player: VerifiedPlayer }) {
  const [failed, setFailed] = useState(false);
  if (!player.headPic || failed) {
    return <span className="navbar-player-avatar" aria-hidden="true"><CheckCircle2 size={18} /></span>;
  }
  return <span className="navbar-player-avatar" aria-hidden="true">
    <img src={'/api/player-image?id=' + encodeURIComponent(player.headPic)} alt="" width={26} height={26}
      onError={() => setFailed(true)} />
  </span>;
}

interface NavbarProps {
  player: VerifiedPlayer | null;
  sessionStatus: 'loading' | 'ready' | 'error';
  onRetrySession: () => void;
  onVerifyPlayer: () => void;
  onNavigateHome?: () => void;
}

export function Navbar({ player, sessionStatus, onRetrySession, onVerifyPlayer, onNavigateHome }: NavbarProps) {
  return (
    <header className="store-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="store-shell navbar-inner">
        <StoreLink className="brand" href="/" onNavigate={onNavigateHome}>
          <span className="brand-mark"><Gamepad2 size={22} aria-hidden="true" /></span>
          <span>Free Fire <span className="brand-accent">Account Market</span></span>
        </StoreLink>
        {sessionStatus === 'loading' ? (
          <span className="player-button player-button-loading" role="status">
            <UserRound size={16} aria-hidden="true" />
            <span className="player-name-placeholder" aria-hidden="true" />
            <span className="sr-only">Checking player session</span>
          </span>
        ) : sessionStatus === 'error' ? (
          <button type="button" className="player-button" onClick={onRetrySession} aria-label="Retry checking player session">
            <RefreshCw size={16} aria-hidden="true" />
            <span className="navbar-player-name">Retry profile</span>
          </button>
        ) : (
          <button type="button" className="player-button" onClick={onVerifyPlayer}
            title={player?.nickname} aria-label={player ? `Verified player ${player.nickname}, open profile` : 'Verify your UID'}>
            {player ? <NavbarPlayerAvatar key={player.uid + ':' + (player.headPic ?? '')} player={player} /> : <UserRound size={16} aria-hidden="true" />}
            <span className="navbar-player-name">{player?.nickname ?? 'Verify your UID'}</span>
          </button>
        )}
      </div>
    </header>
  );
}
