import {
  Button,
  Card,
  Logo,
  StatusBadge,
  TextField,
  TopNav,
  TrackingTimeline,
} from "./components";

const swatches = [
  { name: "Orange", token: "--pckup-color-brand-orange", value: "#F14108" },
  { name: "Green", token: "--pckup-color-brand-green", value: "#084D53" },
  { name: "Deep Red", token: "--pckup-color-brand-red", value: "#731818" },
  { name: "Creme", token: "--pckup-color-brand-creme", value: "#EFECD9" },
  {
    name: "Light Orange",
    token: "--pckup-color-brand-orange-light",
    value: "#F78129",
  },
  { name: "Black", token: "--pckup-color-brand-black", value: "#2D2D2D" },
  {
    name: "Light Grey",
    token: "--pckup-color-brand-light-grey",
    value: "#F6F6F6",
  },
  { name: "Stone", token: "--pckup-color-brand-stone", value: "#EDEDED" },
];

const deliverySteps = [
  { label: "Courier assigned", detail: "2:08 PM" },
  { label: "Picked up", detail: "2:21 PM" },
  { label: "In transit", detail: "Now · 3.2 mi away" },
  { label: "Delivered", detail: "Expected by 2:50 PM" },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function PackageIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="m4 7 8-4 8 4-8 4-8-4Zm0 0v10l8 4 8-4V7M12 11v10" />
    </svg>
  );
}

function RouteIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="6" r="2" />
      <path d="M8 18h3a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function MiniRouteMap() {
  return (
    <div
      className="mini-map"
      role="img"
      aria-label="Route from Market Street pickup to Pine Street delivery, with the courier three-point-two miles from the destination"
    >
      <span className="mini-map__street mini-map__street--one" />
      <span className="mini-map__street mini-map__street--two" />
      <span className="mini-map__street mini-map__street--three" />
      <svg className="mini-map__route" viewBox="0 0 360 220" aria-hidden="true">
        <path d="M28 174C83 174 75 109 132 109s65-66 113-66 39 73 88 73" />
      </svg>
      <span className="mini-map__pin mini-map__pin--pickup">
        <PackageIcon />
      </span>
      <span className="mini-map__pin mini-map__pin--courier">
        <RouteIcon />
      </span>
      <span className="mini-map__pin mini-map__pin--dropoff">
        <CheckIcon />
      </span>
    </div>
  );
}

