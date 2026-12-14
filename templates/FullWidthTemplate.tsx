import React from 'react'

interface MediaFile {
  id?: number
  name?: string
  url?: string
  alt?: string
  alternativeText?: string
}

interface ContentSection {
  id?: number
  heading?: string
  text?: string
  image?: MediaFile
  cta_text?: string
  cta_link?: string
  layout?: string
}

interface PageData {
  title: string
  slug: string
  content?: string
  seo_title?: string
  seo_description?: string
  html_head?: string
  hero_title?: string
  hero_subtitle?: string
  hero_badge?: string
  hero_image?: MediaFile
  cta_text?: string
  cta_link?: string
  sections?: ContentSection[]
  template?: string
  faq_title?: string
  FAQ?: { id?: number; question: string; answer: string }[]
}

interface SiteData {
  name: string
  url: string
  site_name?: string
  accent_color?: string
  footer_text?: string
  allow_indexing?: boolean
  logo?: MediaFile
  login_text?: string
  register_text?: string
  redirect_link?: string
  pages?: PageData[]
  header_menu?: any[]
  footer_menu?: any[]
}

const getMediaAlt = (media?: MediaFile | null, fallback = '') => {
  if (!media) return fallback
  return media.alt || media.alternativeText || media.name || fallback
}

const styles = `
  .nj2g9at7vf8e {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #0a0a0a;
    color: #fff;
    min-height: 100vh;
  }

  .pnbqhmzzvci6 {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    padding: 1.5rem 3rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 100;
    background: rgba(10, 10, 10, 0.9);
    backdrop-filter: blur(20px);
  }

  .as46etflncti {
    font-size: 1.25rem;
    font-weight: 700;
    color: #fff;
    text-decoration: none;
  }

  .oe5mabiyrtjd {
    display: flex;
    gap: 2.5rem;
    align-items: center;
  }

  .oe5mabiyrtjd a {
    color: rgba(255,255,255,0.7);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: color 0.3s;
  }

  .oe5mabiyrtjd a:hover {
    color: #fff;
  }

  .rdt4456pm3uu {
    min-height: 100vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
  }

  .fx70e06rjmsq {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
  }

  .ui7njizy3nig {
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.7) 50%, rgba(10,10,10,0.3) 100%);
  }

  .ut97d8m8mghy {
    position: relative;
    padding: 0 3rem;
    max-width: 50%;
  }

  .piiknb654zzs {
    display: inline-block;
    background: linear-gradient(135deg, #ff6b6b, #ff8e53);
    color: #fff;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 1.5rem;
  }

  .rdt4456pm3uu h1 {
    font-size: 4.5rem;
    font-weight: 700;
    line-height: 1.05;
    margin-bottom: 1.5rem;
    letter-spacing: -0.03em;
  }

  .rdt4456pm3uu p {
    font-size: 1.25rem;
    color: rgba(255,255,255,0.7);
    line-height: 1.7;
    margin-bottom: 2.5rem;
    max-width: 500px;
  }

  .e9aovvju1lxi {
    display: inline-block;
    background: #fff;
    color: #0a0a0a;
    padding: 1rem 2.5rem;
    font-size: 1rem;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.3s, box-shadow 0.3s;
  }

  .e9aovvju1lxi:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(255,255,255,0.2);
  }

  .vfw2dythl05n {
    background: transparent;
    border: 1px solid rgba(255,255,255,0.3);
    color: #fff;
    margin-left: 1rem;
  }

  .vfw2dythl05n:hover {
    background: rgba(255,255,255,0.1);
    box-shadow: none;
  }

  .owp3dv1ktbmq {
    min-height: 100vh;
    display: flex;
    position: relative;
  }

  .owp3dv1ktbmq:nth-child(even) {
    flex-direction: row-reverse;
  }

  .j1iso0up2e35 {
    width: 50%;
    background-size: cover;
    background-position: center;
  }

  .hx8wkvagurcw {
    width: 50%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 4rem 5rem;
    background: #0a0a0a;
  }

  .owp3dv1ktbmq:nth-child(even) .hx8wkvagurcw {
    background: #111;
  }

  .owp3dv1ktbmq h2 {
    font-size: 3rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    letter-spacing: -0.02em;
  }

  .ll0nl1a4oi90 {
    font-size: 1.125rem;
    color: rgba(255,255,255,0.7);
    line-height: 1.8;
  }

  .owp3dv1ktbmq .e9aovvju1lxi {
    margin-top: 2.5rem;
    align-self: flex-start;
  }

  .nda0qfd7bd4y {
    padding: 6rem 3rem;
    max-width: 900px;
    margin: 0 auto;
  }

  .nda0qfd7bd4y h2 {
    font-size: 2rem;
    margin-bottom: 1.5rem;
  }

  .k7xm52bvwdf3 {
    font-size: 1.125rem;
    line-height: 1.9;
    color: rgba(255,255,255,0.8);
  }

  .k7xm52bvwdf3 h2, .k7xm52bvwdf3 h3 {
    color: #fff;
    margin: 2.5rem 0 1rem;
  }

  .k7xm52bvwdf3 p {
    margin-bottom: 1.5rem;
  }

  .k7xm52bvwdf3 a {
    color: #ff8e53;
  }

  .b6luzrhfg840 {
    background: #050505;
    padding: 4rem 3rem;
    text-align: center;
  }

  .jr62uykqgkms {
    color: rgba(255,255,255,0.4);
    font-size: 0.875rem;
  }

  .a99ipd9ngw20 {
    padding: 6rem 3rem;
    background: #111;
  }

  .x8kgmma03n1t {
    max-width: 900px;
    margin: 0 auto;
  }

  .a99ipd9ngw20 h2 {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 3rem;
    text-align: center;
  }

  .hmc8ttpy2bhs {
    background: #1a1a1a;
    border: 1px solid #222;
    padding: 1.5rem 2rem;
    margin-bottom: 1rem;
  }

  .vwq51j3uoc3m {
    font-size: 1.125rem;
    font-weight: 600;
    color: #fff;
    margin-bottom: 0.75rem;
  }

  .ozmjglsgbtdv {
    color: rgba(255,255,255,0.6);
    line-height: 1.7;
  }

  @media (max-width: 1024px) {
    .rdt4456pm3uu h1 { font-size: 3rem; }
    .ut97d8m8mghy { max-width: 70%; }
    .owp3dv1ktbmq { flex-direction: column !important; min-height: auto; }
    .j1iso0up2e35 { width: 100%; height: 50vh; }
    .hx8wkvagurcw { width: 100%; padding: 3rem 2rem; }
    .owp3dv1ktbmq h2 { font-size: 2rem; }
  }

  @media (max-width: 768px) {
    .rdt4456pm3uu h1 { font-size: 2.25rem; }
    .ut97d8m8mghy { max-width: 100%; padding: 0 1.5rem; }
    .oe5mabiyrtjd { display: none; }
    .pnbqhmzzvci6 { padding: 1rem 1.5rem; }
    .vfw2dythl05n { margin-left: 0; margin-top: 1rem; display: block; }
  }
`

