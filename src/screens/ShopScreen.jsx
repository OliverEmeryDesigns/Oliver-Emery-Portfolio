import ScreenHeader from '../components/ScreenHeader';
import { SHOP_PRODUCTS } from '../data/shop';

function formatPrice(pounds) {
  return pounds % 1 === 0 ? `£${pounds}` : `£${pounds.toFixed(2)}`;
}

export default function ShopScreen({ goBack, showBack }) {
  return (
    <div className="screen shop-screen">
      <ScreenHeader title="Replacement parts" onBack={goBack} showBack={showBack} />
      <div className="content shop-intro">
        <p className="eyebrow">Amazon Stack</p>
        <h2>Order a module</h2>
        <p className="lead">User-replaceable parts for the modular speaker.</p>
      </div>
      <div className="shop-list">
        {SHOP_PRODUCTS.map((product) => (
          <article key={product.id} className="shop-card">
            <div className="shop-card__image-wrap">
              <img src={product.image} alt={product.shortName} className="shop-card__image" />
            </div>
            <div className="shop-card__body">
              <h3 className="shop-card__title">{product.shortName}</h3>
              <p className="shop-card__desc">{product.description}</p>
              <div className="shop-card__footer">
                <p className="shop-card__price">{formatPrice(product.price)}</p>
                <button type="button" className="shop-card__buy">
                  Buy
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
