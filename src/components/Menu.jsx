import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { menuCategories, menuItems } from '../data/menuData.js';
import MenuCard from './MenuCard.jsx';

export function FeaturedMenuPreview() {
  const featured = useMemo(() => menuItems.filter((item) => item.featured).slice(0, 4), []);

  return (
    <section className="section" aria-labelledby="featured-menu-heading">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">Signature Picks</span>
          <h2 id="featured-menu-heading">Featured on the Menu</h2>
          <p className="section-subtitle">
            A quick taste of the café favourites loved across both our Baramati and Indapur tables.
          </p>
        </div>

        <div className="menu-grid menu-grid--preview">
          {featured.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        <div className="text-center mt-4">
          <Link to="/menu" className="btn btn-outline-gold">
            Browse Full Menu
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Menu({ showHeading = true }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return menuItems;
    return menuItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="section section--alt" aria-label="Full café menu">
      <div className="container">
        {showHeading ? (
          <div className="section-header section-header--center">
            <span className="eyebrow">Crafted Daily</span>
            <h2>Our Menu</h2>
            <p className="section-subtitle">
              Explore espresso classics, warm teas, refreshing cold beverages, crisp snacks, hearty
              fast food, and warm desserts.
            </p>
            <span className="menu-note">
              <Info size={14} aria-hidden="true" />
              *Displayed prices are sample placeholders — update in <code>src/data/menuData.js</code>
            </span>
          </div>
        ) : (
          <div className="text-center" style={{ marginBottom: '1.8rem' }}>
            <span className="menu-note" style={{ marginTop: 0 }}>
              <Info size={14} aria-hidden="true" />
              *Displayed prices are sample placeholders — update in <code>src/data/menuData.js</code>
            </span>
          </div>
        )}

        <div className="filter-tabs" role="tablist" aria-label="Filter menu by category">
          {menuCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-tab ${isActive ? 'filter-tab--active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="menu-grid" role="tabpanel" aria-live="polite">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
