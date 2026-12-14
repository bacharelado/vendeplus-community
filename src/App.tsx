const categories = [
  "Eletrônicos",
  "Casa",
  "Moda",
  "Veículos",
  "Imóveis",
  "Outros",
];

export default function App() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="VENDE+ início">
          <span className="brand-mark">V+</span>
          <span>VENDE<span className="brand-plus">+</span></span>
        </a>
        <a className="seller-link" href="#publicar">Quero vender</a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <p className="eyebrow">MARKETPLACE LOCAL</p>
        <h1 id="hero-title">O que você procura está <span>mais perto.</span></h1>
        <p className="hero-copy">
          Encontre produtos na sua cidade. Anuncie o que você não usa mais.
          Negocie diretamente com quem compra e vende.
        </p>
        <form className="search-form" role="search" onSubmit={(event) => event.preventDefault()}>
          <label className="sr-only" htmlFor="search">O que você está procurando?</label>
          <input id="search" type="search" placeholder="O que você está procurando?" />
          <button type="submit">Buscar</button>
        </form>
        <p className="search-note">Simples assim. Sem cadastro para explorar anúncios.</p>
      </section>

      <section className="category-section" aria-labelledby="categories-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE</p>
            <h2 id="categories-title">Encontre por categoria</h2>
          </div>
        </div>
        <div className="category-list">
          {categories.map((category) => (
            <button className="category-chip" key={category} type="button" disabled>
              {category}
            </button>
          ))}
        </div>
        <p className="coming-soon">As categorias serão conectadas ao catálogo na próxima etapa.</p>
      </section>

      <section className="seller-panel" id="publicar">
        <div>
          <p className="eyebrow">PARA QUEM VENDE</p>
          <h2>Seu próximo comprador pode estar aqui.</h2>
          <p>Prepare seu anúncio e alcance pessoas da sua cidade.</p>
        </div>
        <span className="seller-panel-mark" aria-hidden="true">↗</span>
        <button type="button" disabled>Publicação em preparação</button>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="/">
          <span className="brand-mark">V+</span>
          <span>VENDE<span className="brand-plus">+</span></span>
        </a>
        <p>Compre e venda na sua cidade.</p>
      </footer>
    </main>
  );
}