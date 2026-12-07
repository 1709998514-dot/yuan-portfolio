import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, ArrowRight, X, Plus, Instagram, Mail, Menu as MenuIcon } from 'lucide-react'

// GitHub Pages deploys this site under /yuan-portfolio/. Public images live directly in public/.
const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

type Project = {
  no: string
  title: string
  type: string
  year: string
  image?: string
  poster?: string
  detail: string
  className?: string
  gallery?: { src: string; label: string; note: string }[]
  responsibilities?: string[]
  outcome?: string[]
  files?: { label: string; href: string; detail: string }[]
  showModelTable?: boolean
  focus?: string
  url?: string
  role?: string
  scope?: string
}

const websiteGallery = [
  { src: asset('website-home.png'), label: '01 / WEBSITE HOMEPAGE', note: '英文官网首页与产品主视觉展示。' },
  { src: asset('website-products.png'), label: '02 / PRODUCT CATALOG', note: '产品系列分类、产品图与英文名称展示。' },
  { src: asset('website-detail.png'), label: '03 / PRODUCT DETAIL', note: '详情页中的英文功能介绍与卖点呈现。' },
  { src: asset('website-articles.png'), label: '04 / CONTENT MARKETING', note: 'Product Spotlight 文章列表与内容发布页面。' },
  { src: asset('website-admin.png'), label: '05 / CONTENT MANAGEMENT', note: '网站后台产品管理与编辑界面。' },
]

const phoneCaseGallery = [
  { src: asset('phone-case-colors.png'), label: '01 / COLOR COLLECTION', note: '系列配色统一展示。' },
  { src: asset('phone-case-hero.jpg'), label: '02 / PRODUCT KEY VISUAL', note: '产品整体外观与结构主视觉。' },
  { src: asset('phone-case-matte.jpg'), label: '03 / MATTE FINISH', note: '围绕哑光触感与防污特点组织卖点图。' },
  { src: asset('phone-case-kickstand.jpg'), label: '04 / FOLDABLE KICKSTAND', note: '展示支架展开状态与使用场景。' },
  { src: asset('phone-case-magnetic.jpg'), label: '05 / MAGNETIC COMPATIBILITY', note: '突出磁吸环结构与配件适配。' },
  { src: asset('phone-case-wireless.jpg'), label: '06 / WIRELESS CHARGING', note: '展示产品与无线充电配件配合使用。' },
  { src: asset('phone-case-buttons.jpg'), label: '07 / METAL BUTTON DETAILS', note: '聚焦独立金属按键与细节表现。' },
]

const cesGallery = [
  { src: asset('ces-invitation-redacted.jpg'), label: '01 / CES COMPANY REGISTRATION LETTER', note: 'CES 2027 公司注册确认函节选。' },
  { src: asset('ces-quote-01.jpg'), label: '02 / CRYSTAL COLOR CLEAR MAGNETIC', note: '英文产品报价 PPT 原始页面。' },
  { src: asset('ces-quote-02.jpg'), label: '03 / CRYSTAL COLOR COLORFUL MAGNETIC', note: '英文产品报价 PPT 原始页面。' },
  { src: asset('ces-quote-03.jpg'), label: '04 / CRYSTAL COLOR GRADIENT GLITTER MAGNETIC', note: '英文产品报价 PPT 原始页面。' },
  { src: asset('ces-quote-04.jpg'), label: '05 / CRYSTAL COLOR FOXTAIL PATTERN MAGNETIC', note: '英文产品报价 PPT 原始页面。' },
  { src: asset('ces-quote-05.jpg'), label: '06 / CRYSTAL COLOR CLEAR 360 ROTATING STAND', note: '英文产品报价 PPT 原始页面。' },
]

