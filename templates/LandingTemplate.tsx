import React, {useEffect, useState} from 'react'
import Head from "next/head";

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

interface FooterImage {
  id?: number
  link?: string
  alt?: string
  image_alt?: string
  image?: string | MediaFile | MediaFile[] | null
}

interface PageData {
  // Базові поля
  name: string
  html_head?: string
  htmlHead?: string
  htmlhead?: string
  url: string
  template?: string
  language_code: string
  allow_indexing: boolean
  redirect_404s_to_homepage: boolean
  use_www_version: boolean
  breadcrumbs?: boolean
  seo_title?: string
  seoTitle?: string
  seo_description?: string
  seoDescription?: string


  // Уніфіковані поля шаблонів
  site_name?: string
  hero_title?: string
  heroTitle?: string
  hero_subtitle?: string
  heroSubtitle?: string
  heroImage?: string | MediaFile | MediaFile[] | null
  hero_image?: string | MediaFile | MediaFile[] | null
  hero_badge?: string
  cta_text?: string
  logo?: { url: string; name?: string; alt?: string; alternativeText?: string } | null
  accent_color?: string
  tagline?: string
  features_list?: string
  footer_text?: string
  popup_text?: string
  popupText?: string
  faq_title?:string
  login_text?: string
  register_text?: string
  slots_title?: string
  bonus_title?: string
  get_bonus_btn_text?: string
  redirect_link?: string
  home_name?: string

  // Колірні теми
  main_background?: string
  secondary_background?: string
  button_background?: string
  button_text?: string
  button_text_color?: string
  text_color?: string
  color_highlight_text?: string
  color_main_btn_text?: string

  // Rich text content
  content?: string

  // Repeatable components


  // Metadata
  _generated_at?: string
  _version?: string

  // Allow any other fields
  [key: string]: any
  cta_link?: string
  sections?: ContentSection[]
  FAQ?: { id?: number; question: string; answer: string }[]
  faq?: { id?: number; question: string; answer: string }[]
  footer_images?: FooterImage[]
  footerImages?: FooterImage[]
}

interface SiteData {
  // Базові поля
  name: string
  html_head?: string
  htmlHead?: string
  htmlhead?: string
  url: string
  template?: string
  language_code: string
  allow_indexing: boolean
  redirect_404s_to_homepage: boolean
  use_www_version: boolean
  breadcrumbs?: boolean
  seo_title?: string
  seoTitle?: string
  seo_description?: string
  seoDescription?: string

  // Уніфіковані поля шаблонів
  site_name?: string
  hero_title?: string
  heroTitle?: string
  hero_subtitle?: string
  heroSubtitle?: string
  heroImage?: string | MediaFile | MediaFile[] | null
  hero_image?: string | MediaFile | MediaFile[] | null
  hero_badge?: string
  cta_text?: string
  logo?: { url: string; name?: string } | null
  accent_color?: string
  tagline?: string
  features_list?: string
  footer_text?: string
  popup_text?: string
  popupText?: string
  faq_title?:string
  login_text?: string
  register_text?: string
  slots_title?: string
  bonus_title?: string
  get_bonus_btn_text?: string
  redirect_link?: string
  home_name?: string

  // Колірні теми
  main_background?: string
  secondary_background?: string
  button_background?: string
  button_text?: string
  button_text_color?: string
  text_color?: string
  color_highlight_text?: string
  color_main_btn_text?: string

  // Rich text content
  content?: string

  // Repeatable components


  // Metadata
  _generated_at?: string
  _version?: string

  // Allow any other fields
  [key: string]: any
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  html, body {
  
  width: 100%;
}

  body {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: var(--background);
    color: var(--foreground);
    line-height: 1.6;
  }

