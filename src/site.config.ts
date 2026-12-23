import type { CardListData, Config, IntegrationUserConfig, ThemeUserConfig } from 'astro-pure/types'

import { home, name } from './data/home'

export const theme: ThemeUserConfig = {
  title: name,
  author: name,
  description: home.zh.description,
  favicon: '/images/favicon.ico',
  socialCard: '/images/social-card.png',
  locale: {
    lang: 'zh-CN',
    attrs: 'zh_CN',
    dateLocale: 'zh-CN',
    dateOptions: { year: 'numeric', month: 'short', day: 'numeric' }
  },
  logo: { src: '/src/assets/avatar.png', alt: name },
  titleDelimiter: '·',
  prerender: true,
  npmCDN: 'https://cdn.jsdelivr.net/npm',
  header: { menu: [] },
  footer: { year: `© ${new Date().getFullYear()}`, links: [], credits: true, social: [] },
  content: {
    externalLinks: { content: ' ↗', properties: { rel: 'noopener noreferrer' } },
    blogPageSize: 8,
    share: []
  }
}

export const integ: IntegrationUserConfig = {
  links: { logbook: [], applyTip: [], cacheAvatar: false },
  pagefind: false,
  // Required by the upstream schema, but no Quote component is rendered.
  quote: { server: '', target: '(data) => data' },
  typography: { class: 'prose text-base', blockquoteStyle: 'normal', inlineCodeBlockStyle: 'modern' },
  mediumZoom: { enable: false, selector: '.prose img', options: { className: 'zoomable' } },
  waline: { enable: false }
}
export const terms: CardListData = { title: '站点信息', list: [] }
export default { ...theme, integ } as Config
