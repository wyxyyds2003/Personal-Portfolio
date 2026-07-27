import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Gauge,
  Mail,
  Menu,
  PanelsTopLeft,
  Phone,
  Server,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react'
import BorderGlow from './components/BorderGlow.jsx'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ limitCallbacks: true, ignoreMobileResize: true })

const Grainient = lazy(() => import('./components/Grainient.jsx'))

const navigation = [
  ['关于', '#about'],
  ['项目', '#projects'],
  ['能力', '#strengths'],
  ['联系', '#contact'],
]

const projects = [
  {
    number: '01',
    title: '微商城',
    subtitle: 'FRONTEND & E-COMMERCE',
    period: '2024.06 - 2024.07',
    alt: '微商城前端概念界面',
    description:
      '基于 Vue 完成前后端分离商城的核心体验，覆盖商品展示、详情、购物车、结算与用户中心，并通过请求封装和组件复用提升开发效率。',
    tags: ['Vue 2/3', 'Axios', 'JavaScript', 'SpringBoot API'],
    facts: ['通用弹窗与分页组件', '移动端布局适配', '加载、校验与重复请求优化'],
  },
  {
    number: '02',
    title: '养老系统',
    subtitle: 'AI EXPERIENCE & MANAGEMENT',
    period: '2026.02 - 2026.03',
    alt: '养老系统管理端概念界面',
    description:
      '独立开发养老业务管理端，完成档案录入、列表分页筛选、OSS 文件上传预览与 AI 智能问答，让复杂业务拥有清晰一致的操作路径。',
    tags: ['Vue', 'Aliyun OSS', 'ChatGLM-6B', 'Nginx', 'Redis'],
    facts: ['档案与数据管理', '上传组件统一封装', '502、超时与缓存异常排查'],
  },
]

