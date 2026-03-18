import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="epidemia-header">
      <Link to="/" className="epidemia-logo">
        <span style={{ fontSize: '1.8rem', marginRight: '10px' }}>☣</span> EPIDEMIA
      </Link>
      <nav className="nav-menu">
        <Link to="/" className="nav-item">CATÁLOGO</Link>
      </nav>
    </header>
  );
}