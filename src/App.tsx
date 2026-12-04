import { Clouds, Hills, HeroCat } from './components/Art.tsx'
import { EasterEgg } from './components/EasterEgg.tsx'
import { Envelope } from './components/Envelope.tsx'
import { footer, hero, letters, lettersSection, prayer } from './content.ts'

export default function App() {
  return (
    <>
      <header className="hero">
        <Clouds />
        <div className="wrap">
          <HeroCat />
          <h1>{hero.title}</h1>
          <p>{hero.subtitle}</p>
        </div>
      </header>

      <main className="wrap">
        <section className="sec" aria-labelledby="t-oracao">
          <h2 id="t-oracao">{prayer.title}</h2>
          <p className="lead">{prayer.lead}</p>

          <figure className="verse" style={{ marginLeft: 0, marginRight: 0 }}>
            <blockquote>{prayer.verse.text}</blockquote>
            <figcaption>{prayer.verse.ref}</figcaption>
          </figure>

          <div className="prayer">
            {prayer.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p className="amen">{prayer.amen}</p>
          </div>
        </section>

        <section className="sec" aria-labelledby="t-cartas">
          <h2 id="t-cartas">{lettersSection.title}</h2>
          <p className="lead">{lettersSection.lead}</p>
          <ul className="envs">
            {letters.map((letter) => (
              <Envelope key={letter.id} letter={letter} hint={lettersSection.hint} />
            ))}
          </ul>
        </section>

        <EasterEgg />
      </main>

      <footer>
        <div className="wrap">
          <p>{footer}</p>
        </div>
        <Hills />
      </footer>
    </>
  )
}
