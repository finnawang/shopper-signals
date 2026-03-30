import { useState } from 'react'
import './App.css'

type NavGroup = {
  title: string
  items: string[]
}

type Shopper = {
  id: number
  name: string
  email: string
  phone: string
  zip: string
  distance: string
  inquiryAge: string
  inquiryCount: number
  vehicle: string
  price: string
  vin: string
  tags: string[]
  gender: 'Male' | 'Female' | 'Other'
  city: string
  score: number
}

type Metric = {
  label: string
  value: string
  detail: string
}

const navGroups: NavGroup[] = [
  { title: '', items: ['Dashboard', 'Pricing', 'Pricing Tool', 'Dealer Insights', 'View Inventory', 'Marketing Analysis'] },
  { title: 'Leads', items: ['Leads Hub', 'LeadAI', 'Lead Reports'] },
  { title: 'Sell My Car', items: ['Leads', 'All Offers', 'Performance', 'Matrix Snapshot', 'Lead Cap Details'] },
  { title: 'Advertising', items: ['Highlight', 'RPM for Dealers'] },
  { title: 'Digital Deal', items: ['Configuration', 'Manage Deposits'] },
  { title: 'Listings', items: ['Removed Listing Activity', 'VDP Activity', 'SRP Activity', 'Manage Reviews', 'Related Dealership'] },
  { title: '', items: ['Scheduled Reports', 'Manage Account', 'Billing', 'Settings', 'Advertising Integrations', 'Support'] },
]

const shoppers: Shopper[] = [
  {
    id: 1,
    name: 'Keanu Matrix Reeves Jr.',
    email: 'keanumatrixreevesjr@domain.com',
    phone: '617-548-5569',
    zip: '02139',
    distance: '5.2 miles away',
    inquiryAge: '8 hours ago',
    inquiryCount: 8,
    vehicle: '2025 Audi Q7 quattro Premium',
    price: '$49,100',
    vin: 'AJSAH8263JF23',
    tags: ['Hot lead', 'Switch opportunity'],
    gender: 'Male',
    city: 'Acton, MA',
    score: 96,
  },
  {
    id: 2,
    name: 'Emma Starlight Green',
    email: 'emmastarlightgreen@domain.com',
    phone: '415-234-7890',
    zip: '02140',
    distance: '3.8 miles away',
    inquiryAge: '5 hours ago',
    inquiryCount: 3,
    vehicle: '2023 Tesla Model Y Long Range',
    price: '$59,900',
    vin: '5YJ3E1EA1FP12345',
    tags: ['Hot lead', 'Switch opportunity'],
    gender: 'Female',
    city: 'Westford, MA',
    score: 91,
  },
  {
    id: 3,
    name: 'Maxwell Starwind Smith',
    email: 'maxwellstarwindsmith@domain.com',
    phone: '202-555-0123',
    zip: '02141',
    distance: '7.0 miles away',
    inquiryAge: '1 day ago',
    inquiryCount: 1,
    vehicle: '2021 BMW X5 xDrive40i',
    price: '$62,500',
    vin: 'WBACX4C5XJ7K12345',
    tags: ['Hot lead'],
    gender: 'Male',
    city: 'Littleton, MA',
    score: 87,
  },
  {
    id: 4,
    name: 'Luna Brightstar Lee',
    email: 'lunabrightstarlee@domain.com',
    phone: '312-555-9876',
    zip: '02142',
    distance: '2.1 miles away',
    inquiryAge: '2 hours ago',
    inquiryCount: 5,
    vehicle: '2022 Ford Bronco Wildtrak',
    price: '$48,000',
    vin: '1FME5DP6PNLA12345',
    tags: [],
    gender: 'Female',
    city: 'Groton, MA',
    score: 83,
  },
  {
    id: 5,
    name: 'Noah Sterling Hart',
    email: 'noahsterlinghart@domain.com',
    phone: '206-555-9104',
    zip: '02144',
    distance: '4.4 miles away',
    inquiryAge: '45 mins ago',
    inquiryCount: 6,
    vehicle: '2024 Porsche Macan',
    price: '$67,800',
    vin: 'WP1AA2A56RLB12345',
    tags: ['Switch opportunity'],
    gender: 'Male',
    city: 'Acton, MA',
    score: 89,
  },
  {
    id: 6,
    name: 'Maya Ember Patel',
    email: 'mayaemberpatel@domain.com',
    phone: '646-555-4382',
    zip: '02145',
    distance: '6.0 miles away',
    inquiryAge: '3 hours ago',
    inquiryCount: 2,
    vehicle: '2024 Volvo XC90 Recharge',
    price: '$71,200',
    vin: 'YV4H60PF8R1123456',
    tags: ['Hot lead'],
    gender: 'Female',
    city: 'Westford, MA',
    score: 94,
  },
]

