import './App.css'

const images = {
  logo:
    'https://static.wixstatic.com/media/da95f5_eea71052d89c4a00805410863f9968bc~mv2.png/v1/fill/w_428,h_295,al_c,q_85,enc_avif,quality_auto/logo2.png',
  hero:
    'https://static.wixstatic.com/media/da95f5_6be3f9ab10104556b2f5cf30c92e5793~mv2.png/v1/fill/w_980,h_980,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/02d4af08-90ce-44f4-a318-2bcb3387c6f8.png',
  basket:
    'https://static.wixstatic.com/media/84ecee6563b746d8871ed40c48bbacaf.jpg/v1/crop/x_396,y_90,w_1100,h_1100/fill/w_653,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Dim%20Sum%20Basket.jpg',
  ogXlb:
    'https://static.wixstatic.com/media/da95f5_3be646d8005e4e23bbf536a4e2f68875~mv2.png/v1/fill/w_980,h_980,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/07b80375-8029-4943-9639-d48fc9d124ab_edited.png',
  crabXlb:
    'https://static.wixstatic.com/media/da95f5_afd97959c6d0434f99189b2eb6f12c0a~mv2.png/v1/fill/w_980,h_980,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/d0c8a2f3-f556-4a89-94a7-c4fad1999096_edited.png',
  shrimpXlb:
    'https://static.wixstatic.com/media/da95f5_3d322fb2b549429cbb81a387d30d5e3a~mv2.png/v1/fill/w_980,h_980,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/76befe9a-6ae8-44d2-9441-ff1100d80762_edited.png',
  chocolateXlb:
    'https://static.wixstatic.com/media/da95f5_bf663a86cb0a47ffa3d24f1bed9101ff~mv2.png/v1/fill/w_980,h_980,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/5340b1fe-6be3-4afb-99a5-e9990d74612f_edited.png',
  social:
    'https://static.wixstatic.com/media/da95f5_bb873dc04a91495a90d9f1ab13fe5583f000.jpg/v1/fill/w_640,h_360,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/da95f5_bb873dc04a91495a90d9f1ab13fe5583f000.jpg',
}

const menuPreview = [
  {
    category: 'Small Plates',
    items: [
      ['Pork Belly Buns (2)', '7.5'],
      ['Scallion Pancake', '5'],
      ['Crab Rangoon', '(6) 5.5 / (15) 10.5'],
      ['Szechuan Wontons', '8'],
    ],
  },
  {
    category: 'Handmade Dumplings',
    items: [
      ['Pork & Napa (7)', '9'],
      ['Chicken & Cabbage (8)', '9'],
      ['Beef Dumplings (7)', '10.5'],
      ['House Dumplings (7)', '9.5'],
    ],
  },
  {
    category: 'Main Dishes',
    items: [
      ['Dan Dan Noodle', '14'],
      ['Spicy Beef Noodle', '16'],
      ['Orange Chicken', '15'],
      ['Singapore Vermicelli', '16'],
    ],
  },
]

const xlbItems = [
  ['OG XLB', images.ogXlb],
  ['Crab & Pork XLB', images.crabXlb],
  ['Shrimp XLB', images.shrimpXlb],
  ['Chocolate XLB', images.chocolateXlb],
]

const locations = [
  {
    city: 'Rochester',
    address: '410 Jefferson Rd, Rochester, NY 14623',
    hours: 'Sun.-Thu. 11am-9pm / Fri. & Sat. 11am-10pm',
    phone: '585-413-0353',
    map: 'https://maps.app.goo.gl/A6dwspdKZPEyNBew6',
  },
  {
    city: 'Buffalo',
    address: '1400 Niagara Falls Blvd, Tonawanda, NY 14150',
    hours: 'Sun.-Thu. 11am-9pm / Fri. & Sat. 11am-10pm',
    phone: '716-259-8657',
    map: 'https://maps.app.goo.gl/4FQVqbVvwMrkppQP8',
  },
]

const tickerItems = [
  'Handmade Daily',
  'Soup Dumplings',
  'Big Flavor',
  'Rochester',
  'Buffalo',
  'Comfort Food',
]

