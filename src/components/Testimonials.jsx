const ITEMS = [
  {
    name: 'Titilayo Sarah Eguridu',
    place: 'Lagos, Nigeria',
    relationship: 'Customer',
    years: '20 years',
    clothing: 'Corporate, casual, smart casual, wedding gowns and native ceremonial outfits',
    comment: 'She is very creative and can read sketches. Her finishing is very precise and professional.',
    cost: 'Regulars from ₦15,000; ceremonial and corporate from ₦20,000 upwards',
  },
  {
    name: 'Ajibade Florence Bosede',
    place: 'Lagos, Nigeria',
    relationship: 'Customer',
    years: '10 years',
    clothing: 'Occasion wear',
    comment: 'She sews very well.',
    cost: '₦25,000 upwards, depending on style',
  },
  {
    name: 'Arinola Fowler',
    place: 'Lagos, Nigeria',
    relationship: 'Customer',
    years: '4 years',
    clothing: 'Occasion wear',
    comment: 'She sews elegantly well.',
    cost: '₦20,000 upwards, depending on style',
  },
]

const ROWS = [
  ['Location', 'place'],
  ['Relationship', 'relationship'],
  ['Known her as their seamstress', 'years'],
  ['Type of clothing', 'clothing'],
  ['Cost of clothing', 'cost'],
]

export default function Testimonials() {
  return (
    <section className="section section--flush">
      <div className="container">
        <div className="head-row head-row--center reveal">
          <div>
            <span className="eyebrow">Kind Words</span>
            <h2>From our <em>customers</em></h2>
          </div>
        </div>
        <div className="testimonials">
          {ITEMS.map((t) => (
            <article key={t.name} className="testimonial reveal">
              <h3>{t.name}</h3>
              <blockquote>{t.comment}</blockquote>
              <dl>
                {ROWS.map(([label, key]) => (
                  <div key={key}>
                    <dt>{label}</dt>
                    <dd>{t[key]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}