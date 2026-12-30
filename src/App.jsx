import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react';

const products = [
  {
    name: 'LYCOS',
    form: 'Capsule',
    group: 'Capsules',
    strength: 'Lycopene 10%',
    description: 'Lycopene with beta-carotene, vitamins, folic acid and selected minerals.',
    tone: 'coral',
    image: '/products/lycos-tomatoes.jpg',
  },
  {
    name: 'ZINCUM',
    form: 'Tablet',
    group: 'Tablets',
    strength: 'Zinc ascorbate 20 mg',
    description: 'Zinc ascorbate 20 mg tablet, as listed in the supplied product catalog.',
    tone: 'teal',
    image: '/products/zincum-blister.jpg',
  },
  {
    name: 'MAKFIN',
    form: 'Cream',
    group: 'Creams',
    strength: 'Terbinafine HCl 1% w/w',
    description: 'Topical cream containing terbinafine hydrochloride 1% w/w.',
    tone: 'rose',
    image: '/products/makfin-cream.jpg',
  },
  {
    name: 'BONICAL',
    form: 'Tablet',
    group: 'Tablets',
    strength: 'Calcium + D3',
    description: 'Calcium carbonate with vitamin D3, magnesium and zinc.',
    tone: 'green',
    image: '/products/bonical-tablets.jpg',
  },
  {
    name: 'OVASELL Plus',
    form: 'Tablet',
    group: 'Tablets',
    strength: 'Myo-inositol blend',
    description: 'Myo-inositol with L-methylfolate, vitamins D3 and B12, and N-acetyl cysteine.',
    tone: 'pink',
    image: '/products/ovassell-botanical.jpg',
  },
  {
    name: 'LIPOMAX',
    form: 'Tablet',
    group: 'Tablets',
    strength: 'Liposomal iron',
    description: 'Liposomal iron with vitamin C, vitamin B12 and folic acid.',
    tone: 'violet',
    image: '/products/lipomax-tablets.jpg',
  },
];

const filters = ['All products', 'Capsules', 'Tablets', 'Creams'];

function App() {
  const [activeFilter, setActiveFilter] = useState('All products');
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProducts = products.filter(
    (item) => activeFilter === 'All products' || item.group === activeFilter,
  );

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Mark Life Sciences home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">
            MARK<span>LIFE SCIENCES</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#products" onClick={closeMenu}>Products</a>
          <a href="#contact" onClick={closeMenu}>Get in touch</a>
        </nav>
        <a className="header-cta" href="#contact">
          Let&apos;s connect <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-image" role="img" aria-label="A scientist working carefully in a modern laboratory" />
          <div className="hero-wash" />
          <div className="hero-content">
            <p className="eyebrow"><span /> Life sciences, thoughtfully connected</p>
            <h1 id="hero-title">Better connected<br />to <em>care.</em></h1>
            <p className="hero-copy">
              We bring people, products and possibility together across the life sciences landscape.
            </p>
            <a className="button button-light" href="#products">
              Explore products <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-caption">
            <span>01 / 03</span>
            <span>Care starts with connection</span>
          </div>
          <a className="scroll-cue" href="#approach" aria-label="Scroll to our approach">
            <ArrowDown size={17} aria-hidden="true" />
          </a>
        </section>

        <section className="intro section-shell" id="approach">
          <div className="section-label"><span>01</span> Our approach</div>
          <div className="intro-copy">
            <h2>Good health moves forward when we move <em>together.</em></h2>
            <p>
              At Mark Life Sciences, we believe progress is built through considered choices and
              strong relationships. We connect the work behind healthcare with the people it is here to serve.
            </p>
            <a className="text-link" href="#products">
              Get to know us <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="intro-note">
            <span className="note-mark" aria-hidden="true">M.</span>
            <p>Curiosity in science.<br />Care in every connection.</p>
          </div>
        </section>

        <section className="products section-shell" id="products">
          <div className="products-heading">
            <div>
              <div className="section-label"><span>02</span> Our products</div>
              <h2>Care in every<br /><em>detail.</em></h2>
              <p className="products-intro">
                Explore some of our diverse range of PTC/OTC products, developed to deliver quality, reliability, and value while addressing the evolving needs of healthcare professionals and patients.
              </p>
            </div>
          </div>

          <div className="filter-row" role="group" aria-label="Filter products by form">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-button${activeFilter === filter ? ' is-active' : ''}`}
                type="button"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="product-grid" aria-live="polite">
            {visibleProducts.map((item, index) => {
              return (
                <article className="product-card" key={item.name}>
                  <div className={`product-stage tone-${item.tone}`}>
                    <div className="product-box" role="img" aria-label={`${item.name} ${item.form} packaging with a product-related illustration`}>
                      <span className="pack-brand">MARK<small>Life Sciences</small></span>
                      <span className="pack-name">{item.name}</span>
                      <span className="pack-form">{item.form}</span>
                      <span className="pack-strength">{item.strength}</span>
                      <img className="pack-photo" src={item.image} alt="" />
                      <span className="pack-band" />
                    </div>
                    <span className="product-index">0{index + 1}</span>
                  </div>
                  <div className="product-copy">
                    <div className="product-meta"><span>{item.form}</span><span>Composition</span></div>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <a className="product-link" href="#contact">
                      Product enquiry <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="statement" aria-label="Our commitment">
          <div className="statement-inner">
            <p className="eyebrow"><span /> The mark we want to make</p>
            <h2>Progress with<br /><em>purpose.</em></h2>
            <p className="statement-copy">
              Every partnership is a chance to listen closely, think clearly and make the next step count.
            </p>
            <a className="button button-dark" href="#contact">
              Start a conversation <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="statement-index">M / 2026</div>
        </section>

        <section className="contact section-shell" id="contact">
          <div className="section-label"><span>03</span> Get in touch</div>
          <div className="contact-main">
            <h2>Let&apos;s make<br />good things <em>happen.</em></h2>
            <p>Have a question or an idea to explore? We&apos;d be glad to hear from you.</p>
            <a className="contact-link" href="mailto:sales@marklifesciences.in">
              sales@marklifesciences.in <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </div>
          <div className="contact-aside">
            <span className="contact-orbit" aria-hidden="true"><span /></span>
            <p>Mark Life Sciences<br />Connecting care, thoughtfully.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#top">MARK <span>LIFE SCIENCES</span></a>
        <p>Thoughtful connections. Better possibilities.</p>
        <a href="#top" className="back-top">Back to top <ArrowUpRight size={15} aria-hidden="true" /></a>
        <span className="copyright">© {new Date().getFullYear()} Mark Life Sciences</span>
      </footer>
    </>
  );
}

export default App;