const siteUrl = 'https://www.ogdumplinghouseny.com'

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="OG Dumpling House home">
          <img src={images.logo} alt="OG Dumpling House" />
        </a>
        <nav className="main-nav" aria-label="Primary navigation">
          <a href={`${siteUrl}/menu`}>Menu</a>
          <a href="#story">Our Story</a>
          <a href="#locations">Visit Us</a>
        </nav>
        <a className="nav-cta" href={`${siteUrl}/online-ordering`}>
          Order Now
        </a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow">The Original Dumpling House</p>
            <h1>Zero weak bites.</h1>
            <p className="hero-text">
              Handmade dumplings, soup dumplings, buns, noodles, and Chinese
              comfort food built for big flavor in Rochester and Buffalo.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href={`${siteUrl}/online-ordering`}>
                Order Now
              </a>
              <a className="secondary-button" href={`${siteUrl}/menu`}>
                Full Menu
              </a>
            </div>
          </div>
          <div className="hero-media" aria-label="Dumplings and buns spread">
            <img src={images.hero} alt="" />
          </div>
        </section>

        <section className="flavor-ticker" aria-label="Restaurant highlights">
          {[0, 1].map((line) => (
            <div aria-hidden={line === 1 ? 'true' : undefined} key={line}>
              {tickerItems.map((item) => (
                <span key={`${line}-${item}`}>{item}</span>
              ))}
            </div>
          ))}
        </section>

        <section className="story-band" id="story">
          <div>
            <p className="eyebrow">Our Story</p>
            <h2>Fresh, handmade, and affordable without cutting corners.</h2>
          </div>
          <p>
            OG Dumpling House brings street-style comfort food to the table with
            soft wrappers, juicy fillings, bold sauces, and prices that make
            another round easy.
          </p>
        </section>

        <section className="split-feature">
          <img src={images.basket} alt="Dim sum basket with dumplings" />
          <div>
            <p className="eyebrow">Fresh & Handmade</p>
            <h2>Soup dumplings that land hot, juicy, and ready to share.</h2>
            <p>
              From classic XLB to crab, shrimp, and chocolate, the menu keeps
              the signature bamboo basket energy front and center.
            </p>
          </div>
        </section>

        <section className="xlb-section" aria-labelledby="xlb-heading">
          <p className="eyebrow">Our Xiao Long Baos</p>
          <h2 id="xlb-heading">Pick your basket.</h2>
          <div className="xlb-grid">
            {xlbItems.map(([name, image]) => (
              <article className="xlb-card" key={name}>
                <img src={image} alt="" />
                <h3>{name}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="menu-section" id="menu">
          <div className="section-heading">
            <p className="eyebrow">The Menu</p>
            <h2>Fan Favorites</h2>
            <a href={`${siteUrl}/menu`}>Full Menu</a>
          </div>
          <div className="menu-grid">
            {menuPreview.map((group) => (
              <article className="menu-card" key={group.category}>
                <h3>{group.category}</h3>
                <ul>
                  {group.items.map(([name, price]) => (
                    <li key={name}>
                      <span>{name}</span>
                      <strong>{price}</strong>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="locations-section" id="locations">
          <div className="section-heading">
            <p className="eyebrow">OG Dumpling House</p>
            <h2>Visit Us</h2>
          </div>
          <div className="locations-grid">
            {locations.map((location) => (
              <article className="location-card" key={location.city}>
                <h3>{location.city}</h3>
                <p>{location.address}</p>
                <p>{location.hours}</p>
                <a href={`tel:${location.phone.replaceAll('-', '')}`}>
                  {location.phone}
                </a>
                <a className="map-link" href={location.map}>
                  Directions
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="social-section">
          <div>
            <p className="eyebrow">Follow us on Instagram</p>
            <h2>#ogdumpling</h2>
            <a href="https://www.instagram.com/ogdumplinghouse">
              @ogdumplinghouse
            </a>
          </div>
          <img src={images.social} alt="OG Dumpling House social post" />
        </section>

        <section className="testimonial">
          <blockquote>
            "I come here every time I'm in Rochester because the food is so
            deliciously on-point."
          </blockquote>
          <p>Racheal J.</p>
        </section>
      </main>

      <footer className="site-footer">
        <img src={images.logo} alt="OG Dumpling House" />
        <nav aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href={`${siteUrl}/menu`}>Menu</a>
          <a href={`${siteUrl}/online-ordering`}>Order Online</a>
          <a href="#locations">Locations</a>
        </nav>
        <p>Copyright 2026 by OG Dumpling House. Built by Spark Media NYC.</p>
      </footer>
    </div>
  )
}

export default App