const metrics: Metric[] = [
  { label: 'Hot leads', value: '50%', detail: '100 of 200' },
  { label: 'Warm leads', value: '25%', detail: '50 of 200' },
  { label: 'Digital deal', value: '14%', detail: '28 of 200' },
  { label: 'Switch opportunities', value: '73%', detail: '146 of 200' },
]

const competitorSeries = {
  yourDealership: [2.6, 2.9, 2.7, 2.4, 2.2, 2.5, 2.1, 2.4, 2.3, 2.2, 2.3, 2.4],
  marketAverage: [2.7, 2.6, 2.9, 2.9, 2.7, 2.8, 2.2, 2.6, 2.4, 2.5, 3.1, 2.8],
  competition: [2.0, 2.1, 2.0, 2.1, 2.2, 1.8, 2.5, 2.2, 2.3, 2.2, 1.6, 1.9],
}

const months = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']

function icon(name: string) {
  switch (name) {
    case 'mail':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 3.5h12v9H2z" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <path d="m2.6 4.1 5.4 4.2 5.4-4.2" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      )
    case 'phone':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4.2 2.8c.4-.4 1-.5 1.4-.1l1.5 1.4c.4.4.4 1 .1 1.5L6.4 7a9 9 0 0 0 2.6 2.6L10.4 8.8c.5-.3 1.1-.3 1.5.1l1.4 1.5c.4.4.3 1-.1 1.4l-.9.9c-.7.7-1.7 1-2.6.7A12.2 12.2 0 0 1 2.9 6.3c-.3-.9 0-1.9.7-2.6l.6-.9Z" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      )
    case 'pin':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 14s4-3.8 4-7a4 4 0 1 0-8 0c0 3.2 4 7 4 7Z" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="8" cy="7" r="1.5" fill="currentColor" />
        </svg>
      )
    case 'calendar':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <rect x="2" y="3" width="12" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <path d="M5 2v3M11 2v3M2 6.5h12" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      )
    case 'chevron':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m4.5 6 3.5 4 3.5-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'close':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m4 4 8 8M12 4 4 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'spark':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 1.5 9.6 6 14 8l-4.4 2-1.6 4.5L6.4 10 2 8l4.4-2L8 1.5Z" fill="currentColor" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      )
  }
}

