import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, ArrowRight, X, Plus, Mail, Menu as MenuIcon } from 'lucide-react'

// Local assets ship with the project and resolve under any base path.
const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

type GalleryItem = { src: string; label: string; note: string }
type Project = {
  no: string
  title: string
  cnTitle: string
  type: string
  year: string
  image: string
  detail: string
  background: string
  layout: string
  gallery?: GalleryItem[]
  responsibilities?: string[]
  outcome?: string[]
  files?: { label: string; href: string; detail: string }[]
  focus?: string
  url?: string
  role?: string
  scope?: string
  variant?: string
}

/* ------------------------------------------------------------------ *
 * Real source material — every entry below points to an existing file
 * in public/. No generated or template imagery is used anywhere.
 * ------------------------------------------------------------------ */

const websiteGallery: GalleryItem[] = [
  { src: asset('website-home.png'), label: '01 / WEBSITE HOMEPAGE', note: '英文官网首页与产品主视觉展示。' },
  { src: asset('website-products.png'), label: '02 / PRODUCT CATALOG', note: '产品系列分类、产品图与英文名称展示。' },
  { src: asset('website-detail.png'), label: '03 / PRODUCT DETAIL', note: '详情页中的英文功能介绍与卖点呈现。' },
  { src: asset('website-articles.png'), label: '04 / CONTENT MARKETING', note: 'Product Spotlight 文章列表与内容发布页面。' },
  { src: asset('website-admin.png'), label: '05 / CONTENT MANAGEMENT', note: '网站后台产品管理与编辑界面。' },
]

const phoneCaseGallery: GalleryItem[] = [
  { src: asset('phone-case-colors.png'), label: '01 / COLOR COLLECTION', note: '系列配色统一展示。' },
  { src: asset('phone-case-hero.jpg'), label: '02 / PRODUCT KEY VISUAL', note: '产品整体外观与结构主视觉。' },
  { src: asset('phone-case-matte.jpg'), label: '03 / MATTE FINISH', note: '围绕哑光触感与防污特点组织卖点图。' },
  { src: asset('phone-case-kickstand.jpg'), label: '04 / FOLDABLE KICKSTAND', note: '展示支架展开状态与使用场景。' },
  { src: asset('phone-case-magnetic.jpg'), label: '05 / MAGNETIC COMPATIBILITY', note: '突出磁吸环结构与配件适配。' },
  { src: asset('phone-case-wireless.jpg'), label: '06 / WIRELESS CHARGING', note: '展示产品与无线充电配件配合使用。' },
  { src: asset('phone-case-buttons.jpg'), label: '07 / METAL BUTTON DETAILS', note: '聚焦独立金属按键与细节表现。' },
]

const cesGallery: GalleryItem[] = [
  { src: asset('ces-invitation-redacted.jpg'), label: 'CES 参展确认函', note: 'CES 2027 公司注册确认函节选。' },
  { src: asset('ces-quote-01.jpg'), label: '英文报价表 · 01', note: '产品图片、英文规格与报价信息。' },
  { src: asset('ces-quote-02.jpg'), label: '英文报价表 · 02', note: '产品图片、英文规格与报价信息。' },
  { src: asset('ces-quote-03.jpg'), label: '英文报价表 · 03', note: '产品图片、英文规格与报价信息。' },
  { src: asset('ces-quote-04.jpg'), label: '英文报价表 · 04', note: '产品图片、英文规格与报价信息。' },
  { src: asset('ces-quote-05.jpg'), label: '英文报价表 · 05', note: '产品图片、英文规格与报价信息。' },
]

// Row 1 — website / CES / WeChat: real screenshots only, no product imagery.
const marqueeTop = [
  { src: asset('website-home.png'), label: '企业英文官网首页' },
  { src: asset('website-products.png'), label: '官网产品分类页' },
  { src: asset('website-detail.png'), label: '英文产品详情页' },
  { src: asset('website-articles.png'), label: '官网内容运营' },
  { src: asset('website-admin.png'), label: '官网后台管理' },
  { src: asset('ces-quote-01.jpg'), label: 'CES 英文报价资料' },
  { src: asset('ces-model-list-preview.png'), label: 'CES 型号适配表' },
  { src: asset('wechat-backend-data.png'), label: '公众号后台数据' },
  { src: asset('ces-invitation-redacted.jpg'), label: 'CES 参展资料' },
  { src: asset('wechat-article-list-01.webp'), label: '公众号原创文章' },
  { src: asset('ces-quote-03.jpg'), label: 'CES 产品展示页' },
  { src: asset('wechat-article-detail.webp'), label: '公众号代表文章' },
]

// Row 2 — social media: real platform and content screenshots only.
const marqueeBottom = [
  { src: asset('social-cover-collage.jpg'), label: '国内外社媒内容总览' },
  { src: asset('social-youtube-profile.webp'), label: 'YouTube 海外频道' },
  { src: asset('social-xhs-posts.webp'), label: '小红书内容作品' },
  { src: asset('social-facebook-profile.webp'), label: 'Facebook 主页运营' },
  { src: asset('social-douyin-posts.webp'), label: '抖音内容作品' },
  { src: asset('social-instagram-profile.webp'), label: 'Instagram 主页' },
  { src: asset('social-channels-posts.webp'), label: '微信视频号内容' },
  { src: asset('social-youtube-short.webp'), label: '海外短视频内容' },
  { src: asset('social-xhs-profile.webp'), label: '小红书主页' },
  { src: asset('social-facebook-content.webp'), label: 'Facebook 品牌内容' },
  { src: asset('social-douyin-profile.webp'), label: '抖音主页' },
  { src: asset('social-youtube-views.webp'), label: 'YouTube 内容发布' },
]

