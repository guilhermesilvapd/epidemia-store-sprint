import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const precoFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.price);

  return (
    <div className="product-card">
      <div className="fit-tag">{product.category}</div>
      <div className="card-image-box">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-name">
        {product.title}
      </div>
      <div className="product-price">
        {precoFormatado}
      </div>
      {/* Aqui está a mágica da navegação para os detalhes: */}
      <Link to={`/product/${product.id}`} className="btn-hype">
        VER DETALHES ☣
      </Link>
    </div>
  );
}