export function App() {
  return (
    <div id="top">
      <section className="hero">
        <div className="page-shell">
          <TopNav inverse />
          <div className="hero__grid">
            <div className="hero__copy">
              <p className="eyebrow eyebrow--inverse">AI-powered delivery</p>
              <h1>
                Every arrival,
                <span> intelligently handled.</span>
              </h1>
              <p className="hero__lede">
                Pckup turns last-mile complexity into clear, dependable delivery
                experiences—backed by smart routing and people who own the
                outcome.
              </p>
              <div className="button-row">
                <Button leadingIcon={<RouteIcon />}>Create delivery</Button>
                <Button variant="secondary">Explore the platform</Button>
              </div>
              <ul className="trust-list" aria-label="Platform strengths">
                <li>
                  <CheckIcon /> Real-time visibility
                </li>
                <li>
                  <CheckIcon /> Human support
                </li>
                <li>
                  <CheckIcon /> Flexible scale
                </li>
              </ul>
            </div>

            <Card className="hero-tracker">
              <div className="hero-tracker__header">
                <div>
                  <p className="eyebrow">Delivery PK-2048</p>
                  <h2>Arriving by 2:50 PM</h2>
                </div>
                <StatusBadge tone="information">In transit</StatusBadge>
              </div>
              <MiniRouteMap />
              <div className="route-summary">
                <span className="route-summary__icon">
                  <RouteIcon />
                </span>
                <span>
                  <strong>Courier is 3.2 miles away</strong>
                  <small>Next update in about 2 minutes</small>
                </span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <main id="main-content">
        <section className="metric-strip" aria-label="Pckup principles">
          <div className="page-shell metric-strip__grid">
            <div>
              <strong>01</strong>
              <span>Reliable by design</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Intelligence with purpose</span>
            </div>
            <div>
              <strong>03</strong>
              <span>People own the outcome</span>
            </div>
          </div>
        </section>

        <section className="section section--warm" id="foundations">
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Foundations</p>
                <h2>Recognition with operational clarity.</h2>
              </div>
              <p>
                A confident palette, distinctive display type, and precise
                supporting typography create a system that is expressive in
                market and exceptionally clear in motion.
              </p>
            </div>

            <div className="swatch-grid" aria-label="Official Pckup color palette">
              {swatches.map((swatch) => (
                <article className="swatch" key={swatch.name}>
                  <div
                    className="swatch__color"
                    style={{ backgroundColor: `var(${swatch.token})` }}
                  />
                  <div>
                    <strong>{swatch.name}</strong>
                    <code>{swatch.value}</code>
                  </div>
                </article>
              ))}
            </div>

            <div className="foundation-grid">
              <Card className="type-card">
                <p className="eyebrow">TASA Orbiter</p>
                <p className="type-card__display">Move with confidence.</p>
                <p>
                  Display typography makes the brand unmistakable. Tight
                  tracking and an assured rhythm carry high-value moments.
                </p>
              </Card>
              <Card className="type-card type-card--body">
                <p className="eyebrow">IBM Plex Sans</p>
                <h3>Useful detail, easy to scan.</h3>
                <p>
                  Interface copy, controls, tables, route data, and supporting
                  content stay precise and highly readable at every density.
                </p>
                <dl className="type-specs">
                  <div>
                    <dt>Body</dt>
                    <dd>16 / 24</dd>
                  </div>
                  <div>
                    <dt>Label</dt>
                    <dd>14 / 18</dd>
                  </div>
                  <div>
                    <dt>Grid</dt>
                    <dd>4 px</dd>
                  </div>
                </dl>
              </Card>
            </div>
          </div>
        </section>

        <section className="section identity-section" aria-labelledby="identity-title">
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Primary signature</p>
                <h2 id="identity-title">Pckup, powered by Senpex.</h2>
              </div>
              <p>
                The larger Senpex-sublogo lockup leads company, product,
                partnership, and external communications. It remains prominent,
                clear, and intact.
              </p>
            </div>
            <div className="signature-grid">
              <div className="signature-panel signature-panel--light">
                <Logo variant="powered" tone="dark" />
                <span>Full color · light surfaces</span>
              </div>
              <div className="signature-panel signature-panel--dark">
                <Logo variant="powered" tone="light" />
                <span>Reverse · dark surfaces</span>
              </div>
            </div>
            <p className="identity-note">
              Minimum width 160 px · preferred desktop width 224 px · clear
              space equals half the Pckup symbol height on every side.
            </p>
          </div>
        </section>

        <section className="section section--subtle" id="components">
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Components</p>
                <h2>Small decisions, consistently useful.</h2>
              </div>
              <p>
                Components use semantic tokens, accessible states, meaningful
                variants, and direct delivery language.
              </p>
            </div>

            <div className="component-grid">
              <Card className="component-card">
                <div className="component-card__heading">
                  <div>
                    <p className="eyebrow">Actions</p>
                    <h3>Buttons</h3>
                  </div>
                  <StatusBadge tone="success">Accessible</StatusBadge>
                </div>
                <div className="component-stack">
                  <Button>Track delivery</Button>
                  <Button variant="secondary">Contact support</Button>
                  <Button variant="ghost">View route details</Button>
                  <Button isLoading>Updating</Button>
                </div>
              </Card>

              <Card className="component-card">
                <div className="component-card__heading">
                  <div>
                    <p className="eyebrow">Inputs</p>
                    <h3>Text fields</h3>
                  </div>
                </div>
                <TextField
                  label="Delivery address"
                  helpText="Include the unit or suite when applicable."
                  defaultValue="123 Market Street"
                  required
                />
                <TextField
                  label="Apartment or suite"
                  defaultValue="Suite 8"
                  error="We couldn't verify this suite. Check the number and try again."
                />
              </Card>

              <Card className="component-card">
                <div className="component-card__heading">
                  <div>
                    <p className="eyebrow">System state</p>
                    <h3>Status</h3>
                  </div>
                </div>
                <div className="status-stack">
                  <StatusBadge tone="success">Delivered</StatusBadge>
                  <StatusBadge tone="information">In transit</StatusBadge>
                  <StatusBadge tone="warning">Delayed 12 min</StatusBadge>
                  <StatusBadge tone="danger">Action needed</StatusBadge>
                  <StatusBadge>Scheduled</StatusBadge>
                </div>
                <p className="component-caption">
                  Every state pairs color with a readable label and symbol.
                </p>
              </Card>
            </div>
          </div>
        </section>

        <section className="section product-section" id="product">
          <div className="page-shell">
            <div className="section-heading section-heading--inverse">
              <div>
                <p className="eyebrow eyebrow--inverse">Composed product pattern</p>
                <h2>Delivery status at a glance.</h2>
              </div>
              <p>
                The complete pattern prioritizes state, ETA, progress, place,
                and the next useful action—across desktop and mobile.
              </p>
            </div>

            <div className="dashboard">
              <div className="dashboard__topbar">
                <Logo variant="powered" tone="dark" />
                <div className="dashboard__actions">
                  <span>Good afternoon, Alex</span>
                  <button aria-label="Open account menu">AM</button>
                </div>
              </div>
              <div className="dashboard__body">
                <aside className="dashboard__sidebar" aria-label="Product navigation">
                  <a href="#overview" aria-current="page">
                    Overview
                  </a>
                  <a href="#deliveries">Deliveries</a>
                  <a href="#recipients">Recipients</a>
                  <a href="#reports">Reports</a>
                </aside>
                <div className="dashboard__content">
                  <div className="dashboard__title">
                    <div>
                      <p className="eyebrow">Wednesday, July 23</p>
                      <h3>Delivery overview</h3>
                    </div>
                    <Button leadingIcon={<PackageIcon />}>New delivery</Button>
                  </div>
                  <div className="dashboard__metrics">
                    <article>
                      <span>Active</span>
                      <strong>18</strong>
                      <small>Across 4 routes</small>
                    </article>
                    <article>
                      <span>On time</span>
                      <strong>96%</strong>
                      <small>Last 30 days</small>
                    </article>
                    <article>
                      <span>Action needed</span>
                      <strong>2</strong>
                      <small>Review exceptions</small>
                    </article>
                  </div>
                  <div className="delivery-detail">
                    <div className="delivery-detail__primary">
                      <div className="delivery-detail__heading">
                        <div>
                          <p className="eyebrow">PK-2048</p>
                          <h4>Market Street → Pine Street</h4>
                        </div>
                        <StatusBadge tone="information">In transit</StatusBadge>
                      </div>
                      <div className="arrival-window">
                        <span>Estimated arrival</span>
                        <strong>2:35–2:50 PM</strong>
                        <small>Courier is 3.2 miles away</small>
                      </div>
                      <TrackingTimeline steps={deliverySteps} currentStep={2} />
                      <div className="button-row">
                        <Button>Track delivery</Button>
                        <Button variant="secondary">Contact support</Button>
                      </div>
                    </div>
                    <MiniRouteMap />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section closing-section">
          <div className="page-shell closing-section__grid">
            <div>
              <p className="eyebrow">Built to keep promises</p>
              <h2>Intelligence in motion. Accountability at every stop.</h2>
            </div>
            <div>
              <p>
                This reference is both expressive and executable: strategy,
                identity, tokens, components, content, accessibility, and real
                product composition in one coherent system.
              </p>
              <Button leadingIcon={<ArrowIcon />}>Read the guidelines</Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="page-shell footer__grid">
          <Logo variant="powered" tone="light" />
          <p>AI-powered last-mile delivery, backed by people.</p>
          <p>© 2026 Pckup. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