const strengths = [
  {
    icon: PanelsTopLeft,
    index: '01',
    title: 'Vue 页面工程',
    description: '掌握 Vue2/3、HTML5、CSS3 与 JavaScript，可独立完成业务页面和通用组件。',
  },
  {
    icon: Workflow,
    index: '02',
    title: '接口与状态流',
    description: '使用 Axios、Ajax 对接 SpringBoot 接口，处理数据请求、表单校验和异常反馈。',
  },
  {
    icon: Gauge,
    index: '03',
    title: '体验与性能',
    description: '关注响应式布局、加载状态和渲染逻辑，减少卡顿、重复请求与操作阻力。',
  },
  {
    icon: BrainCircuit,
    index: '04',
    title: 'AI 能力接入',
    description: '具备 ChatGLM-6B 接口对接经验，可实现智能客服与 AI 问答前端交互。',
  },
  {
    icon: Server,
    index: '05',
    title: '部署与存储',
    description: '了解 Nginx 站点部署、阿里云 OSS 文件管理、MySQL 与 Redis 基础应用。',
  },
  {
    icon: ShieldCheck,
    index: '06',
    title: '线上问题定位',
    description: '能协同排查跨域、页面渲染、502、接口超时和缓存异常等线上问题。',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [backgroundReady, setBackgroundReady] = useState(false)
  const appRef = useRef(null)

  useLayoutEffect(() => {
    const root = appRef.current
    if (!root) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      gsap.set(root.querySelector('.opening-screen'), { display: 'none' })
      return undefined
    }

    const mobile = window.innerWidth <= 760
    document.body.classList.add('is-opening')

    const context = gsap.context(() => {
      const clearMotionProps = (targets) => {
        gsap.set(targets, { clearProps: 'transform,clipPath,opacity,visibility' })
      }

      const finishOpening = () => {
        document.body.classList.remove('is-opening')
        gsap.set('.opening-screen', { display: 'none' })
        clearMotionProps('.site-header, .hero-title-meta span, .hero-title, .hero-brief, .hero-count, .hero-manifesto, .hero-footer-row > *')
        setBackgroundReady(true)
        ScrollTrigger.refresh()
      }

      const opening = gsap.timeline({
        defaults: { ease: 'power4.out' },
        onComplete: finishOpening,
      }).timeScale(1.85)

      opening
        .set('.opening-screen', { display: 'grid', clipPath: 'inset(0 0 0% 0)' })
        .fromTo('.opening-top span',
          { y: 22, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.08 })
        .fromTo('.opening-kicker',
          { y: 36, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8 }, '-=0.3')
        .fromTo('.opening-progress i',
          { scaleX: 0 },
          { scaleX: 1, duration: 1.05, ease: 'power3.inOut' }, '-=0.45')
        .fromTo('.opening-index',
          { x: -28, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 0.65 }, '-=0.65')
        .to('.opening-screen', {
          clipPath: 'inset(0 0 100% 0)',
          duration: 1.15,
          ease: 'power4.inOut',
        }, '+=0.12')
        .fromTo('.site-header',
          { y: -90, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1.05 }, '-=0.72')
        .fromTo('.hero-title-meta span',
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1 }, '-=0.62')
        .fromTo('.hero-title',
          { yPercent: 105, scaleX: 0.68, scaleY: 1.18, autoAlpha: 0, clipPath: 'inset(0 0 100% 0)' },
          { yPercent: 0, scaleX: 1, scaleY: 1, autoAlpha: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.45, ease: 'expo.out' }, '-=0.72')
        .fromTo('.hero-brief',
          { y: 34, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.85 }, '-=0.8')
        .fromTo(['.hero-count', '.hero-manifesto'],
          { y: mobile ? 48 : 86, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1.05, stagger: 0.14 }, '-=0.55')
        .fromTo('.hero-footer-row > *',
          { y: 44, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.12 }, '-=0.65')

      gsap.utils.toArray('.section-heading').forEach((heading) => {
        const title = heading.querySelector('h2')
        const label = heading.querySelector('.section-label')
        const copy = heading.querySelector(':scope > p')
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: heading,
            start: 'top 82%',
            once: true,
          },
        }).timeScale(1.5)

        timeline
          .fromTo(label,
            { x: mobile ? -55 : -150, scaleX: 0.78, transformOrigin: 'left center', autoAlpha: 0 },
            { x: 0, scaleX: 1, autoAlpha: 1, duration: 1.15, ease: 'power4.out' })
          .fromTo(title,
            { yPercent: 115, scaleX: 0.82, autoAlpha: 0, clipPath: 'inset(100% 0 0 0)', transformOrigin: 'left bottom' },
            { yPercent: 0, scaleX: 1, autoAlpha: 1, clipPath: 'inset(0% 0 0 0)', duration: 1.35, ease: 'expo.out' }, '-=0.72')
          .fromTo(copy,
            { y: 46, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out' }, '-=0.62')

        timeline.eventCallback('onComplete', () => clearMotionProps([label, title, copy]))
      })

      const aboutTimeline = gsap.timeline({
        scrollTrigger: { trigger: '.about-grid', start: 'top 80%', once: true },
      }).timeScale(1.5)
      aboutTimeline
        .fromTo('.about > .shell > .section-label',
          { x: mobile ? -50 : -130, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 1.05, ease: 'power4.out' })
        .fromTo('.about-copy .eyebrow',
          { x: mobile ? -36 : -90, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 0.8, ease: 'power4.out' }, '-=0.62')
        .fromTo('.about-copy h2',
          { yPercent: 105, scaleX: 0.82, autoAlpha: 0, clipPath: 'inset(100% 0 0 0)', transformOrigin: 'left bottom' },
          { yPercent: 0, scaleX: 1, autoAlpha: 1, clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'expo.out' }, '-=0.5')
        .fromTo('.profile-console',
          { x: mobile ? -45 : -120, scale: 0.95, autoAlpha: 0, clipPath: 'inset(0 100% 0 0)' },
          { x: 0, scale: 1, autoAlpha: 1, clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'expo.out' }, '-=0.75')
        .fromTo('.about-copy .intro, .about-copy .body-copy, .about-copy .quick-links',
          { y: 64, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.95, stagger: 0.1, ease: 'power4.out' }, '-=0.8')
      aboutTimeline.eventCallback('onComplete', () => clearMotionProps(
        '.about > .shell > .section-label, .about-copy .eyebrow, .about-copy h2, .profile-console, .about-copy .intro, .about-copy .body-copy, .about-copy .quick-links',
      ))

      gsap.fromTo('.stats > div',
        { y: 70, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.78,
          stagger: 0.09,
          ease: 'power4.out',
          onComplete: () => clearMotionProps('.stats > div'),
          scrollTrigger: { trigger: '.stats', start: 'top 86%', once: true },
        })

      gsap.utils.toArray('.project-card').forEach((card) => {
        const index = card.querySelector('.project-card-index')
        const info = card.querySelectorAll('.project-info > *')
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: card, start: 'top 84%', once: true },
        }).timeScale(1.7)

        timeline
          .fromTo(card,
            { y: mobile ? 70 : 140, scale: 0.965, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 1.2, ease: 'power4.out' })
          .fromTo(index,
            { x: mobile ? -36 : -80, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 0.8, ease: 'power4.out' }, '-=0.72')
          .fromTo(info,
            { y: 42, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.1, ease: 'power3.out' }, '-=0.52')

        timeline.eventCallback('onComplete', () => clearMotionProps([card, index, ...info]))
      })

      const strengthCards = gsap.utils.toArray('.strength-card')
      gsap.fromTo(strengthCards,
        { y: mobile ? 58 : 110, scale: 0.94, autoAlpha: 0, clipPath: 'inset(18% 0 0 0)' },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          clipPath: 'inset(0% 0 0 0)',
          duration: 0.85,
          stagger: mobile ? 0.06 : 0.09,
          ease: 'power4.out',
          onComplete: () => clearMotionProps(strengthCards),
          scrollTrigger: { trigger: '.strength-grid', start: 'top 84%', once: true },
        })

      const contactTimeline = gsap.timeline({
        scrollTrigger: { trigger: '.contact-main', start: 'top 82%', once: true },
      }).timeScale(1.5)
      contactTimeline
        .fromTo('.contact .section-label',
          { x: mobile ? -45 : -130, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 1.05, ease: 'power4.out' })
        .fromTo('.contact-main > p',
          { y: 40, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.85 }, '-=0.5')
        .fromTo('.contact-main h2',
          { yPercent: 90, scaleX: 0.76, autoAlpha: 0, clipPath: 'inset(100% 0 0 0)', transformOrigin: 'left bottom' },
          { yPercent: 0, scaleX: 1, autoAlpha: 1, clipPath: 'inset(0% 0 0 0)', duration: 1.45, ease: 'expo.out' }, '-=0.55')
        .fromTo('.contact-actions > *',
          { y: 58, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.95, stagger: 0.14, ease: 'power4.out' }, '-=0.6')
        .fromTo('.contact footer > *',
          { y: 26, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.08 }, '-=0.35')
      contactTimeline.eventCallback('onComplete', () => clearMotionProps(
        '.contact .section-label, .contact-main > p, .contact-main h2, .contact-actions > *, .contact footer > *',
      ))
    }, root)

    return () => {
      document.body.classList.remove('is-opening')
      context.revert()
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main ref={appRef}>
      <div className="site-grainient-static" aria-hidden="true" />
      {backgroundReady && (
        <Suspense fallback={null}>
          <Grainient
            className="site-grainient"
            color1="#ff3b30"
            color2="#0f0505"
            color3="#4a0b09"
            timeSpeed={0.18}
            colorBalance={-0.08}
            warpStrength={1.2}
            warpFrequency={4.2}
            warpSpeed={1.35}
            warpAmplitude={46}
            blendAngle={-12}
            blendSoftness={0.08}
            rotationAmount={420}
            noiseScale={1.8}
            grainAmount={0.12}
            grainScale={2.2}
            grainAnimated={false}
            contrast={1.4}
            gamma={1.05}
            saturation={1.1}
            centerX={0.04}
            centerY={-0.03}
            zoom={0.84}
          />
        </Suspense>
      )}
      <div className="site-background-shade" aria-hidden="true" />

      <div className="opening-screen" aria-hidden="true">
        <div className="opening-top">
          <span>WY.X / PORTFOLIO</span>
          <span>SHENZHEN / 2026</span>
        </div>
        <div className="opening-center">
          <span className="opening-index">00 — 01</span>
          <p className="opening-kicker">FRONTEND / CREATIVE DEVELOPMENT</p>
          <div className="opening-progress"><i /></div>
        </div>
      </div>

      <section className="hero" id="top">
        <div className="hero-shade" />

        <header className="site-header shell is-floating">
          <a className="brand" href="#top" aria-label="返回首页">
            WY<span>.</span>X
          </a>
          <nav className={menuOpen ? 'nav is-open' : 'nav'} aria-label="主导航">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </nav>
          <a className="header-contact" href="mailto:2985613474@qq.com">
            <span>联系我</span>
            <ArrowUpRight size={18} strokeWidth={1.8} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? '关闭导航' : '打开导航'}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </header>

        <div className="hero-content shell">
          <div className="hero-title-meta" aria-hidden="true">
            <span>[PORTFOLIO]</span>
            <span>FRONTEND ENGINEER</span>
            <span>[2026]</span>
          </div>
          <h1 className="hero-title" aria-label="吴远翔 WUYUANXIANG">WUYUANXIANG</h1>
          <p className="hero-brief">
            <strong>吴远翔</strong> / 从交互到上线，用完整交付解决真实问题
          </p>

          <div className="hero-showcase">
            <div className="hero-count">
              <span className="slash-mark">///</span>
              <strong>02+</strong>
              <p>SELECTED PROJECTS<br />BUILT END TO END</p>
            </div>
            <div className="hero-manifesto">
              <p><em>体验</em>不止是界面<br />也是可靠交付</p>
            </div>
          </div>

          <div className="hero-footer-row">
            <a className="hero-project-link" href="#projects">
              <span>查看精选项目</span>
              <ArrowUpRight size={20} />
            </a>
            <div className="hero-meta">
              <p>前端开发工程师 / AI 应用与部署</p>
              <p>Vue · JavaScript · Axios · Nginx · AI</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="shell">
          <div className="section-label" data-reveal>
            <span>01</span>
            PROFILE
          </div>

          <div className="about-grid">
            <div className="profile-console" data-reveal>
              <div className="console-head">
                <span>PROFILE / 01</span>
                <span>SHENZHEN / CN</span>
              </div>
              <div className="console-mark" aria-label="吴远翔英文名缩写 WYX">
                <span>WU</span>
                <strong>YX</strong>
              </div>
              <div className="console-rail" aria-hidden="true">
                <span>DESIGN</span>
                <Code2 size={20} />
                <span>BUILD</span>
                <ArrowUpRight size={18} />
                <span>DEPLOY</span>
              </div>
              <div className="console-foot">
                <div><span>ROLE</span><strong>FRONTEND DEV</strong></div>
                <div><span>FOCUS</span><strong>PRODUCT / AI</strong></div>
              </div>
            </div>

            <div className="about-copy" data-reveal>
              <p className="eyebrow">ABOUT / 吴远翔</p>
              <h2>从清晰的界面，<br />到可靠的交付。</h2>
              <p className="intro">
                软件技术专业背景，深耕 Vue 前端技术栈，具备完整的前后端分离项目经验，能够独立完成页面搭建、组件封装、交互开发与接口联调。
              </p>
              <p className="body-copy">
                同时具备基础部署与线上排障能力，了解 Nginx、MySQL、Redis、阿里云 OSS，并有 AI 问答前端和大模型接口接入经验。相比只完成页面，我更关注体验、性能与上线后的稳定运行。
              </p>
              <div className="quick-links">
                <a href="tel:13247208242">
                  <Phone size={17} />132 4720 8242
                </a>
                <a href="mailto:2985613474@qq.com">
                  <Mail size={17} />2985613474@qq.com
                </a>
              </div>
            </div>
          </div>

          <div className="stats" data-reveal>
            <div><strong>02</strong><span>项目案例</span></div>
            <div><strong>06</strong><span>工程能力域</span></div>
            <div><strong>2025</strong><span>软件技术 · 毕业</span></div>
          </div>
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <div className="section-label"><span>02</span>SELECTED WORK</div>
            <h2>精选项目</h2>
            <p>以前端体验为核心，并把接口、AI 能力与部署问题纳入完整交付。</p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.title} data-reveal>
                <div className="project-card-index">
                  <strong>{project.number}</strong>
                  <span>SELECTED CASE / {project.period}</span>
                </div>
                <div className="project-info">
                  <div className="project-title-row">
                    <div>
                      <p>{project.subtitle}</p>
                      <h3>{project.title}</h3>
                    </div>
                    <span>{project.period}</span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-detail-row">
                    <ul>
                      {project.facts.map((fact) => <li key={fact}>{fact}</li>)}
                    </ul>
                    <div className="tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="strengths section" id="strengths">
        <div className="shell">
          <div className="section-heading strengths-heading" data-reveal>
            <div className="section-label"><span>03</span>CAPABILITIES</div>
            <h2>从部署，到稳定。</h2>
            <p>围绕 AI 服务生命周期，建立持续可扩展的运维能力。</p>
          </div>
          <div className="strength-grid">
            {strengths.map(({ icon: Icon, index, title, description }) => (
              <BorderGlow
                className="strength-card"
                key={title}
                edgeSensitivity={32}
                glowColor="4 100 59"
                backgroundColor="rgba(9, 10, 10, .78)"
                borderRadius={6}
                glowRadius={30}
                glowIntensity={0.92}
              >
                <article className="strength-card-content" data-reveal>
                  <div className="strength-top">
                    <Icon size={27} strokeWidth={1.45} />
                    <span>{index}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-grid" aria-hidden="true" />
        <div className="shell contact-inner" data-reveal>
          <div className="section-label light"><span>04</span>GET IN TOUCH</div>
          <div className="contact-main">
            <p>正在寻找前端开发 / AI 应用开发机会 · 深圳</p>
            <h2>一起把想法，<br /><em>部署上线。</em></h2>
          </div>
          <div className="contact-actions">
            <a className="primary-contact" href="mailto:2985613474@qq.com">
              <Mail size={22} />
              <span>发送邮件</span>
              <ArrowUpRight size={22} />
            </a>
            <a className="text-contact" href="tel:13247208242">
              <span>132 4720 8242</span>
              <ArrowUpRight size={18} />
            </a>
          </div>
          <footer>
            <span>© 2026 WU YUANXIANG</span>
            <span>FRONTEND / AI / DEVOPS</span>
            <a href="#top">BACK TO TOP ↑</a>
          </footer>
        </div>
      </section>
    </main>
  )
}

export default App
