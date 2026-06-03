import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles.css'

const services = [
  {
    title: 'Offer Positioning',
    text: 'Clarify what you sell, who it is for, and why buyers should move now.',
  },
  {
    title: 'Sales Copy Systems',
    text: 'Landing pages, email sequences, and CTA flows designed to turn attention into action.',
  },
  {
    title: 'Closer Messaging',
    text: 'Sharpen your pitch so every conversation feels confident, direct, and conversion-ready.',
  },
]

const wins = [
  'Built for coaches, consultants, and service-led founders',
  'Messaging that sounds human instead of overproduced',
  'Sales pages and funnels shaped around conversion intent',
  'Fast collaboration with strategy-first execution',
]

const packages = [
  {
    name: 'Page Refresh',
    price: '$750+',
    description: 'For businesses that already have an offer but need sharper messaging and a stronger homepage pitch.',
    items: ['Hero rewrite', 'CTA optimization', 'Offer reframing', 'Light conversion edits'],
  },
  {
    name: 'Sales Funnel Build',
    price: '$1,850+',
    description: 'For founders who need a complete front-end sales experience that supports booking and buying.',
    items: ['Sales page structure', 'Email sequence', 'Offer stack', 'Lead capture and CTA flow'],
  },
  {
    name: 'Ongoing Sales Partner',
    price: 'Custom',
    description: 'For brands that want an embedded strategist to continuously improve messaging, launches, and close rates.',
    items: ['Monthly optimization', 'Launch support', 'Campaign copy', 'Sales asset reviews'],
  },
]

function App() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="./">
          NJMoore
        </a>
        <nav className="nav">
          <a href="#services">Services</a>
          <a href="#packages">Packages</a>
          <a href="#proof">Proof</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero wrap">
          <div className="hero-copy">
            <span className="eyebrow">Sales messaging for modern service brands</span>
            <h1>NJMoore helps your business sell clearly, confidently, and more often.</h1>
            <p className="subtitle">
              If your offer is strong but your website, pitch, or funnel is not converting like it should,
              NJMoore builds the sales messaging system that closes the gap.
            </p>
            <div className="actions">
              <a className="button" href="#contact">
                Book a sales consult
              </a>
              <a className="button secondary" href="#services">
                View services
              </a>
            </div>
            <ul className="bullet-list">
              {wins.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <aside className="hero-card">
            <p className="card-label">What NJMoore delivers</p>
            <div className="metric">
              <strong>Clearer offers</strong>
              <span>So prospects understand the value fast.</span>
            </div>
            <div className="metric">
              <strong>Stronger pages</strong>
              <span>Built to guide readers toward your next step.</span>
            </div>
            <div className="metric">
              <strong>Better close rates</strong>
              <span>Because your sales story finally matches your expertise.</span>
            </div>
          </aside>
        </section>

        <section id="services" className="wrap section">
          <div className="section-heading">
            <span className="eyebrow">Services</span>
            <h2>Sales assets that do more than just look good</h2>
            <p>
              NJMoore focuses on the words, structure, and conversion journey that move people from
              curious to committed.
            </p>
          </div>
          <div className="grid three-up">
            {services.map((service) => (
              <article className="panel" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap section accent-band">
          <div className="section-heading narrow">
            <span className="eyebrow">Why NJMoore</span>
            <h2>Because good businesses lose sales when the message is doing too little</h2>
            <p>
              A weak headline, vague offer, or generic call-to-action can quietly kill momentum. NJMoore
              fixes the friction so your audience knows exactly why they should trust you and take the next step.
            </p>
          </div>
        </section>

        <section id="packages" className="wrap section">
          <div className="section-heading">
            <span className="eyebrow">Packages</span>
            <h2>Ways to work together</h2>
          </div>
          <div className="grid three-up">
            {packages.map((pkg) => (
              <article className="panel package" key={pkg.name}>
                <div className="package-top">
                  <h3>{pkg.name}</h3>
                  <span className="price">{pkg.price}</span>
                </div>
                <p>{pkg.description}</p>
                <ul>
                  {pkg.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="proof" className="wrap section">
          <div className="section-heading">
            <span className="eyebrow">Proof</span>
            <h2>What clients want from NJMoore</h2>
          </div>
          <div className="grid two-up">
            <blockquote className="panel quote">
              “NJMoore took our message from scattered to sharp. Suddenly people understood our offer in one read.”
              <footer>— Founder, boutique consulting firm</footer>
            </blockquote>
            <blockquote className="panel quote">
              “Our new sales page finally sounds like us, but it sells better. More calls, better leads, less explaining.”
              <footer>— Service business owner</footer>
            </blockquote>
          </div>
        </section>

        <section id="contact" className="wrap section contact-section">
          <div className="contact-card">
            <span className="eyebrow">Contact</span>
            <h2>Ready to make your sales message pull its weight?</h2>
            <p>
              NJMoore partners with brands that want cleaner positioning, stronger conversion copy, and a sales experience that feels premium from the first click.
            </p>
            <div className="actions">
              <a className="button" href="mailto:hello@njmoore.com">
                hello@njmoore.com
              </a>
              <a className="button secondary" href="#top">
                Back to top
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
