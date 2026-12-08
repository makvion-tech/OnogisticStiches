const ITEMS = [
  {
    quote: 'She is very creative and can read sketches. Her finishing is very precise and professional.',
    name: 'Titilayo Sarah Eguridu',
    meta: 'Lagos · Customer for 20 years',
    type: 'Corporate, casual, wedding gowns & native outfits',
  },
  {
    quote: 'She sews very well.',
    name: 'Ajibade Florence Bosede',
    meta: 'Lagos · Customer for 10 years',
    type: 'Occasion wear',
  },
  {
    quote: 'She sews elegantly well.',
    name: 'Arinola Fowler',
    meta: 'Lagos · Customer for 4 years',
    type: 'Occasion wear',
  },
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
            <figure key={t.name} className="testimonial reveal">
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <b>{t.name}</b>
                <span>{t.meta}</span>
                <span>{t.type}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}