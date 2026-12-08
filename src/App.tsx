import { useState } from "react";

const products = [
  {
    name: "The garden burger",
    description: "Crisp greens, smoky sauce, toasted brioche.",
    price: "$12.50",
    badge: "Plant-based",
    tone: "sage",
    image: "/assets/874e1.png",
  },
  {
    name: "Burrata & basil pizza",
    description: "Slow tomato sauce, creamy burrata, fresh basil.",
    price: "$16.00",
    badge: "House favorite",
    tone: "sky",
    image: "/assets/4f3f8.png",
  },
  {
    name: "Pistachio daydream",
    description: "Two scoops of small-batch pistachio goodness.",
    price: "$6.50",
    badge: "Small batch",
    tone: "peach",
    image: "/assets/043f4.png",
  },
  {
    name: "Sunday morning bun",
    description: "A golden cinnamon swirl, baked every morning.",
    price: "$4.50",
    badge: "Freshly baked",
    tone: "sage",
    image: "/assets/e0854.png",
  },
];

const navItems = ["Menu", "Offers", "Our Story", "Locations", "Contact"];

function Button({
  children,
  tone = "primary",
  onClick,
  wide = false,
}: {
  children: React.ReactNode;
  tone?: "primary" | "light" | "dark";
  onClick?: () => void;
  wide?: boolean;
}) {
  return (
    <button className={`button button--${tone}${wide ? " button--wide" : ""}`} onClick={onClick}>
      {children}
    </button>
  );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  return (
    <article className="product-card">
      <img src={product.image} alt="" />
      <div className="product-card__body">
        <span className={`badge badge--${product.tone}`}>{product.badge}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-card__footer">
          <span>{product.price}</span>
          <Button tone="dark">Add&nbsp; +</Button>
        </div>
      </div>
    </article>
  );
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <header className="navigation" id="top">
        <button className="wordmark" onClick={() => scrollTo("top")}>
          gather &amp; grain
        </button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button key={item} onClick={() => scrollTo(item.toLowerCase().replace(" ", "-"))}>
              {item}
            </button>
          ))}
        </nav>
        <div className="navigation__actions">
          <button className="mobile-order" onClick={() => scrollTo("menu")}>
            Order ↗
          </button>
          <Button tone="dark" onClick={() => scrollTo("menu")}>
            Order online&nbsp; ↗
          </Button>
          <button className="menu-toggle" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-menu" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setMenuOpen(false);
                  scrollTo(item.toLowerCase().replace(" ", "-"));
                }}
              >
                {item}
              </button>
            ))}
          </nav>
        )}
      </header>

      <section className="hero">
        <div className="hero__split">
          <div className="hero__message">
            <p className="eyebrow">YOUR TABLE. YOUR PEOPLE.</p>
            <h1>Good food.<br />Better together.</h1>
            <p className="body-copy">From your first coffee to that last slice. Fresh favorites, small indulgences, and a seat for everyone.</p>
            <div className="hero__actions">
              <Button onClick={() => scrollTo("menu")} wide>Explore the menu&nbsp; ↗</Button>
              <Button tone="light" onClick={() => scrollTo("locations")} wide>Find your local&nbsp; ↗</Button>
            </div>
            <p className="eyebrow">Made fresh daily. Served with a warm welcome.</p>
          </div>
          <img className="hero__image" src="/assets/d85be.png" alt="" />
        </div>
        <div className="detail-line">
          <span>BURGERS&nbsp; / &nbsp;PIZZA&nbsp; / &nbsp;SCOOPS&nbsp; / &nbsp;COFFEE</span>
          <span>A little something for every kind of day.</span>
        </div>
      </section>

      <section className="categories" id="offers">
        <h2>What are you craving?</h2>
        <div className="category-grid">
          {[
            ["Ice cream", "peach"],
            ["Burgers", "sage"],
            ["Pizza", "beige"],
            ["Café & bakery", "sky"],
          ].map(([label, tone]) => (
            <button className={`category category--${tone}`} key={label}>
              <span>{label}</span><span>↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="featured" id="menu">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE EVERYDAY FAVORITES</p>
            <h2>Made to make your day.</h2>
          </div>
          <Button tone="light" wide>View full menu&nbsp; ↗</Button>
        </div>
        <div className="product-grid">
          {products.map((product) => <ProductCard product={product} key={product.name} />)}
        </div>
        <p className="eyebrow beige-text">A little sweet. A little savory. Always made with care.</p>
      </section>

      <section className="seasonal">
        <div className="split split--seasonal">
          <img src="/assets/043f4.png" alt="" />
          <div className="stack">
            <p className="eyebrow sky-text">SMALL BATCH. BIG SUMMER ENERGY.</p>
            <h2>Your new pistachio obsession.</h2>
            <p className="body-copy">Meet the season’s sweetest little ritual. Creamy pistachio scoops, toasted nuts, and a whole lot of happiness.</p>
            <Button wide>Try the seasonal scoop&nbsp; ↗</Button>
            <p className="eyebrow sky-text">From $6.50 • Available for a limited time</p>
          </div>
        </div>
      </section>

      <section className="locations" id="locations">
        <div className="section-heading location-heading">
          <div>
            <p className="eyebrow olive-text">JUST AROUND THE CORNER</p>
            <h2>Find your neighborhood table.</h2>
          </div>
          <div className="search">
            <label><small>Find a Gather &amp; Grain</small><span>City or ZIP code</span></label>
            <Button tone="dark" wide>Search&nbsp; ↗</Button>
          </div>
        </div>
        <div className="map-store">
          <div className="map">
            <p className="eyebrow olive-text">EXPLORE BROOKSIDE</p>
            <div className="map__streets">
              <div>NORTH PARK&nbsp;&nbsp; / &nbsp;&nbsp;MARKET STREET</div>
              <div className="map__marker">●&nbsp;&nbsp; Gather &amp; Grain — Market Street</div>
              <div>GARDEN LANE&nbsp;&nbsp; / &nbsp;&nbsp;RIVER WALK</div>
            </div>
            <p className="eyebrow olive-text">Map preview • Market Street, Brookside</p>
          </div>
          <div className="store">
            <p className="eyebrow">YOUR LOCAL GATHERING SPOT</p>
            <h2>Market Street</h2>
            <p className="body-copy">123 Market Street<br />Brookside, CA 90000</p>
            <p className="eyebrow">Mon–Fri&nbsp; 7am–9pm<br />Sat–Sun&nbsp; 8am–10pm</p>
            <Button wide>Get directions&nbsp; ↗</Button>
          </div>
        </div>
      </section>

      <section className="story" id="our-story">
        <img src="/assets/62ec4.png" alt="" />
        <div className="stack">
          <p className="eyebrow">A PLACE TO COME TOGETHER</p>
          <h2>Good company.<br />Honest ingredients.</h2>
          <p className="body-copy">We believe the best moments happen around a table. A catch-up over coffee. A pizza shared with friends. An ice cream that makes an ordinary day feel special.</p>
          <p className="body-copy">Thoughtful ingredients, food made with care, and a seat for everyone. That’s the Gather &amp; Grain way.</p>
          <Button tone="light" wide>Our story&nbsp; ↗</Button>
        </div>
      </section>

      <section className="newsletter" id="contact">
        <div className="newsletter__intro">
          <p className="eyebrow">A LITTLE GOODNESS IN YOUR INBOX</p>
          <h2>Let’s stay in good company.</h2>
          <p className="body-copy">New flavors, local happenings, and lovely little offers.</p>
        </div>
        <div className="newsletter__form">
          <div className="email-row">
            <label><small>Email address</small><span>you@example.com</span></label>
            <Button tone="dark" wide>Sign me up&nbsp; ↗</Button>
          </div>
          <p className="eyebrow">By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.</p>
          <p className="eyebrow">Instagram ↗&nbsp;&nbsp;&nbsp; Facebook ↗&nbsp;&nbsp;&nbsp; TikTok ↗</p>
        </div>
      </section>

      <footer>
        <div className="footer-columns">
          <div className="footer-brand"><button className="wordmark" onClick={() => scrollTo("top")}>gather &amp; grain</button><p className="eyebrow beige-text">Good food. Better together.</p></div>
          <div><p className="eyebrow">EXPLORE</p>{navItems.slice(0, 4).map((item) => <button key={item}>{item}</button>)}</div>
          <div><p className="eyebrow">VISIT US</p><button>123 Market Street</button><button>Brookside, CA 90000</button><span>Mon–Fri 7am–9pm</span><span>Sat–Sun 8am–10pm</span></div>
          <div><p className="eyebrow">SAY HELLO</p><button>hello@gatherandgrain.example</button><span>(555) 010-2020</span><span>Instagram ↗&nbsp; Facebook ↗</span><span>TikTok ↗</span></div>
        </div>
        <div className="legal"><span>© 2026 Gather &amp; Grain. All rights reserved.</span><span>Privacy Policy&nbsp;&nbsp;&nbsp; Terms &amp; Conditions&nbsp;&nbsp;&nbsp; Accessibility</span></div>
      </footer>
    </main>
  );
}
