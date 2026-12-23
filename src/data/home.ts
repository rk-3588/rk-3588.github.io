// 首页的全部文字都在这里修改：zh 是中文页（/），en 是英文页（/en）。
// 博客是独立的 Typecho 站点；/index.php 在学术页接管首页前后都指向博客首页。
export const BLOG_URL = 'https://www.linxiksp.cn/index.php'
export const BLOG_FEED = 'https://www.linxiksp.cn/index.php/feed/'
const GITHUB = 'https://github.com/rk-3588'
const EMAIL = 'mailto:cmy5566009@gmail.com'
// 同一页面的各个部署
export const DEPLOYMENTS = [
  { label: { zh: '阿里云', en: 'Alibaba Cloud' }, url: 'https://www.linxiksp.cn' },
  { label: 'GitHub Pages', url: 'https://rk-3588.github.io' },
  { label: 'Vercel', url: 'https://lingx-seven.vercel.app' },
  { label: 'Cloudflare', url: 'https://cf.linxiksp.cn' }
]

export const name = 'lingx'

export type Locale = 'zh' | 'en'

interface Entry {
  title: string
  subtitle?: string
  date?: string
}
interface HomeText {
  lang: string
  ogLocale: string
  path: string
  title: string
  description: string
  nav: { label: string; about: string; blog: string }
  toLight: string
  toDark: string
  avatarAlt: string
  links: { label: string; icon: 'github' | 'email' | 'document'; href: string }[]
  about: string[]
  deployedOn: string
  research: Entry[]
  education: Entry[]
}

export const home: Record<Locale, HomeText> = {
  zh: {
    lang: 'zh-CN',
    ogLocale: 'zh_CN',
    path: '/',
    title: '个人主页',
    description: '大连理工大学计算机科学与技术本科生，研究 VR / HCI：多模态意图感知，虚拟人的协作体验。',
    nav: { label: '主导航', about: '关于', blog: '博客' },
    toLight: '切换到浅色',
    toDark: '切换到深色',
    avatarAlt: `${name} 的头像`,
    links: [
      { label: 'GitHub', icon: 'github', href: GITHUB },
      { label: '邮箱', icon: 'email', href: EMAIL },
      { label: '博客', icon: 'document', href: BLOG_URL }
    ],
    about: [
      '我是一名大连理工大学计算机科学与技术专业的本科生，目前在做 VR 与人机交互方向的研究。',
      '在虚拟客厅里，有人看了一眼窗边，指着椅子说：“帮我把这个挪过去。”虚拟人要把视线、手势和话语联系起来，才知道该挪什么、挪到哪里。如果对方一言不发，自己动手布置起来，它还要判断这时该帮忙、该问一句，还是先等一等。',
      '我的研究就从这样的时刻出发。目前我在 Unity 和 PICO 4 Pro 上搭建家居协作场景，探索虚拟人怎样理解人的意图、选择介入的时机，并用自然的动作配合。'
    ],
    deployedOn: '本页部署在',
    research: [
      { title: '多模态意图感知', subtitle: 'Multimodal intent perception' },
      { title: '虚拟人的协作体验', subtitle: 'Collaborative experience with virtual humans' }
    ],
    education: [
      { title: '大连理工大学', subtitle: '计算机科学与技术，本科', date: '2024.09 – 2028.06' }
    ]
  },
  en: {
    lang: 'en',
    ogLocale: 'en_US',
    path: '/en',
    title: 'Homepage',
    description:
      'Undergraduate at Dalian University of Technology working on VR / HCI: multimodal intent perception and collaborative experience with virtual humans.',
    nav: { label: 'Main', about: 'About', blog: 'Blog' },
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    avatarAlt: `Avatar of ${name}`,
    links: [
      { label: 'GitHub', icon: 'github', href: GITHUB },
      { label: 'Email', icon: 'email', href: EMAIL },
      { label: 'Blog', icon: 'document', href: BLOG_URL }
    ],
    about: [
      'I’m an undergraduate in Computer Science and Technology at Dalian University of Technology, working on VR and human–computer interaction.',
      'Picture a virtual living room. Someone glances toward the window, points at a chair, and says, “Could you move this over there?” To help, a virtual human has to connect gaze, gesture, and speech to work out what to move and where. And if the person silently starts rearranging the room, it has to decide whether to help, ask, or wait.',
      'My research starts from moments like these. I’m building a home collaboration scene with Unity and PICO 4 Pro to explore how virtual humans can understand what people intend, choose when to step in, and respond with natural movement.'
    ],
    deployedOn: 'Hosted on',
    research: [
      { title: 'Multimodal intent perception' },
      { title: 'Collaborative experience with virtual humans' }
    ],
    education: [
      {
        title: 'Dalian University of Technology',
        subtitle: 'Undergraduate, Computer Science and Technology',
        date: 'Sep 2024 – Jun 2028'
      }
    ]
  }
}