const socialAccounts = [
  { name: '小红书', en: 'XIAOHONGSHU', handle: '佛山祺伟科技 - Sally', src: asset('social-xhs-profile.webp'), metric: '141 粉丝 · 194 获赞与收藏' },
  { name: '抖音', en: 'DOUYIN', handle: '祺伟科技 - Sally - 圆圆', src: asset('social-douyin-profile.webp'), metric: '726 粉丝 · 666 获赞' },
  { name: '微信视频号', en: 'WECHAT CHANNELS', handle: '祺伟科技 - Sally - 圆圆', src: asset('social-channels-profile.webp'), metric: '279 关注者' },
  { name: 'Instagram', en: 'INSTAGRAM', handle: '@qw_phonecase', src: asset('social-instagram-profile.webp'), metric: '16 粉丝 · 10 条帖子' },
  { name: 'YouTube', en: 'YOUTUBE', handle: '@sallyphonecase', src: asset('social-youtube-profile.webp'), metric: '海外视频内容发布' },
  { name: 'Facebook', en: 'FACEBOOK', handle: 'QW-Sally', src: asset('social-facebook-profile.webp'), metric: '286 粉丝 · 14 条帖子' },
]

const socialShowcase = [
  { title: '抖音', platform: 'DOUYIN', views: '产品展示 · 工厂内容', src: asset('social-douyin-posts.webp') },
  { title: '小红书', platform: 'XIAOHONGSHU', views: '产品种草 · 视觉内容', src: asset('social-xhs-posts.webp') },
  { title: '微信视频号', platform: 'WECHAT CHANNELS', views: '工厂故事 · 商务内容', src: asset('social-channels-posts.webp') },
  { title: 'YouTube', platform: 'YOUTUBE', views: '海外产品内容', src: asset('social-youtube-views.webp') },
  { title: 'Facebook', platform: 'FACEBOOK', views: '品牌动态 · 产品推广', src: asset('social-facebook-content.webp') },
  { title: '海外短视频', platform: 'SHORT-FORM CONTENT', views: '产品细节 · 使用场景', src: asset('social-youtube-short.webp') },
]

const wechatArticles = [
  { date: '08.24', title: '走进祺伟科技｜专注手机壳生产、批发与定制', views: 256 },
  { date: '08.25', title: '三防系列｜透明磁吸三防手机壳', views: 120 },
  { date: '09.01', title: '亮影系列产品内容', views: 109 },
]

