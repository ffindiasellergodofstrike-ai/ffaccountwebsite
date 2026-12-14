import {
  ArrowDown, ArrowRight, ArrowUpRight, Gamepad2,
} from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { CategoryId } from '../types';
import { CategoryVisual } from './CategoryVisual';
import { StoreLink } from './StoreLink';

interface HomeViewProps {
  onSelectCategory?: (categoryId: CategoryId) => void;
}

const categoryArtClass: Partial<Record<CategoryId, string>> = {
  passes: 'home-pass-art',
  'rare-accounts': 'home-account-art',
};

export function HomeView({ onSelectCategory }: HomeViewProps) {

  return (
    <main id="main-content" className="pb-16">
      <div className="store-shell">
        <section className="home-hero" aria-labelledby="home-title">
          <img
            className="home-hero-art"
            src="/assets/store/hero-1280.webp"
            srcSet="/assets/store/hero-760.webp 760w, /assets/store/hero-1280.webp 1280w, /assets/store/hero.webp 1840w"
            sizes="(max-width: 680px) calc(100vw - 30px), (max-width: 1360px) calc(100vw - 48px), 1280px"
            alt=""
            fetchPriority="high"
            width="1840"
            height="799"
          />
          <div className="home-hero-content">
            <p className="hero-kicker"><Gamepad2 size={16} aria-hidden="true" /> India server</p>
            <h1 id="home-title">Free Fire<br /><span>Accounts</span></h1>
            <p className="home-hero-copy">
              Compare levels, prices and inventory screenshots. Ask the seller to confirm availability before you buy.
            </p>
            <div className="hero-actions">
              <StoreLink className="store-button store-button-primary" href="/shop/rare-accounts"
                onNavigate={onSelectCategory && (() => onSelectCategory('rare-accounts'))}>
                <span>Browse accounts</span>
                <ArrowRight size={16} aria-hidden="true" />
              </StoreLink>
              <a className="store-button hero-category-link" href="#categories">
                Browse categories <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="categories" className="home-section" aria-labelledby="category-title">
          <div className="section-title">
            <h2 id="category-title">Shop by category</h2>
            <p>Free Fire items for every loadout.</p>
          </div>
          <div className="home-category-grid">
            {CATEGORIES.slice().sort((a,b) => Number(b.id === "rare-accounts") - Number(a.id === "rare-accounts")).map((category) => {
              const { id } = category;
              return (
                <StoreLink key={id} className="home-category group" href={`/shop/${id}`}
                  onNavigate={onSelectCategory && (() => onSelectCategory(id))}>
                  <CategoryVisual
                    category={category}
                    className={`home-category-art ${categoryArtClass[id] ?? ''}`}
                    decorative
                  />
                  <span className="home-category-copy">
                    <span><strong>{category.shortLabel}</strong><small>{category.tagline}</small></span>
                    <span className="category-arrow"><ArrowUpRight size={18} aria-hidden="true" /></span>
                  </span>
                </StoreLink>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