export default function FullWidthTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="nj2g9at7vf8e">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="pnbqhmzzvci6">
        <a href="/" className="as46etflncti">
          {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '36px'}} /> : siteName}
        </a>
        <nav className="oe5mabiyrtjd">
          <a href="/">Home</a>
          {site.pages?.map((p, i) => (
            <a key={i} href={`/${p.slug}`}>{p.title}</a>
          ))}
          {site.redirect_link && (
            <a href={site.redirect_link} className="e9aovvju1lxi" style={{padding: '0.6rem 1.5rem', fontSize: '0.85rem'}}>
              {site.register_text || 'Sign Up'}
            </a>
          )}
        </nav>
      </header>

      <section className="rdt4456pm3uu">
        {page.hero_image?.url && (
          <div className="fx70e06rjmsq" style={{ backgroundImage: `url(${page.hero_image.url})` }} />
        )}
        <div className="ui7njizy3nig" />
        <div className="ut97d8m8mghy">
          {page.hero_badge && <span className="piiknb654zzs">{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p>{page.hero_subtitle}</p>}
          <div>
            {page.cta_text && page.cta_link && (
              <a href={page.cta_link} className="e9aovvju1lxi">{page.cta_text}</a>
            )}
            {site.login_text && site.redirect_link && (
              <a href={site.redirect_link} className="e9aovvju1lxi vfw2dythl05n">{site.login_text}</a>
            )}
          </div>
        </div>
      </section>

      {page.content && (
        <div className="nda0qfd7bd4y">
          <div className="k7xm52bvwdf3" dangerouslySetInnerHTML={{ __html: page.content }} />
        </div>
      )}

      {page.sections?.map((section, index) => (
        <section key={section.id || index} className="owp3dv1ktbmq">
          {section.image?.url ? (
            <div className="j1iso0up2e35" style={{ backgroundImage: `url(${section.image.url})` }} />
          ) : (
            <div className="j1iso0up2e35" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }} />
          )}
          <div className="hx8wkvagurcw">
            {section.heading && <h2>{section.heading}</h2>}
            {section.text && <div className="ll0nl1a4oi90" dangerouslySetInnerHTML={{ __html: section.text }} />}
            {section.cta_text && section.cta_link && (
              <a href={section.cta_link} className="e9aovvju1lxi">{section.cta_text}</a>
            )}
          </div>
        </section>
      ))}

      {page.FAQ && page.FAQ.length > 0 && (
        <section className="a99ipd9ngw20">
          <div className="x8kgmma03n1t">
            {page.faq_title && <h2>{page.faq_title}</h2>}
            {page.FAQ.map((item, index) => (
              <div key={item.id || index} className="hmc8ttpy2bhs">
                <div className="vwq51j3uoc3m">{item.question}</div>
                <div className="ozmjglsgbtdv">{item.answer}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="b6luzrhfg840">
        <p className="jr62uykqgkms">
          {site.footer_text || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
        </p>
      </footer>
    </div>
  )
}
