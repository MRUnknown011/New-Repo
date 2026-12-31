export default function MenuCard({ item }) {
  return (
    <article className="menu-card">
      <div className="menu-card__media">
        <img
          src={item.image}
          alt={item.alt}
          width="800"
          height="600"
          loading="lazy"
        />
        {item.badge && <span className="menu-card__badge">{item.badge}</span>}
      </div>

      <div className="menu-card__body">
        <div className="menu-card__top">
          <h3 className="menu-card__name">{item.name}</h3>
          <span className="menu-card__price" aria-label={`Price ${item.price} rupees`}>
            ₹{item.price}
          </span>
        </div>

        <p className="menu-card__desc">{item.description}</p>

        <div className="menu-card__footer">
          <span>{item.category}</span>
          {item.isPlaceholderPrice && (
            <span title="Editable placeholder price in src/data/menuData.js">
              Sample price*
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