const portfolioShowcase = [
  { src: asset('website-home.png'), alt: '官网首页展示' },
  { src: asset('website-admin.png'), alt: '网站后台管理界面' },
  { src: asset('phone-case-colors.png'), alt: '手机壳系列配色展示' },
  { src: asset('ces-invitation-redacted.jpg'), alt: 'CES 2027 注册确认函' },
  { src: asset('website-articles.png'), alt: '官网文章列表页面' },
  { src: asset('social-youtube-views.webp'), alt: 'YouTube 视频矩阵截图' },
  { src: asset('wechat-dashboard.webp'), alt: '微信公众号后台数据截图' },
  { src: asset('wechat-article-detail.webp'), alt: '公众号代表文章截图' },
  { src: asset('social-xhs-posts.webp'), alt: '小红书主页截图' },
  { src: asset('phone-case-kickstand.jpg'), alt: '手机壳营销图' },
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
    type: 'WEBSITE OPERATIONS / CONTENT MARKETING',
    year: '2026',
    image: asset('website-home.png'),
    detail: '公司委托第三方完成网站基础框架后，独立负责官网后续英文内容运营、产品资料整理、页面更新与内容发布。',
    className: 'project-tall',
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
    type: 'PRODUCT VISUAL DESIGN / E-COMMERCE',
    year: '2026',
    image: asset('phone-case-colors.png'),
    detail: '围绕手机壳产品特点与海外展示需求，完成系列配色展示、英文卖点图与产品视觉素材整理。',
    className: 'project-tall',
    gallery: phoneCaseGallery,
    role: '产品视觉策划与营销素材制作',
    scope: '产品主视觉 · 系列配色 · 英文卖点图',
    responsibilities: ['梳理产品外观、结构与功能信息，提炼核心卖点', '整理并呈现多种系列配色，保持结构与外观一致', '制作整体展示图、细节图及功能卖点图', '围绕折叠支架、磁吸适配、无线充电等特点组织英文视觉内容', '完成营销图片的版式编排与视觉统一'],
    outcome: ['形成一套包含系列配色、主视觉与功能细节的产品展示素材', '将产品结构特点与使用场景转化为直观的英文营销表达', '为官网展示、客户沟通及平台素材准备提供视觉支持'],
  },
  {
    no: '03',
    title: 'CES 2027 · International Exhibition Preparation',
    type: 'OVERSEAS MARKETING / EXHIBITION',
    year: '2026—27',
    image: asset('ces-quote-01.jpg'),
    detail: '参与公司 CES 2027 国际消费电子展前期筹备，整理英文产品报价资料、型号适配表及海外客户沟通内容。',
    className: 'project-tall',
    gallery: cesGallery,
    role: '展会资料整理与英文产品展示支持',
    scope: 'CES 筹备 · 英文产品 PPT · 型号规格表',
    focus: '公司展会筹备与产品资料支持',
    responsibilities: ['整理 CES 2027 公司注册确认函及展会背景资料', '制作英文产品报价与展示 PPT，梳理图片、材质、厚度、MOQ、颜色及报价信息', '整理平板保护套英文型号表，梳理品牌、设备适配型号、库存状态与单价', '准备海外客户沟通资料'],
    outcome: ['形成 5 页手机壳英文产品报价 PPT', '整理 22 条平板保护套型号记录，便于按品牌和设备型号查询', '保留原始 PPTX 与 Excel 文件，便于招聘者查看具体资料'],
    showModelTable: true,
    files: [
      { label: 'English Product Quotation PPT', href: asset('resources/Crystal-Color-Clear-Magnetic-Quotation-Sheet.pptx'), detail: '5-page original PowerPoint · Phone case range and quotations' },
      { label: 'Tablet Case Model List (Excel)', href: asset('resources/360-Rotating-Foldable-Stand-Tablet-Case-Model-List.xlsx'), detail: 'Original Excel workbook · 22 model records · 11 source columns' },
    ],
  },
  {
    no: '04',
    title: 'Global Social Media Operations',
    type: 'CONTENT MARKETING / DIGITAL',
    year: '2026',
    image: asset('social-cover-collage.jpg'),
    detail: '围绕手机壳产品推广与工厂品牌传播，参与国内外社交媒体账号搭建、内容策划、拍摄剪辑和日常维护。',
    className: 'project-tall',
    gallery: [],
    role: '国内外社交媒体内容运营',
    scope: '6 个平台 · 内容策划 · 拍摄剪辑 · 数据复盘',
    focus: '国内外社媒账号与内容运营',
    responsibilities: ['维护小红书、抖音、微信视频号等国内渠道，参与选题策划、文案撰写、拍摄、剪辑与发布', '参与 Instagram、Facebook、YouTube 等海外账号搭建与日常维护', '围绕产品功能、配色、工厂环境、生产流程及批发定制服务规划内容主题', '根据平台内容形态调整视频比例、字幕语言、标题与标签', '跟踪播放量、粉丝与互动数据，观察不同内容主题的表现'],
    outcome: ['抖音主页截图记录 726 位粉丝、666 次获赞；视频号主页截图记录 279 位关注者；小红书主页截图记录 141 位粉丝、194 次获赞与收藏', 'Facebook 主页截图记录 286 位粉丝；Instagram 主页截图记录 16 位粉丝、10 条帖子；海外渠道持续发布产品与工厂内容', '多条代表视频内容覆盖产品展示、供应商主题、客户来访、外贸出货等方向'],
  },
  {
    no: '05',
    title: 'WeChat Official Account Operations',
    type: 'CONTENT STRATEGY / BRAND COMMUNICATION',
    year: '2026',
    image: asset('wechat-article-list-01.webp'),
    detail: '围绕手机壳产品系列与企业品牌建设，负责微信公众号原创图文内容的选题、文案组织、视觉排版与发布维护。',
    className: 'project-tall',
    gallery: [],
    role: '微信公众号内容策划与运营',
    scope: '选题策划 · 原创文案 · 图文排版 · 数据跟踪',
    focus: '产品内容与企业品牌传播',
    responsibilities: ['围绕新品上市、产品系列及功能卖点策划公众号选题', '撰写产品介绍与企业宣传文案，梳理产品功能、外观、配色及应用场景', '完成图文素材整理、文章排版、发布与日常维护', '跟踪文章阅读、点赞、分享及留言等数据'],
    outcome: ['公众号主页截图显示总用户数 56 人、原创内容 12 篇', '按发布列表中可辨识的 14 条记录统计：总浏览量 1,122 次，单篇平均 80.1 次，中位数 60.5 次', '代表文章《走进祺伟科技｜专注手机壳生产、批发与定制》浏览 256 次'],
  },
]

