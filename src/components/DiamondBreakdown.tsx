import type { DiamondPack } from '../types';

export function DiamondBreakdown({ pack }: { pack: DiamondPack }) {
  return (
    <dl className="diamond-breakdown">
      <div className="diamond-total">
        <dt>Diamonds with first-time bonus</dt>
        <dd className="diamond-total-value">
          <img src="/assets/store/diamond-package.webp" width={38} height={38} alt="" aria-hidden="true" className="diamond-total-icon" />
          <span>{pack.totalDiamonds.toLocaleString('en-IN')}</span>
        </dd>
      </div>
      <div className="diamond-amount">
        <dt>Base Diamonds</dt>
        <dd>{pack.baseDiamonds.toLocaleString('en-IN')}</dd>
      </div>
      <div className="diamond-amount">
        <dt>First-time bonus</dt>
        <dd>+{pack.firstTimeBonus.toLocaleString('en-IN')}</dd>
      </div>
    </dl>
  );
}
