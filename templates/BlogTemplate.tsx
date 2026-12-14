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
  .qmdsahpcasi7 {
    font-family: 'Georgia', 'Times New Roman', serif;
    background: #fafafa;
    color: #333;
    min-height: 100vh;
  }

  .wsz03lm4qw4g {
    background: #fff;
    border-bottom: 1px solid #eee;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .zn8silstmtxj {
    max-width: 700px;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .vi0cbhvgkuas {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.25rem;
    font-weight: 700;
    color: #1a1a1a;
    text-decoration: none;
  }

  .b9qf3p295keb {
    display: flex;
    gap: 1.5rem;
  }

  .b9qf3p295keb a {
    color: #666;
    text-decoration: none;
    font-size: 0.9rem;
    transition: color 0.3s;
  }

  .b9qf3p295keb a:hover {
    color: #1a1a1a;
  }

  .zr0y7ii4jkoo {
    max-width: 700px;
    margin: 0 auto;
    padding: 3rem 1.5rem;
  }

  .stc3x5jt4amw {
    margin-bottom: 3rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid #eee;
  }

  .vsp2mcawmet4 {
    display: inline-block;
    background: #f0f0f0;
    color: #666;
    padding: 0.25rem 0.75rem;
    border-radius: 4px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 1rem;
  }

  .zr0y7ii4jkoo h1 {
    font-size: 2.5rem;
    line-height: 1.2;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 400;
  }

  .gd8bjzqal3ix {
    font-size: 1.25rem;
    color: #666;
    line-height: 1.6;
    font-style: italic;
  }

  .jgpoqjmhw601 {
    width: 100%;
    margin: 2rem 0;
    border-radius: 8px;
  }

  .pwrh5w0lulpp {
    font-size: 1.125rem;
    line-height: 1.9;
    color: #444;
  }

  .pwrh5w0lulpp h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin: 3rem 0 1.5rem;
    font-weight: 400;
  }

  .pwrh5w0lulpp h3 {
    font-size: 1.375rem;
    color: #1a1a1a;
    margin: 2.5rem 0 1rem;
    font-weight: 600;
  }

  .pwrh5w0lulpp p {
    margin-bottom: 1.75rem;
  }

  .pwrh5w0lulpp a {
    color: #0066cc;
    text-decoration: underline;
  }

  .pwrh5w0lulpp blockquote {
    border-left: 3px solid #ddd;
    padding-left: 1.5rem;
    margin: 2rem 0;
    font-style: italic;
    color: #666;
  }

  .pwrh5w0lulpp ul, .pwrh5w0lulpp ol {
    margin: 1.5rem 0;
    padding-left: 1.5rem;
  }

  .pwrh5w0lulpp li {
    margin-bottom: 0.75rem;
  }

  .pwrh5w0lulpp img {
    max-width: 100%;
    border-radius: 8px;
    margin: 2rem 0;
  }

  .jtzhpyob9sxj {
    margin: 3rem 0;
    padding: 2rem;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  }

  .jtzhpyob9sxj h2 {
    font-size: 1.5rem;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 600;
    font-family: 'Space Grotesk', sans-serif;
  }

  .mvhuqtlysm0r {
    color: #555;
    line-height: 1.8;
  }

  .jtzhpyob9sxj img {
    width: 100%;
    border-radius: 8px;
    margin-top: 1.5rem;
  }

  .oiypqn23o0j4 {
    display: inline-block;
    background: #1a1a1a;
    color: #fff;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.9rem;
    text-decoration: none;
    margin-top: 1rem;
    transition: background 0.3s;
  }

  .oiypqn23o0j4:hover {
    background: #333;
  }

  .ffuffehfnylu {
    background: #fff;
    border-top: 1px solid #eee;
    padding: 2rem;
    text-align: center;
    color: #999;
    font-size: 0.875rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .tsxywuboy4uz {
    margin: 3rem 0;
  }

  .tsxywuboy4uz h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin-bottom: 1.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .qg9jr09tswcj {
    padding: 1.5rem 0;
    border-bottom: 1px solid #eee;
  }

  .gvd4hudzqtqv {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 0.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .md4vcc7qyfv3 {
    color: #555;
    line-height: 1.7;
  }

  @media (max-width: 768px) {
    .zr0y7ii4jkoo h1 { font-size: 1.75rem; }
    .pwrh5w0lulpp { font-size: 1rem; }
    .b9qf3p295keb { display: none; }
  }
`

export default function BlogTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="qmdsahpcasi7">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="wsz03lm4qw4g">
        <div className="zn8silstmtxj">
          <a href="/" className="vi0cbhvgkuas">
            {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '32px'}} /> : siteName}
          </a>
          <nav className="b9qf3p295keb">
            <a href="/">Home</a>
            {site.pages?.map((p, i) => (
              <a key={i} href={`/${p.slug}`}>{p.title}</a>
            ))}
          </nav>
        </div>
      </header>

      <article className="zr0y7ii4jkoo">
        <header className="stc3x5jt4amw">
          {page.hero_badge && <span className="vsp2mcawmet4">{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p className="gd8bjzqal3ix">{page.hero_subtitle}</p>}
        </header>

        {page.hero_image?.url && (
          <img src={page.hero_image.url} alt={getMediaAlt(page.hero_image, page.title)} className="jgpoqjmhw601" />
        )}

        {page.content && (
          <div className="pwrh5w0lulpp" dangerouslySetInnerHTML={{ __html: page.content }} />
        )}

        {page.sections?.map((section, index) => (
          <div key={section.id || index} className="jtzhpyob9sxj">
            {section.heading && <h2>{section.heading}</h2>}
            {section.text && <div className="mvhuqtlysm0r" dangerouslySetInnerHTML={{ __html: section.text }} />}
            {section.image?.url && <img src={section.image.url} alt={getMediaAlt(section.image, section.heading || '')} />}
            {section.cta_text && section.cta_link && (
              <a href={section.cta_link} className="oiypqn23o0j4">{section.cta_text}</a>
            )}
          </div>
        ))}

        {page.cta_text && page.cta_link && (
          <div style={{textAlign: 'center', marginTop: '3rem'}}>
            <a href={page.cta_link} className="oiypqn23o0j4">{page.cta_text}</a>
          </div>
        )}
        {page.FAQ && page.FAQ.length > 0 && (
          <div className="tsxywuboy4uz">
            {page.faq_title && <h2>{page.faq_title}</h2>}
            {page.FAQ.map((item, index) => (
              <div key={item.id || index} className="qg9jr09tswcj">
                <div className="gvd4hudzqtqv">{item.question}</div>
                <div className="md4vcc7qyfv3">{item.answer}</div>
              </div>
            ))}
          </div>
        )}
      </article>

      <footer className="ffuffehfnylu">
        {site.footer_text || `© ${new Date().getFullYear()} ${siteName}`}
      </footer>
    </div>
  )
}