const projects: Project[] = [
  {
    no: '01',
    title: 'Corporate Website & Global Digital Marketing',
    cnTitle: '企业官网建设与海外数字营销',
    type: 'WEBSITE OPERATIONS / CONTENT MARKETING',
    year: '2026',
    image: asset('website-home.png'),
    detail: '公司委托第三方完成网站基础框架后，独立负责官网后续英文内容运营、产品资料整理、页面更新与内容发布。',
    background: '公司英文官网由第三方搭建基础框架，后续需要持续的产品内容、英文文案与视觉素材维护，以支撑海外客户沟通与线上展示。',
    layout: 'work-card',
    gallery: websiteGallery,
    responsibilities: ['独立负责官网后续内容运营与页面更新', '撰写英文产品介绍及 Product Spotlight 系列文章', '整理产品资料、英文名称、功能卖点与分类信息', '制作产品宣传图、细节图、多配色图及场景素材', '完成内容、视觉素材的后台上传、编辑与发布'],
    outcome: ['持续完善企业英文产品分类、详情页及产品文章内容', '将产品资料、英文营销文案与视觉素材整合到官网', '为海外客户沟通及 CES 2027 展会筹备提供线上展示资料'],
    url: 'https://www.foshanqiwei.com',
    role: '独立负责官网后续内容运营',
    scope: '官网运营 · 英文内容 · 产品营销',
  },
  {
    no: '02',
    title: 'Phone Case Product Visuals & Marketing Assets',
    cnTitle: '手机壳产品视觉与营销素材',
    type: 'PRODUCT VISUAL DESIGN / E-COMMERCE',
    year: '2026',
    image: asset('phone-case-colors.png'),
    detail: '围绕手机壳产品特点与海外展示需求，完成系列配色展示、英文卖点图与产品视觉素材整理。',
    background: '产品面向海外客户线上展示，需要一套统一、直观、能快速传达结构与卖点的视觉素材，用于官网、客户沟通与平台推广。',
    layout: 'work-card',
    gallery: phoneCaseGallery,
    role: '产品视觉策划与营销素材制作',
    scope: '产品主视觉 · 系列配色 · 英文卖点图',
    responsibilities: ['梳理产品外观、结构与功能信息，提炼核心卖点', '整理并呈现多种系列配色，保持结构与外观一致', '制作整体展示图、细节图及功能卖点图', '围绕折叠支架、磁吸适配、无线充电等特点组织英文视觉内容', '完成营销图片的版式编排与视觉统一'],
    outcome: ['形成一套包含系列配色、主视觉与功能细节的产品展示素材', '将产品结构特点与使用场景转化为直观的英文营销表达', '为官网展示、客户沟通及平台素材准备提供视觉支持'],
  },
  {
    no: '03',
    title: 'CES 2027 · International Exhibition Preparation',
    cnTitle: 'CES 国际展会准备',
    type: 'OVERSEAS MARKETING / EXHIBITION',
    year: '2026—27',
    image: asset('ces-quote-01.jpg'),
    detail: '参与公司 CES 2027 国际消费电子展前期筹备，制作产品英文报价表、型号表及海外客户沟通资料。',
    background: '公司筹备参加 CES 2027 国际消费电子展，需要成体系的产品英文报价表、型号表与海外客户沟通资料，用于展会展示与客户对接。',
    layout: 'work-card',
    gallery: cesGallery,
    role: '展会资料整理与英文产品展示支持',
    scope: 'CES 筹备 · 英文报价表 · 型号表',
    focus: '公司展会筹备与产品资料支持',
    responsibilities: ['整理 CES 2027 公司注册确认函及展会背景资料', '制作产品英文报价表与展示资料，梳理产品图片、材质、厚度、MOQ、颜色及报价信息', '整理平板保护套英文型号表，梳理品牌、设备适配型号、库存状态与单价', '准备海外客户沟通资料'],
    outcome: ['制作产品英文报价表与英文型号表，整理产品图片、规格、报价及设备适配信息', '按品牌与设备型号整理平板保护套适配资料，支持多型号信息查询', '选取部分英文报价表与型号表作为示例资料，更多同类工作表未对外展示'],
    files: [
      { label: 'English Product Quotation Sheet', href: asset('resources/Crystal-Color-Clear-Magnetic-Quotation-Sheet.pptx'), detail: '英文报价表节选 · 手机壳产品与报价信息' },
      { label: 'Tablet Case Model List (Excel)', href: asset('resources/360-Rotating-Foldable-Stand-Tablet-Case-Model-List.xlsx'), detail: '英文型号表节选 · 平板保护套品牌与适配信息' },
    ],
    variant: 'ces',
  },
  {
    no: '04',
    title: 'Global Social Media Operations',
    cnTitle: '国内外社交媒体运营',
    type: 'CONTENT MARKETING / DIGITAL',
    year: '2026',
    image: asset('social-cover-collage.jpg'),
    detail: '围绕手机壳产品推广与工厂品牌传播，参与国内外社交媒体账号搭建、内容策划、拍摄剪辑和日常维护。',
    background: '品牌需要在国内外多个内容平台建立存在感，围绕产品、工厂与批发定制业务持续输出内容，并观察不同平台的表现。',
    layout: 'work-card',
    role: '国内外社交媒体内容运营',
    scope: '6 个平台 · 内容策划 · 拍摄剪辑 · 数据复盘',
    focus: '国内外社媒账号与内容运营',
    responsibilities: ['维护小红书、抖音、微信视频号等国内渠道，参与选题策划、文案撰写、拍摄、剪辑与发布', '参与 Instagram、Facebook、YouTube 等海外账号搭建与日常维护', '围绕产品功能、配色、工厂环境、生产流程及批发定制服务规划内容主题', '根据平台内容形态调整视频比例、字幕语言、标题与标签', '跟踪播放量、粉丝与互动数据，观察不同内容主题的表现'],
    outcome: ['运营抖音、视频号、小红书等国内账号，累计获得抖音 726 位粉丝与 666 次获赞、视频号 279 位关注者、小红书 141 位粉丝与 194 次获赞与收藏', '搭建并维护 Facebook、Instagram 等海外账号，Facebook 积累 286 位粉丝，Instagram 积累 16 位粉丝并发布 10 条帖子', '策划并发布多条产品与工厂主题视频，内容覆盖产品展示、供应商主题、客户来访与外贸出货等方向'],
    variant: 'social',
  },
  {
    no: '05',
    title: 'WeChat Official Account Operations',
    cnTitle: '微信公众号运营',
    type: 'CONTENT STRATEGY / BRAND COMMUNICATION',
    year: '2026',
    image: asset('wechat-article-list-01.webp'),
    detail: '围绕手机壳产品系列与企业品牌建设，负责微信公众号原创图文内容的选题、文案组织、视觉排版与发布维护。',
    background: '公众号承担产品发布与企业品牌传播职能，需要围绕新品、系列与功能卖点持续产出原创图文，并保持后台数据跟踪。',
    layout: 'work-card',
    role: '微信公众号内容策划与运营',
    scope: '选题策划 · 原创文案 · 图文排版 · 数据跟踪',
    focus: '产品内容与企业品牌传播',
    responsibilities: ['围绕新品上市、产品系列及功能卖点策划公众号选题', '撰写产品介绍与企业宣传文案，梳理产品功能、外观、配色及应用场景', '完成图文素材整理、文章排版、发布与日常维护', '跟踪文章阅读、点赞、分享及留言等数据'],
    outcome: ['运营公众号期间累计发布 12 篇原创内容，账号总用户 56 人', '按已发布文章统计，14 条记录总浏览量 1,122 次，单篇平均 80.1 次，中位数 60.5 次', '撰写代表产品文章《iPhone Duo Series｜炫影散热壳》，围绕散热结构、旋转支架与材质卖点展开'],
    variant: 'wechat',
  },
]

