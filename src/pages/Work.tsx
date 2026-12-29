import { useEffect, useLayoutEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import gsap from 'gsap'
import { GoLink } from '../components/Transition'
import { HandUnderline } from '../components/Underline'
import { WORKS, bySlug } from '../data/works'
import { drawPaths, hidePaths } from '../lib/draw'
import { setChrome } from '../lib/scroll'

export default function Work() {
  const { slug } = useParams()
  const work = bySlug(slug)
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    document.title = work ? `${work.title} — Firdavs Normurodov` : 'Not found — Firdavs Normurodov'
    setChrome('light')
    document.body.dataset.page = 'work'
    return () => void delete document.body.dataset.page
  }, [work])

  useLayoutEffect(() => {
    if (!work) return
    const el = root.current!
    const ctx = gsap.context(() => {
      gsap.from('.cs-top, .cs-head-main, .cs-cover', {
        y: 24,
        autoAlpha: 0,
        stagger: 0.08,
        delay: 0.6,
        duration: 0.8,
        ease: 'expo.out',
      })

      gsap.utils.toArray<HTMLElement>('.cs-reveal').forEach((n) =>
        gsap.from(n, {
          y: 50,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: n, start: 'top 88%', once: true },
        }),
      )

      gsap.utils.toArray<HTMLElement>('.cs-result').forEach((n, i) => {
        const paths = n.querySelectorAll<SVGGeometryElement>('.ul path')
        hidePaths(paths)
        gsap.from(n.children, {
          y: 40,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: n,
            start: 'top 88%',
            once: true,
            onEnter: () => void drawPaths(paths, 0.7, 0.14, 0.5 + i * 0.1),
          },
        })
      })
    }, el)
    return () => ctx.revert()
  }, [work])

  if (!work) {
    return (
      <section className="cs cs-missing">
        <h1 className="cs-title">404</h1>
        <p>That project does not exist.</p>
        <GoLink to="/#works" className="btn btn-primary">
          Back to works
        </GoLink>
      </section>
    )
  }

  const next = WORKS[(WORKS.indexOf(work) + 1) % WORKS.length]

  return (
    <article className="cs" ref={root}>
      <div className="cs-wrap">
        <div className="cs-top">
          <GoLink to="/#works" className="cs-back" data-cursor="Back">
            ← All works
          </GoLink>
          <span className="pill">{work.category}</span>
          {work.year && <span className="cs-year">{work.year}</span>}
        </div>

        <header className="cs-head-main">
          <div>
            <h1 className="cs-title">
              {work.title}
              <i className="dot" />
            </h1>
            <p className="cs-tagline">{work.tagline}</p>
          </div>
          <div className="cs-actions">
            {work.links.live && (
              <a className="btn btn-primary" href={work.links.live} target="_blank" rel="noopener noreferrer">
                Live site <span aria-hidden>↗</span>
              </a>
            )}
            {work.links.repo && (
              <a className="btn btn-ghost" href={work.links.repo} target="_blank" rel="noopener noreferrer">
                Source <span aria-hidden>↗</span>
              </a>
            )}
          </div>
        </header>

        <div className="cs-cover">
          <img src={work.image} alt={`${work.title} cover`} width={1600} height={800} />
        </div>

        <div className="cs-body">
          <div className="cs-main">
            <section className="cs-reveal">
              <h2 className="cs-h">Overview</h2>
              <p>{work.summary}</p>
            </section>
            {work.challenge && (
              <section className="cs-reveal">
                <h2 className="cs-h">The challenge</h2>
                <p>{work.challenge}</p>
              </section>
            )}
            {work.features && (
              <section className="cs-reveal">
                <h2 className="cs-h">Key features</h2>
                <ol className="cs-steps">
                  {work.features.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ol>
              </section>
            )}
          </div>

          <dl className="cs-meta cs-reveal">
            {work.role && (
              <div>
                <dt>Role</dt>
                <dd>{work.role}</dd>
              </div>
            )}
            {work.duration && (
              <div>
                <dt>Timeline</dt>
                <dd>{work.duration}</dd>
              </div>
            )}
            <div>
              <dt>Stack</dt>
              <dd className="cs-stack">
                {work.stack.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        {work.results && (
          <section className="cs-results" aria-label="Results">
            {work.results.map((r) => (
              <div className="cs-result" key={r.label}>
                <span className="cs-rv">{r.value}</span>
                <span className="cs-rl">{r.label}</span>
                <HandUnderline />
              </div>
            ))}
          </section>
        )}

        {work.gallery && (
          <section className="cs-gallery" aria-label="Details">
            {work.gallery.map((shot, i) => (
              <figure key={shot.src} className={`cs-shot cs-reveal${i === 0 ? ' wide' : ''}`}>
                <img src={shot.src} alt={shot.alt} loading="lazy" width={1600} height={800} />
              </figure>
            ))}
          </section>
        )}

        <GoLink to={`/works/${next.slug}`} className="cs-next" data-cursor="Next">
          <img src={next.image} alt="" width={1600} height={800} loading="lazy" />
          <span>
            <span className="eyebrow">Next project</span>
            <span className="cs-next-title">{next.title}</span>
          </span>
          <span className="cs-next-arrow" aria-hidden>
            →
          </span>
        </GoLink>
      </div>
    </article>
  )
}