const totalProjects = String(projects.length).padStart(2, '0')

function Mark() {
  return <a href="#top" className="brand-mark" aria-label="Yaqing Yuan home"><svg viewBox="0 0 256 256" aria-hidden="true"><path d="M144 256H27.598L144 139.598ZM256 207.5 200 256V56H0L48 0h208ZM0 204.402V112h92.402Z" fill="currentColor" /></svg><span>YY<span className="brand-dot">.</span></span></a>
}

function Navbar() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  const links = [{ label: 'Projects', href: '#work' }, { label: 'About Me', href: '#about' }, { label: 'Strengths', href: '#capabilities' }, { label: 'Contact', href: '#contact' }]

  return <header className="nav-shell"><div className="nav-inner"><Mark/><nav className="nav-links">{links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</nav><div className="nav-side"><a className="nav-mail" href="mailto:15938615608@163.com"><Mail size={15}/> Email</a><button type="button" className="nav-toggle" onClick={() => setOpen(true)} aria-label="Open menu"><MenuIcon size={18}/></button></div></div>{open && <div className="mobile-nav"><button type="button" className="mobile-close" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18}/></button><div>{links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={16}/></a>)}</div></div>}</header>
}

function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef(0)
  const offsetRef = useRef(0)
  const velocityRef = useRef(-0.36)
  const draggingRef = useRef(false)
  const [dragging, setDragging] = useState(false)
  const pointerRef = useRef({ x: 0, offset: 0, time: 0 })

  useEffect(() => {
    let last = 0
    const tick = (time: number) => {
      const track = trackRef.current
      if (track) {
        const dt = Math.min(32, time - last || 16)
        if (!draggingRef.current) {
          velocityRef.current *= 0.985
          if (Math.abs(velocityRef.current) < 0.24) velocityRef.current = -0.24
          offsetRef.current += velocityRef.current * dt
        }
        const half = track.scrollWidth / 2
        if (half > 0) {
          if (offsetRef.current <= -half) offsetRef.current += half
          if (offsetRef.current > 0) offsetRef.current -= half
        }
        track.style.transform = `translate3d(${offsetRef.current}px,0,0)`
      }
      last = time
      frameRef.current = requestAnimationFrame(tick)
    }
    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [])

  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true
    setDragging(true)
    velocityRef.current = 0
    pointerRef.current = { x: e.clientX, offset: offsetRef.current, time: performance.now() }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    const now = performance.now()
    const dt = Math.max(1, now - pointerRef.current.time)
    const dx = e.clientX - pointerRef.current.x
    velocityRef.current = (dx / dt) * 16
    offsetRef.current = pointerRef.current.offset + dx
    pointerRef.current.time = now
    pointerRef.current.x = e.clientX
    pointerRef.current.offset = offsetRef.current
  }

  const up = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false
    setDragging(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  return <section className="marquee-section" aria-label="Portfolio highlights"><div className="marquee-label"><span>项目精选</span><span>作品浏览 <ArrowRight size={13}/></span></div><div className="marquee-window"><div className="curve-mask top-mask"/><div ref={trackRef} className={`marquee-track ${dragging ? 'grabbing' : ''}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>{[...portfolioShowcase, ...portfolioShowcase].map((item, i) => <div className="marquee-slide" key={i}><img src={item.src} alt={item.alt} draggable={false} loading="lazy"/></div>)}</div><div className="curve-mask bottom-mask"/></div></section>
}

function Hero() {
  return <section className="hero" id="top"><div className="hero-visual" aria-hidden="true"><div className="hero-video"><video autoPlay muted loop playsInline preload="metadata" poster={asset('hero-video-poster.jpg')}><source src={asset('videos/portfolio-hero-reel.mp4')} type="video/mp4"/></video></div><span className="hero-orb hero-orb-one"/><span className="hero-orb hero-orb-two"/><span className="hero-gridline"/></div><div className="hero-content"><div className="eyebrow"><span className="eyebrow-line"/> 个人作品集 · 2026—27 <span className="eyebrow-line"/></div><h1>让市场洞察<br/><em>转化为增长。</em></h1><p className="hero-sub">市场运营 · 内容营销 · 海外业务</p><a className="hero-scroll" href="#work"><span>查看项目</span><ArrowDownRight size={17}/></a></div><div className="hero-index"><span>01 / {totalProjects}</span><span>MARKETING & OPERATIONS</span></div></section>
}

function About() {
  return <section className="about section-wrap" id="about"><div className="section-top"><span className="section-index">01 — ABOUT</span><span className="section-rule"/><span className="section-meta">个人简介</span></div><div className="about-grid"><div className="portrait-wrap"><img src={asset('profile.jpeg')} alt="袁雅情个人照片"/><div className="portrait-caption"><span>YAQING YUAN</span><span>MARKETING / GLOBAL / OPERATIONS</span></div></div><div className="about-copy"><p className="overline">HELLO, I'M YAQING YUAN.</p><h2>连接市场与业务，<br/><span>推动想法落地。</span></h2><p className="about-description">我是一名关注市场增长与商业落地的复合型运营人才，拥有国内外新媒体运营、海外客户开发、市场推广及商务项目协调经验。熟悉从内容策划、渠道维护到客户沟通与项目推进的工作流程。</p><p className="about-description muted">曾负责国内外社交媒体平台运营，通过内容策划、产品推广及线上渠道开发海外客户；参与企业官网、公众号和 CES 2027 国际消费电子展参展筹备。我希望将市场分析、内容营销、商务沟通与数据能力结合起来，逐步独立负责市场项目与业务增长。</p><div className="contact-inline"><a href="mailto:15938615608@163.com"><Mail size={15}/> 15938615608@163.com <ArrowUpRight size={14}/></a><a href="tel:13838616484">+86 138 3861 6484 <ArrowUpRight size={14}/></a></div></div></div><div className="metrics"><div><strong>300<span>万+</span></strong><small>RMB ORDER VALUE</small><p>累计新开发客户开单金额</p></div><div><strong>35<span>+</span></strong><small>MONTHLY NEW LEADS</small><p>月均新增客户</p></div><div><strong>6</strong><small>CONTENT PLATFORMS</small><p>国内外内容渠道运营</p></div><div><strong>56</strong><small>WECHAT USERS</small><p>公众号总用户数</p></div></div></section>
}

function Work() {
  const [selected, setSelected] = useState<Project | null>(null)
  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selected])

  return <>
    <section className="work section-wrap" id="work">
      <div className="section-top"><span className="section-index">02 — SELECTED WORK</span><span className="section-rule"/><span className="section-meta">代表项目</span></div>
      <div className="work-heading"><h2>Selected<br/><em>projects.</em></h2><p>从市场推广到项目协同，<br/>让每一次执行都服务于业务目标。</p></div>
      <div className="project-grid">{projects.map((p) => <article className={`project-card ${p.className ?? ''}`} key={p.no}>
        <button type="button" onClick={() => setSelected(p)} className={`project-image ${p.poster ? 'has-poster' : ''}`} aria-label={`查看项目：${p.title}`}>{p.image ? <img src={p.image} alt={p.title} loading="lazy"/> : <div className="project-poster"><span>{p.type}</span><strong>{p.title}</strong><small>{p.poster}</small></div>}<span className="project-open"><ArrowUpRight size={22}/></span><span className="project-no">{p.no} / {totalProjects}</span><span className="project-view">VIEW CASE</span></button>
        <div className="project-info"><div><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.detail}</p></div><span className="project-year">{p.year}</span></div>
      </article>)}</div>
      <div className="work-foot"><span>市场运营 · 内容营销 · 商务项目</span><a href="mailto:15938615608@163.com">联系我 <ArrowUpRight size={14}/></a></div>
    </section>
    {selected && <div className="case-overlay" role="dialog" aria-modal="true" aria-label={selected.title} onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null) }}>
      <div className="case-panel">
        <div className="case-topline"><span>PROJECT {selected.no} / CASE STUDY</span><button type="button" onClick={() => setSelected(null)} aria-label="关闭项目详情"><X size={22}/><span>CLOSE</span></button></div>
        <div className="case-heading"><div><span className="project-type">{selected.type}</span><h2>{selected.title}</h2><p>{selected.detail}</p></div><span className="project-year">{selected.year}</span></div>
        {(selected.gallery || selected.responsibilities || selected.outcome) && <>
          <div className="case-meta-grid"><div><span>PROJECT ROLE</span><strong>{selected.role ?? '项目执行与内容运营'}</strong></div><div><span>{selected.url ? 'WEBSITE' : 'PROJECT FOCUS'}</span>{selected.url ? <a href={selected.url} target="_blank" rel="noreferrer">foshanqiwei.com <ArrowUpRight size={14}/></a> : <strong>{selected.focus ?? '产品视觉与营销内容'}</strong>}</div><div><span>SCOPE</span><strong>{selected.scope ?? '市场推广 · 内容策划 · 项目执行'}</strong></div></div>
          <div className="case-copy-grid"><section><span className="case-kicker">MY CONTRIBUTION / 个人工作</span><ul>{selected.responsibilities?.map((item) => <li key={item}>{item}</li>)}</ul></section><section><span className="case-kicker">PROJECT OUTCOME / 项目成果</span><ul>{selected.outcome?.map((item) => <li key={item}>{item}</li>)}</ul></section></div>
          {selected.files && <section className="case-files"><div className="case-files-heading"><span className="case-kicker">ORIGINAL WORK FILES / 原始资料</span><p>可直接打开或下载原始文件，查看完整页面与型号信息。</p></div><div className="case-file-grid">{selected.files.map((file) => <a className="case-file" href={file.href} key={file.href} target="_blank" rel="noreferrer"><span className="case-file-type">{file.href.endsWith('.pptx') ? 'PPTX' : 'XLSX'}</span><strong>{file.label}</strong><small>{file.detail}</small><span className="case-file-link">OPEN FILE <ArrowUpRight size={14}/></span></a>)}</div></section>}
          {selected.no === '03' ? <div className="ces-evidence">
            <section className="ces-invitation-block">
              <div className="ces-section-heading"><span className="case-kicker">01 / EXHIBITION BACKGROUND</span><h3>CES 2027 Company Registration Letter</h3><p>公司参展背景材料。登记人为公司负责人，页面仅用于说明公司参展筹备背景。</p></div>
              <a className="ces-invitation-image" href={asset('ces-invitation-redacted.jpg')} target="_blank" rel="noreferrer"><img src={asset('ces-invitation-redacted.jpg')} alt="CES 2027 company registration letter with personal details redacted" loading="lazy"/></a>
            </section>
            <section className="ces-ppt-block">
              <div className="ces-section-heading"><span className="case-kicker">02 / ENGLISH PRODUCT PRESENTATION</span><h3>Crystal Color Clear Magnetic · Product Quotation</h3><p>5 页统一采用完整页面展示，保留产品图片、英文规格与报价信息。</p></div>
              <div className="ces-ppt-grid">{cesGallery.slice(1).map((item) => <figure className="ces-ppt-page" key={item.src}><a href={item.src} target="_blank" rel="noreferrer"><img src={item.src} alt={item.label} loading="lazy"/></a><figcaption><span>{item.label}</span><p>{item.note}</p></figcaption></figure>)}</div>
            </section>
            <section className="ces-model-block">
              <div className="ces-section-heading"><span className="case-kicker">03 / TABLET CASE MODEL LIST</span><h3>English Model & Compatibility Sheet</h3><p>型号表来自原始 Excel，包含 22 条型号记录。以下展示整张型号表预览。</p></div>
              <a className="ces-model-image" href={asset('ces-model-list-preview.png')} target="_blank" rel="noreferrer"><img src={asset('ces-model-list-preview.png')} alt="Full preview of the English tablet case model and compatibility list" loading="lazy"/></a>
              <div className="ces-model-meta"><span>22 MODEL RECORDS</span><span>4 BRANDS</span><span>11 SOURCE COLUMNS</span><span>UPDATED 2026.04.25</span></div>
            </section>
          </div> : selected.no === '04' ? <div className="social-evidence">
            <section className="social-showcase-section">
              <div className="evidence-heading"><span className="case-kicker">01 / CONTENT SHOWCASE</span><h3>六个平台内容展示</h3><p>展示不同平台的内容形态与运营方向。</p></div>
              <div className="social-showcase-grid">{socialShowcase.map((item, index) => <article className="social-showcase-card" style={{ ['--delay' as any]: `${index * 0.8}s` }} key={item.title}><div className="social-showcase-image"><img src={item.src} alt={`${item.title} 内容截图`} loading="lazy"/></div><div className="social-showcase-copy"><span>{item.platform}</span><strong>{item.title}</strong><small>{item.views}</small></div></article>)}</div>
            </section>

            <section className="social-account-section">
              <div className="evidence-heading"><span className="case-kicker">02 / ACCOUNT MATRIX</span><h3>平台账号矩阵</h3><p>国内外平台统一呈现，快速查看主页定位与阶段性数据。</p></div>
              <div className="social-account-grid">{socialAccounts.map((account) => <article className="social-account-card" key={account.en}><div className="social-account-image"><img src={account.src} alt={`${account.name}账号主页截图`} loading="lazy"/></div><div className="social-account-info"><span>{account.en}</span><strong>{account.name}</strong><small>{account.handle}</small><p>{account.metric}</p></div></article>)}</div>
            </section>
            <section className="social-feature-section">
              <div className="evidence-heading"><span className="case-kicker">03 / FEATURED CONTENT</span><h3>表现较好的内容样例</h3><p>内容围绕产品展示、工厂生产与商务场景展开。</p></div>
              <div className="social-feature-grid"><figure><img src={asset('social-douyin-posts.webp')} alt="抖音产品与工厂内容" loading="lazy"/><figcaption><span>DOUYIN / PRODUCT & FACTORY</span><strong>产品展示</strong><p>通过实拍短视频呈现产品外观、配色与使用细节。</p></figcaption></figure><figure><img src={asset('social-facebook-content.webp')} alt="Facebook海外社媒内容" loading="lazy"/><figcaption><span>FACEBOOK / BRAND CONTENT</span><strong>品牌传播</strong><p>围绕企业形象、产品信息与海外客户需求组织内容。</p></figcaption></figure><figure><img src={asset('social-channels-posts.webp')} alt="微信视频号工厂与商务内容" loading="lazy"/><figcaption><span>WECHAT CHANNELS / BUSINESS</span><strong>工厂与商务场景</strong><p>覆盖供应商主题、客户来访、外贸出货与合作内容。</p></figcaption></figure></div>
            </section>
          </div> : selected.no === '05' ? <div className="wechat-evidence">
            <section className="wechat-overview">
              <div className="wechat-profile-copy"><span className="case-kicker">01 / OFFICIAL ACCOUNT PROFILE</span><h3>祺伟科技手机壳｜广东佛山</h3><p>围绕手机壳生产、批发与定制，持续更新新品、适配机型、产品实拍、工厂生产和发货信息。</p><div className="wechat-kpis"><div><strong>56</strong><span>总用户数</span></div><div><strong>12</strong><span>原创内容</span></div><div><strong>256</strong><span>最高单篇浏览</span></div></div><div className="wechat-link-group"><a className="wechat-article-link" href="https://mp.weixin.qq.com/s/oBxcxEPEVAEmVSOseZjmgA" target="_blank" rel="noreferrer">打开代表文章 <ArrowUpRight size={15}/></a><small>代表文章：走进祺伟科技｜专注手机壳生产、批发与定制</small></div></div>
              <div className="wechat-dashboard-image"><img src={asset('wechat-dashboard.webp')} alt="微信公众号后台数据截图" loading="lazy"/></div>
            </section>
            <section className="wechat-performance">
              <div className="evidence-heading"><span className="case-kicker">02 / ARTICLE PERFORMANCE</span><h3>文章内容表现</h3><p>按发布列表中可辨识的 14 条记录统计，突出代表文章与后台数据。</p></div>
              <div className="wechat-stat-grid"><div><strong>1,122</strong><span>14 条记录总浏览量</span></div><div><strong>80.1</strong><span>单篇平均浏览量</span></div><div><strong>60.5</strong><span>单篇浏览量中位数</span></div><div><strong>256</strong><span>最高单篇浏览量</span></div></div>
              <div className="wechat-content-grid"><div className="wechat-article-list"><h4>代表文章浏览量</h4>{wechatArticles.map((item) => <div className="wechat-article-row" key={item.date}><span>{item.date}</span><strong>{item.title}</strong><b>{item.views}</b></div>)}<a className="wechat-inline-link" href="https://mp.weixin.qq.com/s/oBxcxEPEVAEmVSOseZjmgA" target="_blank" rel="noreferrer">查看原文 <ArrowUpRight size={14}/></a></div><div className="wechat-article-images"><figure><img src={asset('wechat-article-list-01.webp')} alt="公众号文章数据列表截图" loading="lazy"/><figcaption>文章列表与后台数据</figcaption></figure><figure><img src={asset('wechat-article-detail.webp')} alt="公众号代表文章内容截图" loading="lazy"/><figcaption>代表文章详情页</figcaption></figure></div></div>
            </section>
          </div> : selected.gallery && <div className="case-gallery">{selected.gallery.map((item, i) => <figure className={`case-shot case-shot-${i + 1}`} key={item.src}><img src={item.src} alt={item.label} loading="lazy"/><figcaption><span>{item.label}</span><p>{item.note}</p></figcaption></figure>)}</div>}
          {selected.url && <a className="case-visit" href={selected.url} target="_blank" rel="noreferrer">VISIT LIVE WEBSITE <ArrowUpRight size={16}/></a>}
        </>}
        {!selected.gallery && !selected.responsibilities && !selected.outcome && <div className="case-placeholder"><p>该项目的详细案例正在整理中。</p><span>后续将补充真实项目截图与成果材料。</span></div>}
      </div>
    </div>}
  </>
}

function Capabilities() {
  const items = [
    ['01', '市场运营', 'MARKETING OPERATIONS', '市场推广 / 渠道维护 / 营销执行 / 效果跟踪'],
    ['02', '海外市场拓展', 'OVERSEAS MARKETING', '海外客户开发 / 市场调研 / 国际展会 / 商务沟通'],
    ['03', '内容营销', 'CONTENT MARKETING', '国内外社媒运营 / 内容策划 / 产品推广 / 品牌传播'],
    ['04', '项目与商务协同', 'PROJECT & BUSINESS OPERATIONS', '跨部门协调 / 商务合作 / 项目推进 / 资源整合'],
  ]
  return <section className="capabilities section-wrap" id="capabilities"><div className="section-top"><span className="section-index">03 — CAPABILITIES</span><span className="section-rule"/><span className="section-meta">WHAT I BRING TO THE TABLE</span></div><div className="cap-heading"><h2>Beyond<br/><em>execution.</em></h2><p>市场运营不止于内容发布。<br/>我关注渠道、客户、项目与业务结果之间的连接。</p></div><div className="cap-list">{items.map(([no, title, en, desc]) => <div className="cap-row" key={no}><span className="cap-no">{no}</span><div className="cap-title"><h3>{title}</h3><span>{en}</span></div><p>{desc}</p><Plus size={18} className="cap-plus"/></div>)}</div><div className="tool-strip"><span>TOOLS & BUSINESS SKILLS</span><div>MARKET RESEARCH <i/> CONTENT PLANNING <i/> EXCEL <i/> POWERPOINT <i/> PYTHON <i/> STATA <i/> SQL</div></div></section>
}

function Contact() {
  return <footer className="contact-section" id="contact"><div className="contact-inner"><div className="section-top"><span className="section-index">04 — CONTACT</span><span className="section-rule"/><span className="section-meta">HAVE AN IDEA? LET'S TALK.</span></div><p className="contact-overline">OPEN TO MARKETING OPPORTUNITIES</p><h2>Let's turn<br/><em>ideas into growth.</em></h2><a className="contact-email" href="mailto:15938615608@163.com">15938615608@163.com <ArrowUpRight size={23}/></a><div className="contact-bottom"><div><Mark/><span>MARKETING OPERATIONS / OVERSEAS MARKETING / PROJECT COORDINATION</span></div><div className="contact-details"><a href="tel:13838616484">+86 138 3861 6484</a><span>HANGZHOU, CHINA · 2026—27</span></div><a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={14}/></a></div></div></footer>
}

export default function App() {
  return <div className="site-shell"><Navbar/><main><Hero/><Marquee/><About/><Work/><Capabilities/><Contact/></main></div>
}
