import { useState } from 'react';
import { Gamepad2, ShieldUser } from 'lucide-react';
import { CategoryMeta } from '../types';

interface CategoryVisualProps {
  category: CategoryMeta;
  className?: string;
  decorative?: boolean;
}

export function CategoryVisual({
  category,
  className = 'aspect-square w-full',
  decorative = false,
}: CategoryVisualProps) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const imageUrl = category.imageUrl;

  if (!imageUrl || failedUrl === imageUrl) {
    const Icon = category.id === 'rare-accounts' ? ShieldUser : Gamepad2;
    return (
      <span className={`category-art-fallback ${className}`} role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : category.imageAlt} aria-hidden={decorative || undefined}>
        <Icon size={50} strokeWidth={1.3} aria-hidden="true" />
      </span>
    );
  }

  return (
    <span className={`category-visual ${className}`}>
      <img src={imageUrl} alt={decorative ? '' : category.imageAlt} width="900" height="900"
        loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailedUrl(imageUrl)} />
    </span>
  );
}
