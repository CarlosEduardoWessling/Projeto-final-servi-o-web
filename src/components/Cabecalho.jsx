import { Link, NavLink } from 'react-router-dom';
export default function Cabecalho() {
  return <header className="site-header" id="inicio">
    <div className="container header-inner">
      <Link className="brand" to="/" aria-label="RotaCerta: página inicial">
        <span className="brand-mark" aria-hidden="true">↗</span>
        <span>rota<span className="brand-accent">certa</span><span className="brand-dot">.</span></span>
      </Link>
      <nav className="main-nav" aria-label="Menu principal">
        <NavLink to="/" end>Calculadora</NavLink>
        <NavLink to="/historico">Histórico</NavLink>
        <NavLink to="/sobre">Sobre</NavLink>
      </nav>
    </div>
  </header>;
}
