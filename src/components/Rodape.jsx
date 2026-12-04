import { Link } from 'react-router-dom';
export default function Rodape() {
  return <footer className="site-footer"><div className="container footer-inner">
    <div>
      <Link className="brand footer-brand" to="/"><span className="brand-mark" aria-hidden="true">↗</span><span>rota<span className="brand-accent">certa</span><span className="brand-dot">.</span></span></Link>
      <p>Planeje os gastos da sua próxima viagem de forma simples.</p>
    </div>
    <div className="footer-links">
      <a href="https://carloseduardowessling.github.io/Projeto-Incremental-PW/" target="_blank" rel="noopener noreferrer">Meu site pessoal ↗</a>
      <span>Projeto final de Programação Web · Carlos Eduardo Wessling</span>
    </div>
  </div></footer>;
}