function linePath(points: number[]) {
  const width = 520
  const height = 180
  const xStep = width / (points.length - 1)

  return points
    .map((value, index) => {
      const x = index * xStep
      const y = height - value * 35
      return `${index === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')
}

function App() {
  const [activeNav, setActiveNav] = useState('Leads Hub')
  const [selectedShopperId, setSelectedShopperId] = useState<number>(1)
  const [sortKey, setSortKey] = useState<'latest' | 'score'>('latest')

  const selectedShopper = shoppers.find((shopper) => shopper.id === selectedShopperId) ?? shoppers[0]

  const visibleShoppers = [...shoppers]

  if (sortKey === 'score') {
    visibleShoppers.sort((a, b) => b.score - a.score)
  }

  const totals = visibleShoppers.reduce(
    (accumulator, shopper) => {
      accumulator[shopper.gender] += 1
      return accumulator
    },
    { Male: 0, Female: 0, Other: 0 },
  )

  const genderBreakdown = {
    male: Math.round((totals.Male / visibleShoppers.length) * 100),
    female: Math.round((totals.Female / visibleShoppers.length) * 100),
    other: Math.round((totals.Other / visibleShoppers.length) * 100),
  }

  const tally = new Map<string, number>()
  visibleShoppers.forEach((shopper) => {
    tally.set(shopper.city, (tally.get(shopper.city) ?? 0) + 802)
  })
  const topCities = [...tally.entries()].slice(0, 4)

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div className="brand">CarGurus</div>
        <nav className="sidebar-nav" aria-label="Primary navigation">
          {navGroups.map((group, index) => (
            <div className="nav-group" key={`${group.title}-${index}`}>
              {group.title ? <div className="nav-title">{group.title}</div> : null}
              {group.items.map((item) => (
                <button
                  className={`nav-item ${item === activeNav ? 'is-active' : ''}`}
                  key={item}
                  onClick={() => setActiveNav(item)}
                  type="button"
                >
                  <span className="nav-dot" />
                  <span>{item}</span>
                  {item === 'Leads Hub' ? <span className="nav-pill">Beta</span> : null}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="account-card">
          <div className="avatar">A</div>
          <div>
            <div className="account-role">Account Manager</div>
            <div className="account-name">Lloyd Christmas</div>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="topbar">
          <div className="topbar-actions">
            <button className="ghost-pill" type="button">
              Dashboard tour
              {icon('chevron')}
            </button>
            <button className="ghost-pill" type="button">
              EN
              {icon('chevron')}
            </button>
            <button className="ghost-pill icon-only" type="button" aria-label="Account switcher">
              {icon('spark')}
            </button>
            <button className="ghost-pill" type="button">
              Dealership name
              {icon('chevron')}
            </button>
          </div>
        </header>

        <section className="hero-panel">
          <div className="hero-heading">
            <h1>200 shopper results</h1>
            <button className="date-picker" type="button">
              {icon('calendar')}
              <span>2/1/2026 - 2/28/2026</span>
              {icon('chevron')}
            </button>
          </div>
          <div className="metric-grid">
            {metrics.map((metric) => (
              <article className="metric-card" key={metric.label}>
                <div className="metric-label">{metric.label}</div>
                <div className="metric-value">{metric.value}</div>
                <div className="metric-detail">{metric.detail}</div>
              </article>
            ))}
          </div>
        </section>

        <div className="content-grid">
          <section className="list-panel">
            <div className="panel-toolbar">
              <div>Showing 200 of 200 shoppers</div>
              <button
                className="sort-button"
                type="button"
                onClick={() => setSortKey((current) => (current === 'latest' ? 'score' : 'latest'))}
              >
                Sort by: {sortKey === 'latest' ? 'Last activity' : 'Lead score'}
                {icon('chevron')}
              </button>
            </div>

            <div className="shopper-list">
              {visibleShoppers.map((shopper) => (
                <article
                  className={`shopper-card ${shopper.id === selectedShopperId ? 'is-selected' : ''}`}
                  key={shopper.id}
                >
                  <div className="shopper-card__top">
                    <div>
                      <div className="shopper-name-row">
                        <h2>{shopper.name}</h2>
                        <div className="tag-row">
                          {shopper.tags.map((tag) => (
                            <span className={`tag ${tag === 'Hot lead' ? 'tag-hot' : 'tag-switch'}`} key={tag}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <button className="profile-button" onClick={() => setSelectedShopperId(shopper.id)} type="button">
                      View profile
                    </button>
                  </div>
                  <div className="shopper-card__body">
                    <div className="shopper-column">
                      <div className="column-title">Contact</div>
                      <div className="detail-row">{icon('mail')}<span>{shopper.email}</span></div>
                      <div className="detail-row">{icon('phone')}<span>{shopper.phone}</span></div>
                      <div className="detail-row">{icon('pin')}<span>{shopper.zip} ({shopper.distance})</span></div>
                    </div>
                    <div className="column-divider" />
                    <div className="shopper-column">
                      <div className="column-title">Latest Inquiry</div>
                      <div className="muted">{shopper.inquiryAge} • {shopper.inquiryCount} total</div>
                      <div>{shopper.vehicle}</div>
                      <div className="muted">{shopper.price} • VIN: {shopper.vin}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="insights-column">
            <article className="panel map-panel">
              <div className="panel-title">Location</div>
              <div className="map-layout">
                <div className="city-table">
                  <div className="city-table__header">
                    <span>Town/City</span>
                    <span>Total leads</span>
                  </div>
                  {topCities.map(([city, total]) => (
                    <div className="city-row" key={city}>
                      <span>{city}</span>
                      <span>{total}</span>
                    </div>
                  ))}
                </div>
                <div className="map-card" aria-label="Map preview">
                  <div className="map-grid" />
                  <div className="map-road map-road-a" />
                  <div className="map-road map-road-b" />
                  <div className="map-road map-road-c" />
                  <div className="map-marker marker-a" />
                  <div className="map-marker marker-b" />
                  <div className="map-marker marker-c" />
                  <div className="map-marker marker-d" />
                </div>
              </div>
            </article>

            <article className="panel chart-panel">
              <div className="panel-title">Gender Distribution</div>
              <div className="pie-wrap">
                <div
                  className="pie-chart"
                  style={{
                    background: `conic-gradient(
                      #6990f1 0 ${genderBreakdown.male}%,
                      #77c19c ${genderBreakdown.male}% ${genderBreakdown.male + genderBreakdown.female}%,
                      #f2a35c ${genderBreakdown.male + genderBreakdown.female}% 100%
                    )`,
                  }}
                />
                <div className="legend">
                  <span><i className="legend-chip chip-blue" />Male</span>
                  <span><i className="legend-chip chip-green" />Female</span>
                  <span><i className="legend-chip chip-orange" />Other</span>
                </div>
              </div>
            </article>

            <article className="panel competitors-panel">
              <div className="competitors-header">
                <div>
                  <div className="panel-kicker">Competitors <span className="strength-pill">Strong</span></div>
                  <div className="competitor-score">2.2</div>
                  <div className="panel-subcopy">Leads per vehicle</div>
                </div>
                <button className="learn-link" type="button">Learn more</button>
              </div>
              <div className="trend-note">Up 0.4 from last month | Market average: 3.1</div>
              <div className="line-chart">
                <svg viewBox="0 0 520 200" preserveAspectRatio="none" aria-label="Competitor chart">
                  {[0, 1, 2, 3, 4].map((line) => (
                    <line key={line} x1="0" y1={20 + line * 40} x2="520" y2={20 + line * 40} className="grid-line" />
                  ))}
                  <path d={linePath(competitorSeries.yourDealership)} className="series series-blue" />
                  <path d={linePath(competitorSeries.marketAverage)} className="series series-gray" />
                  <path d={linePath(competitorSeries.competition)} className="series series-green" />
                </svg>
                <div className="chart-months">
                  {months.map((month) => (
                    <span key={month}>{month}</span>
                  ))}
                </div>
                <div className="legend legend-left">
                  <span><i className="legend-chip chip-blue" />Your dealership</span>
                  <span><i className="legend-chip chip-gray" />Market average</span>
                  <span><i className="legend-chip chip-green" />Market competition</span>
                </div>
              </div>
            </article>
          </section>
        </div>
      </main>

      <aside className="profile-drawer">
        <div className="drawer-header">
          <div>
            <div className="drawer-kicker">Selected shopper</div>
            <h3>{selectedShopper.name}</h3>
          </div>
          <button className="icon-button" onClick={() => setSelectedShopperId(shoppers[0].id)} type="button" aria-label="Reset selection">
            {icon('close')}
          </button>
        </div>
        <div className="drawer-score">
          <div>
            <div className="drawer-label">Lead score</div>
            <div className="drawer-score__value">{selectedShopper.score}</div>
          </div>
          <div className="score-ring">
            <span>{selectedShopper.score}%</span>
          </div>
        </div>
        <div className="drawer-section">
          <div className="drawer-section__title">Best next action</div>
          <p>Reach out within the next hour and mention trade-in value. This shopper is showing strong switch intent.</p>
        </div>
        <div className="drawer-section">
          <div className="drawer-section__title">Key details</div>
          <ul className="drawer-list">
            <li>{selectedShopper.vehicle}</li>
            <li>{selectedShopper.price}</li>
            <li>{selectedShopper.city}</li>
            <li>{selectedShopper.inquiryCount} total inquiries</li>
          </ul>
        </div>
        <button className="primary-cta" type="button">Start outreach workflow</button>
      </aside>
    </div>
  )
}

export default App
