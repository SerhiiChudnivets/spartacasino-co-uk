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
  .kpeycd7txhwd {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #1a1a2e;
    color: #f5f5f5;
    min-height: 100vh;
  }

  .d5j3sbjyiajv {
    background: rgba(26, 26, 46, 0.95);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid #2a2a4a;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .z8792emlv45q {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .k5x5azg6fpcx {
    font-size: 1.5rem;
    font-weight: 700;
    color: #ffd700;
    text-decoration: none;
  }

  .vkse66hhaewc {
    display: flex;
    gap: 1.5rem;
  }

  .vkse66hhaewc a {
    color: #a0a0a0;
    text-decoration: none;
    transition: color 0.3s;
  }

  .vkse66hhaewc a:hover {
    color: #ffd700;
  }

  .va9s7uka421c {
    padding: 4rem 1rem;
    text-align: center;
    background: linear-gradient(180deg, #2a2a4a 0%, #1a1a2e 100%);
    position: relative;
  }

  .qb5v7vqwo8aj {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    opacity: 0.2;
  }

  .rjic3hf5akc3 {
    position: relative;
    max-width: 800px;
    margin: 0 auto;
  }

  .va9s7uka421c h1 {
    font-size: 3rem;
    color: #ffd700;
    margin-bottom: 1rem;
  }

  .va9s7uka421c p {
    font-size: 1.25rem;
    color: #a0a0a0;
    margin-bottom: 2rem;
  }

  .uspuezp7om7o {
    display: inline-block;
    background: #ffd700;
    color: #1a1a2e;
    padding: 0.75rem 2rem;
    border-radius: 8px;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.3s, opacity 0.3s;
  }

  .uspuezp7om7o:hover {
    transform: translateY(-2px);
    opacity: 0.9;
  }

  .a2rxdzr1hjsv {
    max-width: 900px;
    margin: 0 auto;
    padding: 3rem 1rem;
  }

  .a2rxdzr1hjsv h1, .a2rxdzr1hjsv h2, .a2rxdzr1hjsv h3 {
    color: #ffd700;
    margin: 2rem 0 1rem;
  }

  .a2rxdzr1hjsv p {
    color: #c0c0c0;
    line-height: 1.8;
    margin-bottom: 1.5rem;
  }

  .a2rxdzr1hjsv a {
    color: #ffd700;
  }

  .of2yno69penl {
    padding: 3rem 1rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .osxfn4iizo5a {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: center;
  }

  .osxfn4iizo5a.wzdp4kmcc6s9 {
    direction: rtl;
  }

  .osxfn4iizo5a.wzdp4kmcc6s9 > * {
    direction: ltr;
  }

  .of2yno69penl h2 {
    font-size: 2rem;
    color: #ffd700;
    margin-bottom: 1rem;
  }

  .of2yno69penl p {
    color: #a0a0a0;
    line-height: 1.8;
  }

  .of2yno69penl img {
    width: 100%;
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
  }

  .ljlifaeoij26 {
    background: #0f0f1a;
    border-top: 1px solid #2a2a4a;
    padding: 2rem 1rem;
    text-align: center;
    color: #606060;
  }

  .lcu26yfsmx3t {
    max-width: 900px;
    margin: 0 auto;
    padding: 3rem 1rem;
  }

  .lcu26yfsmx3t h2 {
    font-size: 2rem;
    color: #ffd700;
    margin-bottom: 2rem;
    text-align: center;
  }

  .vnwtohzpbv7e {
    background: #1e1e3a;
    border: 1px solid #2a2a4a;
    border-radius: 8px;
    margin-bottom: 1rem;
    padding: 1.25rem 1.5rem;
  }

  .rosqe6kie84b {
    font-size: 1.125rem;
    font-weight: 600;
    color: #ffd700;
    margin-bottom: 0.75rem;
  }

  .s0xksekchdjs {
    color: #a0a0a0;
    line-height: 1.7;
  }

  @media (max-width: 768px) {
    .va9s7uka421c h1 { font-size: 2rem; }
    .osxfn4iizo5a { grid-template-columns: 1fr; }
    .vkse66hhaewc { display: none; }
  }
`

export default function DefaultTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="kpeycd7txhwd">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="d5j3sbjyiajv">
        <div className="z8792emlv45q">
          <a href="/" className="k5x5azg6fpcx">
            {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '40px'}} /> : siteName}
          </a>
          <nav className="vkse66hhaewc">
            <a href="/">Home</a>
            {site.pages?.map((p, i) => (
              <a key={i} href={`/${p.slug}`}>{p.title}</a>
            ))}
          </nav>
        </div>
      </header>

      <section className="va9s7uka421c">
        {page.hero_image?.url && (
          <div className="qb5v7vqwo8aj" style={{ backgroundImage: `url(${page.hero_image.url})` }} />
        )}
        <div className="rjic3hf5akc3">
          {page.hero_badge && <span style={{background: 'rgba(255,215,0,0.2)', color: '#ffd700', padding: '0.25rem 1rem', borderRadius: '20px', fontSize: '0.875rem'}}>{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p>{page.hero_subtitle}</p>}
          {page.cta_text && page.cta_link && (
            <a href={page.cta_link} className="uspuezp7om7o">{page.cta_text}</a>
          )}
        </div>
      </section>

      {page.content && (
        <div className="a2rxdzr1hjsv" dangerouslySetInnerHTML={{ __html: page.content }} />
      )}

      {page.sections?.map((section, index) => (
        <section key={section.id || index} className="of2yno69penl">
          <div className={`osxfn4iizo5a ${section.layout === 'text-right' ? 'wzdp4kmcc6s9' : ''}`}>
            <div>
              {section.heading && <h2>{section.heading}</h2>}
              {section.text && <div dangerouslySetInnerHTML={{ __html: section.text }} />}
              {section.cta_text && section.cta_link && (
                <a href={section.cta_link} className="uspuezp7om7o" style={{marginTop: '1rem'}}>{section.cta_text}</a>
              )}
            </div>
            {section.image?.url && (
              <div>
                <img src={section.image.url} alt={getMediaAlt(section.image, section.heading || '')} />
              </div>
            )}
          </div>
        </section>
      ))}

      {page.FAQ && page.FAQ.length > 0 && (
        <div className="lcu26yfsmx3t">
          {page.faq_title && <h2>{page.faq_title}</h2>}
          {page.FAQ.map((item, index) => (
            <div key={item.id || index} className="vnwtohzpbv7e">
              <div className="rosqe6kie84b">{item.question}</div>
              <div className="s0xksekchdjs">{item.answer}</div>
            </div>
          ))}
        </div>
      )}

      <footer className="ljlifaeoij26">
        {site.footer_text || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
      </footer>
    </div>
  )
}
