import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Busca as categorias para montar o menu de filtros
    fetch('https://fakestoreapi.com/products/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error("Erro nas categorias:", err));

    // 2. Busca todos os produtos para a vitrine
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => console.error("Erro nos produtos:", err));
  }, []);

  // Lógica de filtro tática: se tiver categoria selecionada, mostra só ela. Se não, mostra tudo.
  const filteredProducts = selectedCategory 
    ? products.filter(p => p.category === selectedCategory)
    : products;

  return (
    <section id="produtos" style={{ paddingTop: '120px' }}>
      <h2 className="section-title">CATÁLOGO // EPIDEMIA</h2>
      
      {/* MENU DE FILTROS */}
      <div className="filter-menu">
        <button 
          className={`filter-btn ${selectedCategory === '' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('')}
        >
          TODOS OS DROPS
        </button>
        {categories.map(cat => (
          <button 
            key={cat}
            className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ color: '#fff', fontFamily: 'monospace' }}>CARREGANDO DADOS DA API... ☣</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}