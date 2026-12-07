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