  .shobyinl9d1e {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  /* Header Styles */
  .i4dwki0bla2q {
    position: sticky;
    top: 0;
    z-index: 50;
    background: var(--secondary);
    backdrop-filter: blur(12px);
   
  }

  .tv4dm0t88zxw {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 0;
  }
  
  .nam08lzalaqt {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .jdem0s70yjuv{
    width: 100%;
    height: 45px;
  }
  .logo-icon {
    width: 2rem;
    height: 2rem;
    color: var(--button-bg);
  }

  .nfdgccpswxyc {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--button-bg);
  }

  .dh6cjzc86ulj {
    display: flex;
    gap: 0.75rem;
  }

  .etwoep3llk2b,
  .nqpse15flwk9 {
    display: none;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    height: 2.5rem;
    border: 1px solid var(--border);
    border-radius: 0.5rem;
    background: transparent;
    color: var(--foreground);
    cursor: pointer;
  }

  .kcgabsvasovk {
    padding: 0.5rem 1.5rem;
    font-weight: 600;
    border-radius: calc(var(--radius) * 1);
    cursor: pointer;
    transition: all 0.3s;
    border: none;
    font-size: 0.95rem;
  }

  .kzpc5gh6t32n {
    background: transparent;
    border: 1px solid var(--primary);
    color: var(--primary);
  }

  .kzpc5gh6t32n:hover {
    background: var(--primary);
    color: var(--primary-foreground);
  }

  .flxpravobizm {
    background: var(--button-bg);
    color: var(--button-text-color);
  }

  .flxpravobizm:hover {
    opacity: 0.9;
  }

  .qp4r3lk4gdxe {
    padding: 1rem 2rem;
    font-size: 1.125rem;
  }

  /* Navigation Styles */
  .ac2jmhxzkj0c li{
    list-style-type: none;
  }

  .ac2jmhxzkj0c {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2rem;
    overflow-x: auto;
     color: var(--primary);
  }

  .yykb9dw5azmq {
    position: relative;
  }

  .dazyk1ipb9te {
    color: var(--muted-foreground);
    text-decoration: none;
    font-weight: 500;
    white-space: nowrap;
    transition: color 0.3s;
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }

  .dazyk1ipb9te:hover {
    color: var(--primary);
  }

  .koq83kzkdi38 {
    font-size: 10px;
    transition: transform 0.3s;
  }

  .yykb9dw5azmq:hover .koq83kzkdi38 {
    transform: rotate(180deg);
  }

  .rjva45l46vm2 {
    position: absolute;
    top: 100%;
    left: 0;
    background: var(--secondary);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 0.5rem 0;
    min-width: 200px;
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }

  .yykb9dw5azmq:hover .rjva45l46vm2 {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .rjva45l46vm2 a {
    display: block;
    color: var(--muted-foreground);
    text-decoration: none;
    padding: 0.5rem 1rem;
    transition: all 0.3s;
    white-space: nowrap;
  }

  .rjva45l46vm2 a:hover {
    background: var(--accent);
    color: var(--primary);
  }

  .ra9tcpw1l1ch .ac2jmhxzkj0c {
    padding: 1rem 0;
    font-size: 0.875rem;
  }

  .ra9tcpw1l1ch .dazyk1ipb9te {
    font-size: 0.875rem;
  }


  /* Hero Banner Styles */
  .laukuz1ues3z {
    background: var(--background);
    color: var(--foreground);
    padding: 1rem 0 0;
  }

  .wvxeyy4ywkt7 {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    color: var(--foreground);
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.5;
  }

  .wvxeyy4ywkt7 a {
    color: var(--primary);
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .wvxeyy4ywkt7 a:hover {
    color: color-mix(in srgb, var(--primary) 82%, #000);
  }

  .lynxqp6r9fzn,
  .fyb1kk9tb4c5 {
    color: var(--foreground);
  }

  .fdu2cflzqpw1 {
    position: relative;
    width: 100%;
    height: auto;
    overflow: hidden;
    padding: 5rem;
    background-size: cover;
    background-position: center center; 
  }

  .qrj5sj29peuj {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .ipe9vk8xobcx {
    position: absolute;
    inset: 0;
    
  }
  
  .wsi960inmu3m { 
    position: absolute;
    background: linear-gradient(180deg, rgba(25, 25, 25, 0.00) 0%, #191919 100%); 
    height: 30px;
    width: 100%;
    bottom: -1px; 
    left: 0;
    z-index: 1; 
  }
  
  .ql1a90pctltx{
    background: rgba(0, 0, 0, 0.75);
    padding: 1.5rem;
    border-radius: 1rem;
    margin-bottom:1rem;
  }

  .kkud9zmu969v {
    position: relative;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    max-width: 40rem;
  }
 

  .c7rkc9oteqcx {
    display: inline-block;
    background: rgba(0, 0, 0, 0.8);
    color: var(--primary);
    padding: 0.25rem 1rem;
    border-radius: 9999px;
    font-size: 0.875rem;
    font-weight: 600;
    margin-bottom: 1rem;
    width: fit-content;
  }

  .m7ay8jvgh43f {
    font-size: 3.5rem;
    font-weight: 700;
    color: var(--primary);
    margin-bottom: 1rem;
    line-height: 1.1;
  }

  .wnbw0nr7jwhv {
   
  }

  .snldsefsvnch {
    font-size: 1.25rem;
    color: var(--primary);
    margin-bottom: 0.5rem;
  }

  .qyapkvbgqzfa {
    color: var(--muted-foreground);
    margin-bottom: 2rem;
  }

  .vu0peuckb3e7 {
    background: var(--cta-bg);
    box-shadow: 0 0 30px hsla(var(--button-bg), 0.4);
  }

  .bkhae2ubn0zz .ttsdn1nbbfvd {
    background: var(--cta-bg);
  }
  
  .ttsdn1nbbfvd{
     color: var(--color-main-btn);
     box-shadow: 0 0 10px var(--primary);
  }

  /* Slots Section */
  .qdq8pl25bnfp {
    padding: 2rem 0 4rem;
    background: var(--background);
  }
  
 .ceqjcnod29g0 {
    background: #00000070;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    gap: 1rem;
    border-radius: 1rem;
}

  .s15anb1oac5y {
    line-height: 1.25;
    text-align: center;
    font-size: 2rem;
    font-weight: 700;
    color: var(--primary);
    margin-bottom: 2rem;
  }

  .jm5yde6ocbi8 {
    position: relative;
  }

  .mrbskfbeat0d {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 50%;
    padding: 0.5rem;
    cursor: pointer;
    transition: all 0.3s;
  }

  .mrbskfbeat0d:hover {
    background: var(--secondary);
  }

  .mrbskfbeat0d:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  .jcjazrokax6r {
    left: -1rem;
  }

  .upqwdoqmt11v {
    right: -1rem;
  }

  .e9jg25nzp6a7 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    padding: 0 2rem;
  }

  .ieiak2n0dzr0 {
    position: relative;
    border-radius: 0.75rem;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.3s;
  }

  .ieiak2n0dzr0:hover {
    transform: scale(1.05);
  }

  .tjqxpfq9e5gq {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
  }

  .bzkjaoqimf04 {
    position: absolute;
    inset: 0;
    background: hsla(var(--background), 0.8);
    opacity: 0;
    transition: opacity 0.3s;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
  }

  .ieiak2n0dzr0:hover .bzkjaoqimf04 {
    opacity: 1;
  }

  .wi53mnja7aql {
    color: var(--primary);
    font-weight: 700;
    font-size: 1.125rem;
  }

  /* Bonuses Section */
  .rz0dxwy8embz {
    padding: 2rem 0 4rem;
    background: var(--secondary);
  }

  .keciu9nmsw6u {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    padding: 0 2rem;
  }

  .vkymoy16s3ke {
    display: flex;
    flex-direction: column;
    height: 100%;
    border-radius: 0.75rem;
    overflow: hidden;
    border: 1px solid var(--border);
    transition: all 0.3s;
    background: var(--background);
  }
  .vkymoy16s3ke img{
    max-width: 100%;
    max-height: 80px;
    object-fit: cover;
  }

  .vkymoy16s3ke:hover {
    border-color: var(--primary);
    box-shadow: 0 0 20px hsla(var(--primary), 0.2);
  }

  .rx0h3st73h7x {
    height: 6rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #00000070;
  }

  .jz4is8l0qdcp {
    width: 3rem;
    height: 3rem;
    color: white;
  }

  .pkmhbf3h1s4f {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    flex: 1;
    text-align: center;
    background: var(--background);
    border-radius: 0 0 0.75rem 0.75rem;
  }

  .tb14cjcneo6c {
    color: var(--primary);
    font-weight: 700;
    font-size: 1.125rem;
    margin-bottom: 0.25rem;
  }

  .bonus-text {
    color: var(--button-bg);
    font-size: 0.875rem;
    font-weight: 600;
    margin-bottom: 0.75rem;
  }

  .pkmhbf3h1s4f .kcgabsvasovk {
    margin-top: auto;
    border-radius: 0.5rem;
  }

  /* Custom Content Section */
  .fk8jbkslxu76 {
    padding: 2rem 0;
    background: var(--background);
  }

  .p48kflay96ia {
    max-width: none;
    margin: 0 auto;
    padding: 0 2rem; /* aligned with .e9jg25nzp6a7 / .keciu9nmsw6u */
    color: var(--foreground);
    line-height: 1.5;
    font-size: 1rem;
  }

  .p48kflay96ia h1, .p48kflay96ia h2, .p48kflay96ia h3, .p48kflay96ia h4 {
    line-height: 1.25;
    color: var(--primary);
    margin: 1.5rem 0 0.75rem;
    font-weight: 700;
    text-align: center;
  }

  .p48kflay96ia h1 { font-size: 2.5rem; }
  .p48kflay96ia h2 { font-size: 2rem; }
  .p48kflay96ia h3 { font-size: 1.5rem; }

  .p48kflay96ia p {
    margin-bottom: 1rem;
    color: var(--muted-foreground);
    line-height: 1.5;
    font-size: 1rem;
    font-weight: 200;
  }

  .p48kflay96ia a {
    color: var(--button-bg);
    text-decoration: underline;
  }

  .p48kflay96ia a:hover {
    opacity: 0.8;
  }

  .p48kflay96ia img {
    display: block;
    max-width: 100%;
    height: auto;
    object-fit: contain;
    border-radius: 0.5rem;
  }

  .p48kflay96ia ul, .p48kflay96ia ol {
    margin: 1rem 0;
    padding-left: 1.25rem;
    color: var(--muted-foreground);
  }

  .p48kflay96ia table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    margin: 1rem 0;
    background: var(--background);
    border-radius: 10px;
    overflow: hidden;
  }

  .p48kflay96ia thead th {
    background: var(--secondary);
    color: var(--primary);
    text-align: left;
    font-weight: 700;
    font-size: 1rem;
    line-height: 1.4;
    padding: 1rem;
  }

  .p48kflay96ia tbody td {
    color: var(--muted-foreground);
    font-size: 1.05rem;
    line-height: 1.45;
    padding: 0.95rem 1rem;
    vertical-align: top;
    transition: background-color 0.2s ease;
  }

  .p48kflay96ia thead tr {
    border-bottom: 1px solid var(--border);
  }

  .p48kflay96ia tbody tr:not(:last-child) td {
    border-bottom: 1px solid var(--border);
  }

  .p48kflay96ia tbody tr:hover td {
    background: var(--secondary);
    box-shadow: inset 0 0 0 9999px rgba(255, 255, 255, 0.06);
    color: var(--foreground);
  }

 

  .p48kflay96ia li {
    margin-bottom: 0.25rem;
  }

  .p48kflay96ia blockquote {
    border-left: 4px solid var(--primary);
    padding-left: 1.5rem;
    margin: 1.5rem 0;
    font-style: italic;
    color: var(--muted-foreground);
  }
  .lbdmo202barr {
    padding: 0 0 4rem 0;
    background: var(--background);
  }
  .lbdmo202barr .p48kflay96ia{
    line-height: unset;
  } 
  
  .q9ropz87my8d {
    line-height: 1.25;
    font-size: 2rem;
    font-weight: 700;
    color: var(--primary);
    text-align: center;
  }
  
  .l60u62afshvk {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .by4rcj4oyro6 {
    background: var(--card);
    border-radius: 1.75rem;
    padding: 1rem;
    cursor: pointer;
    box-shadow: 0 0 5px var(--primary);
    transition: all 0.3s ease;
  }
  
  .k05k13lb4aax {
    font-size: 1.125rem;
    font-weight: 700;
    color: var(--primary);
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    transition: background 0.3s ease;
  }
  
  .k05k13lb4aax:hover {
    background-color: var(--secondary);
  }
  
  .fwhbgpjcop20 {
    padding: 0; 
    color: var(--muted-foreground);
    line-height: 1.6;
    height: 0;
    overflow: hidden;
    opacity: 0;
    transition: height 0.3s ease-out, opacity 0.3s ease-out;
    max-height: 1000px; 
  }
  
  .fwhbgpjcop20.ygie2qsk4gkt {
    height: auto;
    opacity: 1;
  }
  
  .w5odci2ztlbn {
    display: flex;
    margin-left: 1rem;
    transition: transform 0.3s ease;
  }
  
  .w5odci2ztlbn svg {
    transition: transform 0.3s ease;
  }
  
  
  
  .w5odci2ztlbn.ygie2qsk4gkt {
    transform: rotate(180deg); 
  }


  /* Footer */
  .ra9tcpw1l1ch {
    background: var(--secondary);
    border-top: 1px solid var(--border);
    padding: 2rem 0 7rem 0;
  }

  .cxn2rdux73zr {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .u90hmlrxmx4r {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1.5rem;
  }

  .m46nmgcdf54m {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  .d50ylhgp3exj {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--muted-foreground);
    font-size: 0.875rem;
  }

  .ttm55a53s16q {
    display: flex;
    align-items: center;
    line-height: 0;
    transition: opacity 0.2s ease;
  }

  .ttm55a53s16q:hover {
    opacity: 0.8;
  }

  .tmi7oudo393g {
    display: block;
    max-width: 160px;
    max-height: 42px;
    object-fit: contain;
  }

  .s94totwb5jro {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    border: 2px solid hsl(0 84% 60%);
    color: hsl(0 84% 60%);
    font-weight: 700;
    font-size: 0.875rem;
  }

  .yoqo1otdhkhy {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  .nfuwxtq4871g {
    color: var(--muted-foreground);
    text-decoration: none;
    font-size: 0.875rem;
    transition: color 0.3s;
  }

  .nfuwxtq4871g:hover {
    color: var(--primary);
  }
  
  .x590ocs1kk8l {
    position: relative;
    list-style-type: none;
  }

  .r7auec5vv56o {
    position: absolute;
    top: 100%;
    left: 0;
    background: var(--secondary);
    
    border-radius: 8px;
    padding: 0.5rem 0;
    min-width: 160px;
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }

  .x590ocs1kk8l:hover .r7auec5vv56o {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .r7auec5vv56o a {
    display: block;
    color: var(--muted-foreground);
    text-decoration: none;
    padding: 0.5rem 1rem;
    transition: all 0.3s;
    white-space: nowrap;
  }

  .r7auec5vv56o a:hover {
    background: var(--accent);
    color: var(--primary);
  }

  .rcf1kjbck8n3 {
    padding-top: 1.5rem;
    border-top: 1px solid var(--border);
    text-align: center;
  }

  .gjutg9itom1c {
    color: var(--muted-foreground);
    font-size: 0.875rem;
  }

  /* Bonus Popup */
  .bkhae2ubn0zz {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 50;
    background: var(--card);
    border-top: 1px solid hsla(var(--primary), 0.3);
    box-shadow: 0 -2px 15px var(--primary);
    animation: slideUp 0.3s ease-out;
  }

  .bkhae2ubn0zz.qmm1exwxcvka {
    display: none;
  }

  @keyframes slideUp {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }

  .kg6r86hglz1k {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
    gap: 1rem;
  }

  .rnlt7nq8qd4j {
    font-size: 1.125rem;
    font-weight: 700;
    color: var(--primary);
    flex: 1;
    text-align: center;
  }

  .tpt7gnkrukms {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .x3qg6ulij91m {
    padding: 0.25rem;
    color: var(--muted-foreground);
    background: transparent;
    border: none;
    cursor: pointer;
    transition: color 0.3s;
  }

  .x3qg6ulij91m:hover {
    color: var(--foreground);
  }

  /* Responsive */
  .landing-faq {
    padding: 6rem 2rem;
    background: #fff;
    color: #333;
  }

  .landing-faq-inner {
    max-width: 800px;
    margin: 0 auto;
  }

  .landing-faq h2 {
    font-size: 2.5rem;
    color: #1a1a1a;
    text-align: center;
    margin-bottom: 3rem;
  }

  .landing-faq-item {
    background: #f8f9fa;
    border-radius: 12px;
    padding: 1.5rem 2rem;
    margin-bottom: 1rem;
  }

  .landing-faq-question {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 0.75rem;
  }

  .landing-faq-answer {
    color: #555;
    line-height: 1.7;
  }

  /* Tablets: slots 2 per row instead of 3+1 */
  @media (max-width: 1100px) {
    .e9jg25nzp6a7 { grid-template-columns: repeat(2, 1fr); }
  }

  /* Mobile: side paddings halved */
  @media (max-width: 768px) {
    .shobyinl9d1e { padding: 0 0.5rem; }
    .e9jg25nzp6a7, .keciu9nmsw6u, .p48kflay96ia { padding: 0 1rem; }
    .ql1a90pctltx { padding: 1.5rem 0.75rem; }
    .jcjazrokax6r { left: -0.5rem; }
    .upqwdoqmt11v { right: -0.5rem; }
  }

  @media (max-width: 768px) {
    html,
    body {
      overflow-x: hidden;
    }

    .i4dwki0bla2q {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      backdrop-filter: none;
      z-index: 6000;
    }

    .i4dwki0bla2q + * {
      margin-top: 150px;
    }

    .tv4dm0t88zxw {
      position: relative;
      flex-direction: column;
      justify-content: center;
      gap: 0.75rem;
      padding: 1rem 3.25rem 1rem;
    }

    .tv4dm0t88zxw .nam08lzalaqt {
      justify-content: center;
    }

    .dh6cjzc86ulj {
      justify-content: center;
      flex-wrap: wrap;
      order: 2;
    }

    .etwoep3llk2b {
      display: flex;
      position: absolute;
      top: 1rem;
      right: 0;
      z-index: 1001;
    }

    .zeqt8yzusjgp {
      position: fixed;
      top: 0;
      right: -100%;
      bottom: 0;
      width: min(82vw, 320px);
      height: 100vh;
      min-height: 100dvh;
      max-height: 100dvh;
      padding: 4.5rem 1.25rem 1.25rem;
      background: color-mix(in srgb, var(--secondary) 92%, #000);
      border-left: 1px solid var(--border);
      box-shadow: -18px 0 40px rgba(0, 0, 0, 0.35);
      transition: right 0.25s ease;
      z-index: 5000;
      isolation: isolate;
      overflow-y: auto;
    }

    .zeqt8yzusjgp::before {
      content: '';
      position: absolute;
      inset: 0;
      background: color-mix(in srgb, var(--secondary) 92%, #000);
      z-index: -1;
    }

    .zeqt8yzusjgp.ygie2qsk4gkt {
      right: 0;
    }

    .nqpse15flwk9 {
      display: flex;
      position: absolute;
      top: 1rem;
      right: 1rem;
    }

    .ac2jmhxzkj0c {
      flex-direction: column;
      align-items: flex-start;
      justify-content: flex-start;
      gap: 1rem;
      overflow: visible;
      position: relative;
      z-index: 1;
      background: color-mix(in srgb, var(--secondary) 92%, #000);
    }

    .yykb9dw5azmq {
      width: 100%;
    }

    .dazyk1ipb9te {
      width: 100%;
      font-size: 1.05rem;
    }

    .rjva45l46vm2 {
      position: static;
      min-width: 0;
      margin-top: 0.5rem;
      padding: 0 0 0 1rem;
      background: transparent;
      border: 0;
      border-radius: 0;
      box-shadow: none;
      opacity: 1;
      visibility: visible;
      transform: none;
    }

    .m7ay8jvgh43f {
      font-size: 2.5rem;
    }

    .fdu2cflzqpw1 {
      padding: 2rem 1rem;
    }

    .e9jg25nzp6a7 {
      grid-template-columns: repeat(2, 1fr);
    }

    .keciu9nmsw6u {
      grid-template-columns: 1fr;
    }
    .vkymoy16s3ke {
      min-height: 220px;
      border-radius: 0.75rem;
    }
    .rx0h3st73h7x {
      border-radius: 0.75rem 0.75rem 0 0;
    }
    .pkmhbf3h1s4f {
      border-radius: 0 0 0.75rem 0.75rem;
    }
    .kg6r86hglz1k{
      padding: 1rem 0;
    }
    .kg6r86hglz1k .jdem0s70yjuv{
      height: 30px;
    }
    .rnlt7nq8qd4j {
      font-size: 0.775rem;
    }
    .kg6r86hglz1k .kcgabsvasovk{
      font-size: 0.75rem;
    } 
    
      .p48kflay96ia table {
    overflow-x: auto;
    white-space: nowrap;
    display: block;
    text-align:left;
  }
  .p48kflay96ia td, .p48kflay96ia th {
    width: 1%;
  }

    .dh6cjzc86ulj .kcgabsvasovk {
      padding: 0.375rem 1rem;
      font-size: 0.875rem;
    }

    .p48kflay96ia {
      font-size: 1rem;
    }

    .p48kflay96ia img {
      float: none !important;
      margin: 1.25rem auto !important;
      max-width: 100%;
      height: auto;
    }

    .l60u62afshvk, .s15anb1oac5y{
      width: 100%;
    }
    .lbdmo202barr .shobyinl9d1e{
      flex-direction: column;
    }
  }
`;

export default function LandingTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name
  const data: SiteData = require('../data.json')
  const getHtmlHeadContent = () => {
    const pageSlug = page.slug?.replace(/^\/|\/$/g, '')
    const sourcePage = Array.isArray(data.pages)
        ? data.pages.find((item) => item.slug?.replace(/^\/|\/$/g, '') === pageSlug)
        : undefined
    const pageHtmlHead = [sourcePage?.htmlHead, sourcePage?.html_head, sourcePage?.htmlhead, page.htmlHead, page.html_head, page.htmlhead]
        .find((value) => typeof value === 'string' && value.trim())
    const dataHtmlHead = [data.html_head, data.htmlHead, data.htmlhead]
        .find((value) => typeof value === 'string' && value.trim())

    return pageHtmlHead || dataHtmlHead || ''
  }
  const htmlHeadContent = getHtmlHeadContent()
  const extractMetaDescription = (html: string): string => {
    if (!html) return ''
    const descriptionMatch =
        html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i) ||
        html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["'][^>]*>/i)
    return descriptionMatch?.[1]?.trim() || ''
  }
  const pageSeoDescription = page.seoDescription || page.seo_description || ''
  const pageSeoTitle = page.seoTitle || page.seo_title || ''
  const metaDescription = pageSeoDescription || extractMetaDescription(htmlHeadContent)

  // Функція для парсингу htmlHeadContent
  const renderHeadTags = (html: string) => {
    const normalizeAttributeName = (name: string) => {
      if (name === 'charset') return 'charSet'
      if (name === 'http-equiv') return 'httpEquiv'
      if (name === 'crossorigin') return 'crossOrigin'
      return name
    }

    const parseAttributes = (source: string) => {
      const attrs: Record<string, string | boolean> = {}
      const attrRegex = /([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g
      let match: RegExpExecArray | null

      while ((match = attrRegex.exec(source)) !== null) {
        const name = normalizeAttributeName(match[1].toLowerCase())
        attrs[name] = match[2] ?? match[3] ?? match[4] ?? true
      }

      return attrs
    }

    const tags: React.ReactNode[] = []
    const seenHeadTags = new Set<string>()
    const tagRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>|<(meta|link)\b([^>]*)\/?>/gi
    let match: RegExpExecArray | null

    while ((match = tagRegex.exec(html)) !== null) {
      const isScript = match[1] !== undefined
      const tagName = isScript ? 'script' : match[3]?.toLowerCase()
      const attrs = parseAttributes(isScript ? match[1] : match[4])
      const key = tags.length

      if (tagName === 'meta') {
        const metaName = typeof attrs.name === 'string' ? attrs.name.toLowerCase() : ''
        const metaProperty = typeof attrs.property === 'string' ? attrs.property.toLowerCase() : ''
        const metaHttpEquiv = typeof attrs.httpEquiv === 'string' ? attrs.httpEquiv.toLowerCase() : ''
        const metaContent = typeof attrs.content === 'string' ? attrs.content.toLowerCase() : ''
        const metaKey = metaName || metaProperty || metaHttpEquiv || (attrs.charSet ? 'charset' : '')
        const metaDedupKey = metaKey ? `meta:${metaKey}:${metaContent}` : `meta:${key}`
        if (metaName === 'description') continue
        if (seenHeadTags.has(metaDedupKey)) continue
        seenHeadTags.add(metaDedupKey)
        tags.push(<meta key={metaDedupKey} {...attrs} />)
      }

      if (tagName === 'link') {
        const linkRel = typeof attrs.rel === 'string' ? attrs.rel.toLowerCase() : ''
        const linkHreflang = typeof attrs.hrefLang === 'string' ? attrs.hrefLang : typeof attrs.hreflang === 'string' ? attrs.hreflang : ''
        const linkKey = linkRel === 'canonical' ? 'link:canonical' : `link:${linkRel}:${linkHreflang.toLowerCase()}:${attrs.href || key}`
        if (seenHeadTags.has(linkKey)) continue
        seenHeadTags.add(linkKey)
        tags.push(<link key={linkKey} {...attrs} />)
      }

      if (tagName === 'script') {
        tags.push(
            <script
                key={key}
                {...attrs}
                dangerouslySetInnerHTML={{ __html: match[2] || '' }}
            />
        )
      }
    }

    return tags
  };


  // Отримуємо кольори з data або використовуємо дефолтні
  const mainBackground = data.main_background || '#1a202c' // default dark blue
  const secondaryBackground = data.secondary_background || '#2d3748' // default darker blue
  const buttonBackground = data.button_background || '#f59e0b' // default amber
  const ctaBackground = data.cta_background || buttonBackground
  const buttonText = data.button_text || '#1a202c' // default dark
  const buttonTextColor = data.button_text_color || data.button_text || '#1a202c'
  const textColor = data.text_color || '#f7fafc' // default light
  const colorHighlightText = data.color_highlight_text || '#f59e0b'
  const colorMainBtnText = data.color_main_btn_text || 'fff'

  const heroTitle = page.heroTitle || page.hero_title || data.heroTitle || data.hero_title || 'Get 200% Bonus'
  const heroSubtitle = page.heroSubtitle || page.hero_subtitle || data.heroSubtitle || data.hero_subtitle || 'Up to €1,000 + 100 Free Spins'
  const pageHeroBadge = Object.prototype.hasOwnProperty.call(page, 'heroBadge') ? page.heroBadge : page.hero_badge
  const heroBadge = typeof pageHeroBadge === 'string' ? pageHeroBadge.trim() : ''
  const ctaText = data.cta_text || 'Play Now'
  const [showPopup, setShowPopup] = useState(false)
  const [isPopupDismissed, setIsPopupDismissed] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pagePopupText = [page.popupText, page.popup_text].find((value) => typeof value === 'string' && value.trim())
  const dataPopupText = [data.popupText, data.popup_text].find((value) => typeof value === 'string' && value.trim())
  const popupText = pagePopupText || dataPopupText || '🎁 Welcome Bonus: 100% up to $500 + 200 Free Spins!'
  // New variable
  const normalizeUrl = (url?: string) => {
    if (!url) return '#'
    if (/^https?:\/\//i.test(url)) return url
    return `https://${url}`
  }
  const urlSite = data.url || '/'
  const year = new Date().getFullYear();
  const faqTitle = page.faq_title || data.faq_title
  const pageFaqs = Array.isArray(page?.faq) ? page.faq : Array.isArray(page?.FAQ) ? page.FAQ : []
  const dataFaqs = Array.isArray(data?.faq) ? data.faq : Array.isArray(data?.FAQ) ? data.FAQ : []
  const faqs = pageFaqs.length > 0 ? pageFaqs : dataFaqs
  const loginText = data.login_text
  const registerText = data.register_text
  const slotsTitle = data.slots_title
  const bonusTitle = data.bonus_title
  const getBonusBtn = data.get_bonus_btn_text || 'Get Bonus'
  const redirectLink = data.redirect_link || ''
  const showBreadcrumbs = data.breadcrumbs === true
  const homeBreadcrumbName = data.home_name || 'Home'
  const formatBreadcrumbTitle = () => {
    const fallback = page.slug
        ? page.slug.replace(/^\/|\/$/g, '').replace(/[-_]+/g, ' ')
        : page.hero_title || siteName
    let title = page.title || page.hero_title || fallback
    const prefixes = [siteName, data.site_name, data.name, data.url].filter(Boolean) as string[]

    prefixes.forEach((prefix) => {
      const escapedPrefix = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      title = title.replace(new RegExp(`^${escapedPrefix}[\\s\\-:|]+`, 'i'), '')
    })

    return title.trim() || fallback
  }
  const currentPageTitle = formatBreadcrumbTitle()
  // Генеруємо динамічні стилі з кольорами
  const dynamicStyles = `
    :root {
      --background: ${mainBackground};
      --foreground: ${textColor};
      --card: ${secondaryBackground};
      --primary: ${colorHighlightText};
      --primary-foreground: ${buttonText};
      --secondary: ${secondaryBackground};
      --muted: ${mainBackground};
      --muted-foreground: ${textColor}cc; /* with opacity */
      --border: ${colorHighlightText}33; /* with opacity */
      --radius: 0.5rem;
      --button-bg: ${buttonBackground};
      --cta-bg: ${ctaBackground};
      --button-text: ${buttonText};
      --button-text-color: ${buttonTextColor};
      --color-main-btn: ${colorMainBtnText};
    }
  `;

  useEffect(() => {
    const handleScroll = () => {
      if (!isPopupDismissed && window.scrollY > window.innerHeight * 0.5) {
        setShowPopup(true)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isPopupDismissed])

  const getMediaUrl = (media?: MediaFile | MediaFile[] | string) => {
    if (!media) return ''
    if (typeof media === 'string') return media
    if (Array.isArray(media) && media.length > 0) return media[0].url || ''
    if (typeof media === 'object' && 'url' in media) return media.url || ''
    return ''
  }
  const getMediaAlt = (media?: MediaFile | MediaFile[] | string | null, fallback = '') => {
    if (!media) return fallback
    if (typeof media === 'string') return fallback
    if (Array.isArray(media)) return getMediaAlt(media[0], fallback)
    return media.alt || media.alternativeText || media.name || fallback
  }
  const processedContent = page.content || ''
  const footerImages = (Array.isArray(data.footer_images) ? data.footer_images : data.footerImages || [])
      .map((item, index) => ({
        ...item,
        imageUrl: getMediaUrl(item.image || undefined),
        imageAlt: item.alt || item.image_alt || getMediaAlt(item.image || undefined, `Footer certification ${index + 1}`),
      }))
      .filter((item) => item.imageUrl)

  const backgroundImage = getMediaUrl(page.heroImage || page.hero_image || data.heroImage || data.hero_image || data.main_background_img);

  return (
   <>
     <Head>
       <title>{pageSeoTitle || data.seoTitle || data.seo_title || data.site_name}</title>
       {metaDescription && <meta name="description" content={metaDescription} />}
       <meta name="robots" content={data.allow_indexing ? 'index,follow' : 'noindex,nofollow'} />
       <meta charSet="utf-8" />
       <meta name="viewport" content="width=device-width, initial-scale=1" />
       {/* Вставка всіх тегів з html_head */}
       {htmlHeadContent && renderHeadTags(htmlHeadContent)}
     </Head>
     <style dangerouslySetInnerHTML={{ __html: dynamicStyles }} />
     <style dangerouslySetInnerHTML={{ __html: styles }} />




      <header className="i4dwki0bla2q">
        <div className="shobyinl9d1e">
          <div className="tv4dm0t88zxw">
            <div className="nam08lzalaqt">
              <a href={normalizeUrl(urlSite)}>
                <img src={getMediaUrl(data.logo)} alt={getMediaAlt(data.logo, siteName)} className="jdem0s70yjuv"/>
              </a>
            </div>
            <nav className={`zeqt8yzusjgp ${isMobileMenuOpen ? 'ygie2qsk4gkt' : ''}`}>
              <button
                  type="button"
                  className="nqpse15flwk9"
                  aria-label="Close menu"
                  onClick={() => setIsMobileMenuOpen(false)}
              >
                <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <ul className="ac2jmhxzkj0c">
                {data.header_menu && data.header_menu.length > 0 ? (
                    data.header_menu.map((item, index) => (
                        <li key={item.id || index} className="yykb9dw5azmq">
                          <a
                              href={item.link && item.link.trim() ? item.link : redirectLink}
                              className="dazyk1ipb9te"
                          >
                            {item.label}
                            {item.submenu && item.submenu.length > 0 && (
                                <span className="koq83kzkdi38">▼</span>
                            )}
                          </a>
                          {item.submenu && item.submenu.length > 0 && (
                              <div className="rjva45l46vm2">
                                {item.submenu.map((subitem, subindex) => (
                                    <a
                                        key={subitem.id || subindex}
                                        href={subitem.link && subitem.link.trim() ? subitem.link : redirectLink}
                                    >
                                      {subitem.label}
                                    </a>
                                ))}
                              </div>
                          )}
                        </li>
                    ))
                ) : (
                    <>
                      <li><a href="#home" className="dazyk1ipb9te">Home</a></li>
                      <li><a href="#slots" className="dazyk1ipb9te">Slots</a></li>
                      <li><a href="#bonuses" className="dazyk1ipb9te">Bonuses</a></li>
                    </>
                )}
              </ul>
            </nav>
            <div className="dh6cjzc86ulj">
              {loginText && (
                  <button
                      className="kcgabsvasovk kzpc5gh6t32n"
                      onClick={() => {
                        const link = redirectLink ? redirectLink : '/';
                        window.location.href = link;
                      }}
                  >
                    {loginText}
                  </button>
              )}

              {registerText && (
                  <button
                      className="kcgabsvasovk flxpravobizm"
                      onClick={() => {
                        const link = redirectLink ? redirectLink : '/';
                        window.location.href = link;
                      }}
                  >
                    {registerText}
                  </button>
              )}
            </div>
            <button
                type="button"
                className="etwoep3llk2b"
                aria-label="Open menu"
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(true)}
            >
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {showBreadcrumbs && (
          <section className="laukuz1ues3z" aria-label="Breadcrumb">
            <div className="shobyinl9d1e">
              <nav className="wvxeyy4ywkt7">
                <a href="/">{homeBreadcrumbName}</a>
                <span className="lynxqp6r9fzn">{'\u00bb'}</span>
                <span className="fyb1kk9tb4c5">{currentPageTitle}</span>
              </nav>
            </div>
          </section>
      )}

      {/* Hero Banner */}
      <section
          id="home"
          className="fdu2cflzqpw1"
          style={{
            backgroundImage: backgroundImage
                ? `url(${backgroundImage})`
                : `linear-gradient(135deg, var(--secondary) 0%, var(--background) 100%)`,
          }}
      >
        <div className="wsi960inmu3m"></div>
        <div className="qrj5sj29peuj"></div>
        <div className="ipe9vk8xobcx"></div>
        <div className="shobyinl9d1e">
          <div className="kkud9zmu969v">
            {heroBadge && <span className="c7rkc9oteqcx">{heroBadge}</span>}
            <div className="ql1a90pctltx">
              <h1 className="m7ay8jvgh43f">
                <span className="wnbw0nr7jwhv">{heroTitle}</span>
              </h1>
              <p className="snldsefsvnch">{heroSubtitle}</p>
              <p className="qyapkvbgqzfa">
                {data.tagline || 'Start your winning journey today with the best welcome offer in online gaming!'}
              </p>
            </div>
            <button
                className="kcgabsvasovk flxpravobizm qp4r3lk4gdxe vu0peuckb3e7 ttsdn1nbbfvd"
                onClick={() => {
                  const link = redirectLink ? redirectLink : '/';
                  window.location.href = link;
                }}
            >
              {ctaText}
            </button>
          </div>
        </div>
      </section>



      {/* Custom Content Section */}
      {processedContent && (
          <section className="fk8jbkslxu76">
            <div className="shobyinl9d1e">
              <div className="p48kflay96ia" dangerouslySetInnerHTML={{ __html: processedContent }} />
            </div>
          </section>
      )}


      {/* FAQ */}
      {faqs.length > 0 && (
          <section id="faq" className="lbdmo202barr">
            <div className="shobyinl9d1e">
              <div className="p48kflay96ia">
                <h2 className="q9ropz87my8d">{faqTitle}</h2>
                <div className="l60u62afshvk">
                  {faqs.map((item, index) => {
                    const [isOpen, setIsOpen] = useState(false);
                    const toggleAnswer = () => {
                      setIsOpen(!isOpen);
                    };

                    return (
                        <div key={item.id || index} className="by4rcj4oyro6">
                          <div className="k05k13lb4aax" onClick={toggleAnswer}>
                            {item.question}
                            <span className={`w5odci2ztlbn ${isOpen ? 'ygie2qsk4gkt' : ''}`}>
                    {isOpen ? (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="a82213osrogv cqodg8w0gli4 em5j911doq7q vuzk5n5v5pwx ozalihbgk73q teht3xmv1e94 poe4np1kdza3"
                        >
                          <path d="m6 9 6 6 6-6"></path>
                        </svg>
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="a82213osrogv cqodg8w0gli4 em5j911doq7q vuzk5n5v5pwx ozalihbgk73q teht3xmv1e94 poe4np1kdza3"
                        >
                          <path d="m6 9 6 6 6-6"></path>
                        </svg>
                    )}
                  </span>
                          </div>
                          <div className={`fwhbgpjcop20 ${isOpen ? 'ygie2qsk4gkt' : ''}`}>{item.answer}</div>
                        </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
      )}

      {/* Footer */}
      <footer className="ra9tcpw1l1ch">
        <div className="shobyinl9d1e">
          <div className="cxn2rdux73zr">
            <div className="u90hmlrxmx4r">
              <div className="nam08lzalaqt">
                <a href={normalizeUrl(urlSite)}>
                  <img src={getMediaUrl(data.logo)} alt={getMediaAlt(data.logo, siteName)} className="jdem0s70yjuv"/>
                </a>
              </div>

              <div className="m46nmgcdf54m">
                {footerImages.length > 0 ? (
                    footerImages.map((item, index) => (
                        <a
                            key={item.id || index}
                            href={item.link || '#'}
                            className="ttm55a53s16q"
                            target="_blank"
                            rel="nofollow"
                        >
                          <img
                              src={item.imageUrl}
                              alt={item.imageAlt}
                              className="tmi7oudo393g"
                          />
                        </a>
                    ))
                ) : (
                    <>
                      <div className="d50ylhgp3exj">
                        <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span>FairPlay</span>
                      </div>
                      <div className="s94totwb5jro">18+</div>
                    </>
                )}
              </div>

              <div className="yoqo1otdhkhy">
                {data.footer_menu && data.footer_menu.length > 0 && (
                    data.footer_menu.map((item, index) => (
                        <div key={item.id || index} className="x590ocs1kk8l">
                          <a
                              href={item.link && item.link.trim() ? item.link : redirectLink}
                              className="nfuwxtq4871g"
                          >
                            {item.label}
                          </a>
                          {item.submenu && item.submenu.length > 0 && (
                              <div className="r7auec5vv56o">
                                {item.submenu.map((subitem, subindex) => (
                                    <a
                                        key={subitem.id || subindex}
                                        href={subitem.link && subitem.link.trim() ? subitem.link : redirectLink}
                                    >
                                      {subitem.label}
                                    </a>
                                ))}
                              </div>
                          )}
                        </div>
                    ))
                )}
              </div>
            </div>

            <div className="rcf1kjbck8n3">
              <p className="gjutg9itom1c">
                {data.footer_text ||
                    `© ${year}. All rights reserved. ${siteName} Casino.`}
              </p>
            </div>
          </div>
        </div>
      </footer>

      <div className={`bkhae2ubn0zz ${showPopup ? '' : 'qmm1exwxcvka'}`}>
        <div className="shobyinl9d1e">
          <div className="kg6r86hglz1k">
            {getMediaUrl(data.popup_logo) && (
                <div className="nam08lzalaqt">
                  <img
                      src={getMediaUrl(data.popup_logo)}
                      alt={getMediaAlt(data.popup_logo, 'Logo')}
                      className="jdem0s70yjuv"
                  />
                </div>
            )}
            <div className="rnlt7nq8qd4j">{popupText}</div>

            <div className="tpt7gnkrukms">
              <button
                  className="kcgabsvasovk flxpravobizm ttsdn1nbbfvd"
                  onClick={() => {
                    const link = redirectLink ? redirectLink : '/';
                    window.location.href = link;
                  }}
              >
                {getBonusBtn}
              </button>
              <button
                  className="x3qg6ulij91m"
                  onClick={() => {
                    setShowPopup(false)
                    setIsPopupDismissed(true)
                  }}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
   </>
  )
}
