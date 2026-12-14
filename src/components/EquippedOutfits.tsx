import { useState } from 'react';

export function EquippedOutfits({ items }: { items?: string[] }) {
  const [loaded, setLoaded] = useState<string[]>([]);

  if (!items?.length) return null;

  return (
    <section className="equipped-outfits" hidden={loaded.length === 0}>
      <h3>Equipped outfits</h3>
      <ul className="equipped-outfits-grid">
        {items.map((id, index) => (
          <li className="uid-outfit-item" key={id} hidden={!loaded.includes(id)}>
            <img src={'/api/player-image?id=' + encodeURIComponent(id)} alt={`Equipped item ${index + 1}`}
              decoding="async"
              onLoad={() => setLoaded(previous => previous.includes(id) ? previous : [...previous, id])}
              onError={() => setLoaded(previous => previous.includes(id) ? previous.filter(item => item !== id) : previous)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
