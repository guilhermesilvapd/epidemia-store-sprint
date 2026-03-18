import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function ProductDetails() {
  const { id } = useParams(); // Pega o ID que veio no link do roteador
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Faz a chamada específica pro endpoint de UM produto
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => console.error("Erro ao buscar detalhes:", err));
  }, [id]);

  if (loading) {
    return (
      <section style={{ paddingTop: '120px', minHeight: '100vh', color: '#fff', fontFamily: 'monospace' }}>
        <h2>CARREGANDO INFORMAÇÕES CONFIDENCIAIS... ☣</h2>
      </section>
    );
  }

  if (!product) {
    return <section style={{ paddingTop: '120px', color: '#fff' }}>Produto não encontrado na base.</section>;
  }

  const precoFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.price);

  return (
    <section className="details-section">
      <div className="details-container">
        <div className="details-image-box">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="details-info">
          <span className="fit-tag" style={{ position: 'relative', top: 0, left: 0, display: 'inline-block', marginBottom: '15px' }}>
            {product.category}
          </span>
          <h1 className="details-title">{product.title}</h1>
          <p className="details-description">{product.description}</p>
          <div className="details-price">{precoFormatado}</div>
          <button className="btn-hype" style={{ width: '100%', padding: '15px', fontSize: '1rem' }}>
            ADICIONAR AO CARRINHO ☣
          </button>
          
          <Link to="/" className="back-link">
            &lt; VOLTAR AO CATÁLOGO
          </Link>
        </div>
      </div>
    </section>
  );
}