const totalProjects = String(projects.length).padStart(2, '0')

/* ------------------------------------------------------------------ *
 * Small hooks
 * ------------------------------------------------------------------ */

function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])
}

function useScrollState() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return scrolled
}

/* ------------------------------------------------------------------ *
 * Shared pieces
 * ------------------------------------------------------------------ */

function Mark() {
  return (
    <a href="#top" className="brand-mark" aria-label="Yaqing Yuan home">
      <span className="brand-word">YY<span className="brand-dot">.</span></span>
      <span className="brand-sub">YAQING YUAN</span>
    </a>
  )
}

function SectionIndex({ no, label, en }: { no: string; label: string; en: string }) {
  return (
    <div className="section-index-row">
      <span className="section-no">{no}</span>
      <span className="section-index-label">{label}</span>
      <span className="section-index-en">{en}</span>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Navigation
 * ------------------------------------------------------------------ */

function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrollState()
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const links = [
    { label: 'Work', en: '项目', href: '#work' },
    { label: 'About', en: '关于', href: '#about' },
    { label: 'Capabilities', en: '能力', href: '#capabilities' },
    { label: 'Results', en: '成果', href: '#results' },
    { label: 'Contact', en: '联系', href: '#contact' },
  ]

  return (
    <header className={`nav-shell ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        <Mark />
        <nav className="nav-links" aria-label="Main navigation">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="nav-side">
          <a className="nav-mail" href="mailto:13838616484@163.com">Email <ArrowUpRight size={14} /></a>
          <button type="button" className="nav-toggle" onClick={() => setOpen(true)} aria-label="打开菜单">
            <MenuIcon size={19} />
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-nav">
          <button type="button" className="mobile-close" onClick={() => setOpen(false)} aria-label="关闭菜单"><X size={20} /></button>
          <div className="mobile-nav-list">
            {links.map((link, i) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                <span>0{i + 1}</span><strong>{link.label}</strong><em>{link.en}</em><ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

/* ------------------------------------------------------------------ *
 * Hero — asymmetric editorial composition
 * ------------------------------------------------------------------ */

const heroWords = [
  { cn: '市场运营', en: 'MARKETING OPERATIONS' },
  { cn: '内容营销', en: 'CONTENT MARKETING' },
  { cn: '海外业务', en: 'OVERSEAS BUSINESS' },
  { cn: '项目落地', en: 'PROJECT EXECUTION' },
]

function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setWordIndex((i) => (i + 1) % heroWords.length), 2600)
    return () => window.clearInterval(timer)
  }, [])
  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-eyebrow"><span>PERSONAL PORTFOLIO</span><i /><span>2026—27</span></div>
          <h1 className="hero-name">Yaqing<br /><em>Yuan</em><span className="hero-name-dot">.</span></h1>
          <p className="hero-role">Marketing &amp; Business Operations</p>
          <div className="hero-rotator" aria-live="polite">
            <span className="hero-rotator-cn" key={`cn-${wordIndex}`}>{heroWords[wordIndex].cn}</span>
            <span className="hero-rotator-en" key={`en-${wordIndex}`}>{heroWords[wordIndex].en}</span>
          </div>
          <p className="hero-statement">让市场洞察<br /><em>转化为增长。</em></p>
          <div className="hero-actions">
            <a className="hero-primary" href="#work">查看项目 <ArrowDownRight size={17} /></a>
            <a className="hero-secondary" href="mailto:13838616484@163.com">联系我 <ArrowUpRight size={15} /></a>
          </div>
        </div>

        <div className="hero-dynamic" aria-hidden="true">
          <div className="hero-dynamic-frame">
            <span className="hero-dynamic-tag">CORE FOCUS / 核心方向</span>
            <div className="hero-dynamic-stage">
              {heroWords.map((word, i) => (
                <span className={`hero-dynamic-word ${i === wordIndex ? 'is-active' : ''}`} key={word.en}>{word.cn}</span>
              ))}
            </div>
            <div className="hero-dynamic-rule"><i style={{ transform: `scaleX(${(wordIndex + 1) / heroWords.length})` }} /></div>
            <span className="hero-dynamic-count">0{wordIndex + 1} / 0{heroWords.length}</span>
          </div>
          <span className="hero-dynamic-caption">MARKETING · CONTENT · OVERSEAS · EXECUTION</span>
        </div>
      </div>
      <div className="hero-foot">
        <span>01 / {totalProjects} SELECTED PROJECTS</span>
        <a href="#work" className="hero-scroll">向下浏览 <ArrowDownRight size={15} /></a>
        <span>MARKETING · CONTENT · OVERSEAS</span>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * Double-row seamless marquee — row 1 right, row 2 left
 * ------------------------------------------------------------------ */

function MarqueeRow({ items, direction, label }: { items: typeof marqueeTop; direction: 'left' | 'right'; label: string }) {
  const [paused, setPaused] = useState(false)
  const doubled = [...items, ...items]
  return (
    <div className="marquee-row">
      <div className="marquee-row-label">{label} <ArrowRight size={12} /></div>
      <div
        className={`marquee-viewport ${paused ? 'is-paused' : ''} marquee-${direction}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="marquee-track">
          {doubled.map((item, i) => (
            <figure className="marquee-card" key={`${item.src}-${i}`}>
              <img src={item.src} alt={item.label} loading="lazy" draggable={false} />
              <figcaption>{item.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  )
}

function Marquee() {
  return (
    <section className="marquee-section" aria-label="真实项目内容预览">
      <div className="marquee-intro">
        <span className="section-no">00</span>
        <div>
          <h2>Selected Materials</h2>
          <p>来自官网、社媒、公众号与 CES 项目的真实内容示例。</p>
        </div>
        <span className="marquee-intro-note">双向循环 · 悬停暂停</span>
      </div>
      <MarqueeRow items={marqueeTop} direction="right" label="WEBSITE / CES / WECHAT" />
      <MarqueeRow items={marqueeBottom} direction="left" label="SOCIAL MEDIA" />
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * About — introduction + career timeline
 * ------------------------------------------------------------------ */

const timeline = [
  { period: '2026 — 27', title: 'CES 2027 国际展会筹备', org: '佛山市祺伟科技有限公司', note: '制作产品英文报价表、型号表与海外客户沟通资料。' },
  { period: '2026', title: '企业英文官网内容运营', org: '佛山市祺伟科技有限公司', note: '独立负责官网后续内容更新、英文文案撰写、产品资料与视觉素材发布。' },
  { period: '2026', title: '国内外社交媒体矩阵运营', org: '佛山市祺伟科技有限公司', note: '参与小红书、抖音、视频号、Instagram、Facebook、YouTube 账号搭建与内容维护。' },
  { period: '2026', title: '微信公众号内容策划', org: '佛山市祺伟科技有限公司', note: '负责原创选题、文案组织、图文排版与后台数据跟踪。' },
]

function About() {
  return (
    <section className="about section-wrap" id="about">
      <SectionIndex no="01" label="关于我" en="ABOUT" />
      <div className="about-grid">
        <div className="about-portrait" data-reveal>
          <img src={asset('profile.jpeg')} alt="袁雅情个人照片" />
          <div className="about-portrait-caption"><span>YAQING YUAN</span><span>MARKETING / GLOBAL / OPERATIONS</span></div>
        </div>
        <div className="about-copy" data-reveal>
          <p className="overline">HELLO, I'M YAQING YUAN.</p>
          <h2>连接市场与业务，<br /><em>推动想法落地。</em></h2>
          <p className="about-lead">我是一名关注市场增长与商业落地的复合型运营人才，拥有国内外新媒体运营、海外客户开发、市场推广及商务项目协调经验。熟悉从内容策划、渠道维护到客户沟通与项目推进的工作流程。</p>
          <p className="about-body">曾负责国内外社交媒体平台运营，通过内容策划、产品推广及线上渠道开发海外客户；参与企业官网、公众号和 CES 2027 国际消费电子展参展筹备。我希望将市场分析、内容营销、商务沟通与数据能力结合起来，逐步独立负责市场项目与业务增长。</p>
          <div className="about-links">
            <a href="mailto:13838616484@163.com"><Mail size={15} /> 13838616484@163.com <ArrowUpRight size={13} /></a>
            <a href="tel:13838616484">+86 138 3861 6484 <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </div>
      <div className="about-timeline" data-reveal>
        <div className="timeline-heading"><span className="section-no">01.1</span><h3>Experience &amp; Practice</h3><p>按项目时间线梳理官网、社媒与展会相关实践。</p></div>
        <div className="timeline-list">
          {timeline.map((item) => (
            <article className="timeline-row" key={item.period + item.title}>
              <span className="timeline-period">{item.period}</span>
              <div className="timeline-main"><h4>{item.title}</h4><span>{item.org}</span></div>
              <p>{item.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * Work — editorial grid + case narrative overlay
 * ------------------------------------------------------------------ */

function CaseEvidence({ project }: { project: Project }) {
  if (project.variant === 'ces') {
    return (
      <div className="evidence-stack">
        <section>
          <div className="evidence-heading"><span className="case-kicker">01 / 参展背景</span><h3>CES 2027 参展确认函</h3><p>公司参展背景材料。登记人为公司负责人，页面仅用于说明公司参展筹备背景。</p></div>
          <a className="evidence-figure evidence-figure-wide" href={asset('ces-invitation-redacted.jpg')} target="_blank" rel="noreferrer"><img src={asset('ces-invitation-redacted.jpg')} alt="CES 2027 company registration letter with personal details redacted" loading="lazy" /></a>
        </section>
        <section>
          <div className="evidence-heading"><span className="case-kicker">02 / 英文产品资料</span><h3>英文产品报价表</h3><p>节选页面展示，保留产品图片、英文规格与报价信息。</p></div>
          <div className="evidence-grid">{cesGallery.slice(1).map((item) => (
            <figure className="evidence-figure evidence-figure-landscape" key={item.src}><a href={item.src} target="_blank" rel="noreferrer"><img src={item.src} alt={item.label} loading="lazy" /></a><figcaption><span>{item.label}</span><p>{item.note}</p></figcaption></figure>
          ))}</div>
        </section>
        <section>
          <div className="evidence-heading"><span className="case-kicker">03 / 型号资料</span><h3>英文型号表</h3><p>以下为英文型号表节选，原始表格可下载查看。</p></div>
          <a className="evidence-figure evidence-figure-wide" href={asset('ces-model-list-preview.png')} target="_blank" rel="noreferrer"><img src={asset('ces-model-list-preview.png')} alt="英文平板保护壳型号与适配表预览" loading="lazy" /></a>
        </section>
      </div>
    )
  }

  if (project.variant === 'social') {
    return (
      <div className="evidence-stack">
        <section>
          <div className="evidence-heading"><span className="case-kicker">01 / CONTENT SHOWCASE</span><h3>六个平台内容展示</h3><p>展示不同平台的内容形态与运营方向。</p></div>
          <div className="evidence-grid evidence-grid-three">{socialShowcase.map((item) => (
            <figure className="evidence-figure evidence-figure-landscape" key={item.title}><img src={item.src} alt={`${item.title} 内容作品`} loading="lazy" /><figcaption><span>{item.platform}</span><strong>{item.title}</strong><p>{item.views}</p></figcaption></figure>
          ))}</div>
        </section>
        <section>
          <div className="evidence-heading"><span className="case-kicker">02 / ACCOUNT MATRIX</span><h3>平台账号矩阵</h3><p>呈现各平台主页定位与阶段性数据。</p></div>
          <div className="evidence-grid evidence-grid-three">{socialAccounts.map((account) => (
            <figure className="evidence-figure evidence-figure-portrait" key={account.en}><img src={account.src} alt={`${account.name} 账号主页`} loading="lazy" /><figcaption><span>{account.en}</span><strong>{account.name}</strong><p>{account.handle} · {account.metric}</p></figcaption></figure>
          ))}</div>
        </section>
        <section>
          <div className="evidence-heading"><span className="case-kicker">03 / FEATURED CONTENT</span><h3>表现较好的内容样例</h3><p>内容围绕产品展示、工厂生产与商务场景展开。</p></div>
          <div className="evidence-grid evidence-grid-three">
            <figure className="evidence-figure evidence-figure-portrait"><img src={asset('social-douyin-posts.webp')} alt="抖音产品与工厂内容" loading="lazy" /><figcaption><span>DOUYIN / PRODUCT &amp; FACTORY</span><strong>产品展示</strong><p>通过实拍短视频呈现产品外观、配色与使用细节。</p></figcaption></figure>
            <figure className="evidence-figure evidence-figure-portrait"><img src={asset('social-facebook-content.webp')} alt="Facebook海外社媒内容" loading="lazy" /><figcaption><span>FACEBOOK / BRAND CONTENT</span><strong>品牌传播</strong><p>围绕企业形象、产品信息与海外客户需求组织内容。</p></figcaption></figure>
            <figure className="evidence-figure evidence-figure-portrait"><img src={asset('social-channels-posts.webp')} alt="微信视频号工厂与商务内容" loading="lazy" /><figcaption><span>WECHAT CHANNELS / BUSINESS</span><strong>工厂与商务场景</strong><p>覆盖供应商主题、客户来访、外贸出货与合作内容。</p></figcaption></figure>
          </div>
        </section>
      </div>
    )
  }

  if (project.variant === 'wechat') {
    return (
      <div className="evidence-stack">
        <section>
          <div className="evidence-heading"><span className="case-kicker">01 / OFFICIAL ACCOUNT PROFILE</span><h3>祺伟科技手机壳｜广东佛山</h3><p>围绕手机壳生产、批发与定制，持续更新新品、适配机型、产品实拍、工厂生产和发货信息。</p></div>
          <div className="wechat-overview">
            <div className="wechat-copy">
              <div className="wechat-kpis"><div><strong>56</strong><span>总用户数</span></div><div><strong>12</strong><span>原创内容</span></div><div><strong>256</strong><span>最高单篇浏览</span></div></div>
              <a className="inline-link" href="https://mp.weixin.qq.com/s/oBxcxEPEVAEmVSOseZjmgA" target="_blank" rel="noreferrer">打开代表产品文章 <ArrowUpRight size={15} /></a>
              <small>代表文章：iPhone Duo Series｜炫影散热壳</small>
            </div>
            <figure className="evidence-figure"><img src={asset('wechat-backend-data.png')} alt="微信公众号后台文章数据" loading="lazy" /><figcaption><span>WECHAT ANALYTICS</span><p>公众号后台文章数据</p></figcaption></figure>
          </div>
        </section>
        <section>
          <div className="evidence-heading"><span className="case-kicker">02 / ARTICLE PERFORMANCE</span><h3>文章内容表现</h3><p>结合已发布文章与后台数据，呈现内容表现。</p></div>
          <div className="wechat-stats"><div><strong>1,122</strong><span>14 篇文章总浏览量</span></div><div><strong>80.1</strong><span>单篇平均浏览量</span></div><div><strong>60.5</strong><span>单篇浏览量中位数</span></div><div><strong>256</strong><span>最高单篇浏览量</span></div></div>
          <div className="wechat-content">
            <div className="wechat-list"><h4>文章浏览量记录</h4>{wechatArticles.map((item) => <div className="wechat-row" key={item.date}><span>{item.date}</span><strong>{item.title}</strong><b>{item.views}</b></div>)}<a className="inline-link" href="https://mp.weixin.qq.com/s/oBxcxEPEVAEmVSOseZjmgA" target="_blank" rel="noreferrer">查看原文 <ArrowUpRight size={14} /></a></div>
            <div className="evidence-grid">{['wechat-article-list-01.webp', 'wechat-article-detail.webp'].map((f) => (
              <figure className="evidence-figure evidence-figure-portrait" key={f}><img src={asset(f)} alt="公众号文章页面" loading="lazy" /><figcaption><span>WECHAT ARTICLE SAMPLE</span></figcaption></figure>
            ))}</div>
          </div>
        </section>
      </div>
    )
  }

  if (project.gallery) {
    return <div className="evidence-grid">{project.gallery.map((item, i) => (
      <figure className={`evidence-figure ${i === 0 ? 'is-lead' : 'evidence-figure-landscape'}`} key={item.src}><img src={item.src} alt={item.label} loading="lazy" /><figcaption><span>{item.label}</span><p>{item.note}</p></figcaption></figure>
    ))}</div>
  }
  return null
}

function CasePanel({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="case-overlay" role="dialog" aria-modal="true" aria-label={project.title} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="case-panel">
        <div className="case-topline"><span>PROJECT {project.no} / CASE STUDY</span><button type="button" onClick={onClose} aria-label="关闭项目详情"><span>CLOSE</span><X size={20} /></button></div>

        <header className="case-header">
          <span className="case-kicker">{project.type}</span>
          <h2>{project.title}</h2>
          <p className="case-cn">{project.cnTitle}</p>
          <p className="case-detail">{project.detail}</p>
          <span className="case-year">{project.year}</span>
        </header>

        <div className="case-meta">
          <div><span>项目背景 / BACKGROUND</span><p>{project.background}</p></div>
          <div><span>我的职责 / ROLE</span><p>{project.role ?? '项目执行与内容运营'}</p></div>
          <div><span>工作范围 / SCOPE</span><p>{project.scope ?? '市场推广 · 内容策划 · 项目执行'}</p></div>
          <div><span>项目聚焦 / FOCUS</span><p>{project.focus ?? project.cnTitle}</p></div>
        </div>

        <div className="case-narrative">
          <section><span className="case-kicker">MY CONTRIBUTION / 实际执行</span><ul>{project.responsibilities?.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section><span className="case-kicker">PROJECT OUTCOME / 项目成果</span><ul>{project.outcome?.map((item) => <li key={item}>{item}</li>)}</ul></section>
        </div>

        {project.files && (
          <section className="case-files">
            <div className="case-files-heading"><span className="case-kicker">ORIGINAL WORK FILES / 原始资料</span><p>以下为英文报价与型号资料的节选文件，可打开查看整理方式。</p></div>
            <div className="case-file-grid">{project.files.map((file) => (
              <a className="case-file" href={file.href} key={file.href} target="_blank" rel="noreferrer">
                <span className="case-file-type">{file.href.endsWith('.pptx') ? 'PPTX' : 'XLSX'}</span>
                <strong>{file.label}</strong><small>{file.detail}</small>
                <span className="case-file-link">OPEN FILE <ArrowUpRight size={14} /></span>
              </a>
            ))}</div>
          </section>
        )}

        <section className="case-evidence"><span className="case-kicker">WORK SAMPLES / 作品示例</span><CaseEvidence project={project} /></section>

        {project.url && <a className="case-visit" href={project.url} target="_blank" rel="noreferrer">VISIT LIVE WEBSITE <ArrowUpRight size={16} /></a>}
      </div>
    </div>
  )
}

function Work() {
  const [selected, setSelected] = useState<Project | null>(null)
  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selected])

  return (
    <>
      <section className="work section-wrap" id="work">
        <SectionIndex no="02" label="代表项目" en="SELECTED WORK" />
        <div className="work-heading" data-reveal>
          <h2>Selected<br /><em>work.</em></h2>
          <p>从市场推广到项目协同，<br />让每一次执行都服务于业务目标。</p>
        </div>
        <div className="work-grid">
          {projects.map((p) => (
            <article className={`work-item ${p.layout}`} key={p.no} data-reveal>
              <button type="button" className="work-image" onClick={() => setSelected(p)} aria-label={`查看项目：${p.title}`}>
                <img src={p.image} alt={p.title} loading="lazy" />
                <span className="work-image-overlay"><span>VIEW CASE</span><ArrowUpRight size={22} /></span>
              </button>
              <div className="work-info">
                <div className="work-info-top"><span className="work-no">{p.no}</span><span className="work-year">{p.year}</span></div>
                <h3>{p.title}</h3>
                <p className="work-cn">{p.cnTitle}</p>
                <p className="work-detail">{p.detail}</p>
                <button type="button" className="work-open" onClick={() => setSelected(p)}>查看案例 <ArrowUpRight size={14} /></button>
              </div>
            </article>
          ))}
        </div>
        <div className="work-foot"><span>市场运营 · 内容营销 · 商务项目</span><a href="mailto:13838616484@163.com">联系我 <ArrowUpRight size={14} /></a></div>
      </section>
      {selected && <CasePanel project={selected} onClose={() => setSelected(null)} />}
    </>
  )
}

/* ------------------------------------------------------------------ *
 * Capabilities — editorial list, no progress bars
 * ------------------------------------------------------------------ */

const capabilities = [
  { no: '01', en: 'MARKETING OPERATIONS', cn: '市场运营', desc: '市场推广 / 渠道维护 / 营销执行 / 效果跟踪' },
  { no: '02', en: 'OVERSEAS MARKETING', cn: '海外市场拓展', desc: '海外客户开发 / 市场调研 / 国际展会 / 商务沟通' },
  { no: '03', en: 'CONTENT MARKETING', cn: '内容营销', desc: '国内外社媒运营 / 内容策划 / 产品推广 / 品牌传播' },
  { no: '04', en: 'PROJECT & BUSINESS OPERATIONS', cn: '项目与商务协同', desc: '跨部门协调 / 商务合作 / 项目推进 / 资源整合' },
]

function Capabilities() {
  return (
    <section className="capabilities section-wrap" id="capabilities">
      <SectionIndex no="03" label="能力方向" en="CAPABILITIES" />
      <div className="cap-heading" data-reveal>
        <h2>Beyond<br /><em>execution.</em></h2>
        <p>市场运营不止于内容发布。<br />我关注渠道、客户、项目与业务结果之间的连接。</p>
      </div>
      <div className="cap-list">
        {capabilities.map((item) => (
          <article className="cap-row" key={item.no} data-reveal>
            <span className="cap-no">{item.no}</span>
            <div className="cap-title"><h3>{item.cn}</h3><span>{item.en}</span></div>
            <p>{item.desc}</p>
            <Plus size={18} className="cap-plus" />
          </article>
        ))}
      </div>
      <div className="tool-strip"><span>TOOLS &amp; BUSINESS SKILLS</span><div>MARKET RESEARCH <i /> CONTENT PLANNING <i /> EXCEL <i /> POWERPOINT <i /> PYTHON <i /> STATA <i /> SQL</div></div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * Results — designed numerals with real statistical scope
 * ------------------------------------------------------------------ */

const results = [
  { value: '300', suffix: '万+', en: 'RMB ORDER VALUE', cn: '累计新开发客户开单金额', scope: '统计口径：新开发客户累计开单金额，人民币。' },
  { value: '35', suffix: '+', en: 'NEW LEADS / MONTH', cn: '月均新增客户', scope: '统计口径：月均新增客户数量，来自业务记录。' },
  { value: '06', suffix: '', en: 'CONTENT PLATFORMS', cn: '国内外内容渠道运营', scope: '平台：小红书 / 抖音 / 视频号 / Instagram / Facebook / YouTube。' },
]

function Results() {
  return (
    <section className="results section-wrap" id="results">
      <SectionIndex no="04" label="数据成果" en="RESULTS" />
      <div className="results-heading" data-reveal><h2>Numbers with<br /><em>context.</em></h2><p>数据来自账号后台与业务记录，统计口径随项标注。</p></div>
      <div className="results-grid">
        {results.map((r) => (
          <article className="result-card" key={r.en} data-reveal>
            <span className="result-en">{r.en}</span>
            <strong className="result-number">{r.value}<em>{r.suffix}</em></strong>
            <h3>{r.cn}</h3>
            <p className="result-scope">{r.scope}</p>
          </article>
        ))}
      </div>
      <div className="results-note"><span>CES 2027</span><p>参与公司 CES 2027 国际消费电子展前期筹备，制作产品英文报价表、型号表与海外客户沟通资料。<a href="#work">查看项目 <ArrowUpRight size={13} /></a></p></div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * Contact — quiet closing
 * ------------------------------------------------------------------ */

function Contact() {
  return (
    <footer className="contact-section" id="contact">
      <div className="contact-inner">
        <SectionIndex no="05" label="联系我" en="CONTACT" />
        <p className="contact-overline" data-reveal>OPEN TO MARKETING OPPORTUNITIES</p>
        <h2 data-reveal>Let's Work<br /><em>Together.</em></h2>
        <a className="contact-email" href="mailto:13838616484@163.com" data-reveal>13838616484@163.com <ArrowUpRight size={24} /></a>
        <div className="contact-bottom">
          <div><Mark /><span>MARKETING OPERATIONS / OVERSEAS MARKETING / PROJECT COORDINATION</span></div>
          <div className="contact-details"><a href="tel:13838616484">+86 138 3861 6484</a><span>HANGZHOU, CHINA · 2026—27</span></div>
          <a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */

export default function App() {
  useReveal()
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Capabilities />
        <Results />
        <Contact />
      </main>
    </div>
  )
}
