import { contact, dict, type Locale } from "@/lib/content";
import { ArchitectureDiagram, RegressionBars } from "./Figures";

export default function Page({ locale }: { locale: Locale }) {
  const t = dict[locale];
  const q = t.hero.quote;
  const [facadso, memo, meetmatch, caw] = t.work.cases;

  return (
    <>
      <a className="skip" href="#main">
        {locale === "nl" ? "Naar de inhoud" : "Skip to content"}
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="wordmark" href={locale === "nl" ? "/" : "/en/"}>
            Metehan Akkuyu
          </a>
          <nav aria-label={locale === "nl" ? "Hoofdmenu" : "Main menu"}>
            <a href="#werk">{t.nav.work}</a>
            <a href="#ervaring">{t.nav.experience}</a>
            <a href="#stack">{t.nav.stack}</a>
            <a href="#contact">{t.nav.contact}</a>
            <a className="lang" href={t.nav.switchHref} hrefLang={locale === "nl" ? "en" : "nl"}>
              {t.nav.switchLabel}
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap">
          <div className="hero-copy">
            <img className="portrait" src="/metehan.webp" alt="" width={300} height={300} />
            <h1>Metehan Akkuyu</h1>
            <p className="role">{t.hero.role}</p>
            <p className="lead">{t.hero.lead}</p>
            <div className="actions">
              <a className="btn btn-primary" href={`mailto:${contact.email}`}>
                {t.hero.mail}
              </a>
              <a className="btn" href={t.hero.cvHref} download>
                {t.hero.cv}
              </a>
            </div>
          </div>

          <figure className="quote" aria-label={`${q.title} ${q.number}`}>
            <div className="quote-head">
              <div>
                <p className="quote-title">{q.title}</p>
                <p className="quote-number">{q.number}</p>
              </div>
              <span className="stamp">{q.stamp}</span>
            </div>
            <dl className="quote-parties">
              <div>
                <dt>{q.to}</dt>
                <dd>{q.toValue}</dd>
              </div>
              <div>
                <dt>{q.from}</dt>
                <dd>{q.fromValue}</dd>
              </div>
            </dl>
            <table>
              <thead>
                <tr>
                  <th scope="col">{q.colItem}</th>
                  <th scope="col">{q.colProof}</th>
                </tr>
              </thead>
              <tbody>
                {q.lines.map((l) => (
                  <tr key={l.item}>
                    <td>{l.item}</td>
                    <td>{l.proof}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <dl className="quote-total">
              <div>
                <dt>{q.availability}</dt>
                <dd>{q.availabilityValue}</dd>
              </div>
              <div>
                <dt>{q.start}</dt>
                <dd>{q.startValue}</dd>
              </div>
            </dl>
          </figure>
        </section>

        <section id="werk" className="section wrap" aria-labelledby="werk-title">
          <h2 id="werk-title">{t.work.title}</h2>
          <p className="section-lead">{t.work.lead}</p>

          <article className="case case-feature">
            <CaseText c={facadso} />
            <div className="case-media facadso-media">
              <div className="browser">
                <div className="browser-bar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <em>facadso.be</em>
                </div>
                <img src="/work/facadso-dashboard.webp" alt={t.work.facadsoAlt[0]} width={1440} height={900} loading="lazy" />
              </div>
              <img className="phone" src="/work/facadso-mobile.webp" alt={t.work.facadsoAlt[1]} width={414} height={860} loading="lazy" />
            </div>
          </article>

          <article className="case">
            <CaseText c={memo} />
            <div className="case-media">
              <ArchitectureDiagram l={t.work.diagram} />
            </div>
          </article>

          <article className="case">
            <CaseText c={meetmatch} />
            <div className="case-media">
              <RegressionBars l={t.work.regression} />
            </div>
          </article>

          <article className="case">
            <CaseText c={caw} />
            <div className="case-media">
              <div className="browser">
                <div className="browser-bar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <em>fellysbeautyclinic.be</em>
                </div>
                <img src="/work/fellys.webp" alt={t.work.fellysAlt} width={946} height={929} loading="lazy" />
              </div>
            </div>
          </article>
        </section>

        <section id="ervaring" className="section wrap" aria-labelledby="ervaring-title">
          <h2 id="ervaring-title">{t.experience.title}</h2>
          <ol className="timeline">
            {t.experience.items.map((e) => (
              <li key={e.role + e.period}>
                <p className="period">{e.period}</p>
                <div>
                  <h3>
                    {e.role} <span>{e.org}</span>
                  </h3>
                  <p>{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="stack" className="section wrap" aria-labelledby="stack-title">
          <h2 id="stack-title">{t.stack.title}</h2>
          <dl className="stack">
            {t.stack.groups.map((g) => (
              <div key={g.name}>
                <dt>{g.name}</dt>
                <dd>{g.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="wrap contact-inner">
            <div>
              <h2 id="contact-title">{t.contactSection.title}</h2>
              <p>{t.contactSection.text}</p>
              <p className="muted">{t.contactSection.availability}</p>
            </div>
            <div className="contact-links">
              <a className="btn btn-primary" href={`mailto:${contact.email}`}>
                {t.contactSection.mail}
              </a>
              <ul>
                <li>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
                <li>
                  <a href={contact.phoneHref}>{contact.phone}</a>
                </li>
                <li>
                  <a href={contact.linkedin}>LinkedIn</a>
                </li>
                <li>
                  <a href={contact.github}>GitHub</a>
                </li>
                <li>
                  <a href="/cv/CV-Metehan-Akkuyu-NL.pdf" download>
                    {t.contactSection.cvNl}
                  </a>
                </li>
                <li>
                  <a href="/cv/CV-Metehan-Akkuyu-EN.pdf" download>
                    {t.contactSection.cvEn}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer wrap">
        <p>
          © 2026 Metehan Akkuyu. <a href="https://github.com/metehanakkuyu/metehanakkuyu.github.io">{t.footer}</a>
        </p>
      </footer>
    </>
  );
}

function CaseText({ c }: { c: (typeof dict)["nl"]["work"]["cases"][number] }) {
  return (
    <div className="case-text">
      <p className="case-org">
        {c.org}
        <span>{c.period}</span>
      </p>
      <h3>{c.title}</h3>
      <p>{c.intro}</p>
      <ul className="points">
        {c.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <ul className="tags" aria-label="Stack">
        {c.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      {c.link && (
        <a className="case-link" href={c.link.href}>
          {c.link.label}
        </a>
      )}
      {c.note && <p className="note">{c.note}</p>}
    </div>
  );
}
