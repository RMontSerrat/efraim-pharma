import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  Truck, Shield, Thermometer, FileCheck, Globe, Phone, Mail, MapPin,
  ChevronRight, Menu, X, CheckCircle, Award, Users, Package
} from 'lucide-react'

// ─── Logo ──────────────────────────────────────────────────────────────────────
function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="logomark-title"
    >
      <title id="logomark-title">Ícone Efraim Pharma — coração com curativo</title>
      <defs>
        <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1B3A6B" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>
        <clipPath id="heartClip">
          <path d="M50 85 C50 85 10 58 10 32 C10 18 20 10 32 10 C40 10 47 14 50 20 C53 14 60 10 68 10 C80 10 90 18 90 32 C90 58 50 85 50 85Z" />
        </clipPath>
      </defs>
      <path
        d="M50 85 C50 85 10 58 10 32 C10 18 20 10 32 10 C40 10 47 14 50 20 C53 14 60 10 68 10 C80 10 90 18 90 32 C90 58 50 85 50 85Z"
        fill="url(#heartGrad)"
      />
      <g clipPath="url(#heartClip)" aria-hidden="true">
        <rect x="18" y="40" width="64" height="20" rx="4" fill="rgba(255,255,255,0.30)" transform="rotate(-30 50 50)" />
        <rect x="18" y="40" width="64" height="20" rx="4" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" transform="rotate(-30 50 50)" />
        <rect x="36" y="36" width="28" height="28" rx="3" fill="rgba(255,255,255,0.22)" transform="rotate(-30 50 50)" />
        <circle cx="24" cy="26" r="2.5" fill="rgba(255,255,255,0.5)" />
        <circle cx="31" cy="22" r="2.5" fill="rgba(255,255,255,0.5)" />
        <circle cx="24" cy="33" r="2.5" fill="rgba(255,255,255,0.5)" />
        <circle cx="31" cy="29" r="2.5" fill="rgba(255,255,255,0.5)" />
      </g>
    </svg>
  )
}

export function LogoFull({ dark = false, showTagline = false }: { dark?: boolean; showTagline?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <LogoMark size={38} />
      <div>
        <div className="leading-none">
          <span className="font-black text-xl tracking-tight" style={{ color: dark ? '#1B3A6B' : 'white' }}>Efraim</span>
          <span className="font-black text-xl tracking-tight" style={{ color: '#16A34A' }}>Pharma</span>
        </div>
        {showTagline && (
          <div className="text-[9px] font-semibold tracking-widest uppercase mt-0.5" style={{ color: dark ? '#6b7280' : 'rgba(255,255,255,0.6)' }}>
            Distribuidora de Medicamentos
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Utility: scroll-reveal wrapper ───────────────────────────────────────────
function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ─── Nav ───────────────────────────────────────────────────────────────────────
export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Contato', href: '#contato' },
  ]

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-blue-100' : 'bg-transparent'
      }`}
      style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#" aria-label="Efraim Pharma — página inicial" className="group">
          <LogoFull dark={scrolled} />
        </a>

        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:text-green-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-500 rounded ${
                scrolled ? 'text-[#1B3A6B]' : 'text-white/90'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            className="text-sm font-semibold px-5 py-2 rounded-full text-white transition-all duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{ background: 'linear-gradient(135deg, #16A34A, #15803d)' }}
          >
            Fale Conosco
          </a>
        </nav>

        <button
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className={`md:hidden p-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 ${scrolled ? 'text-[#1B3A6B]' : 'text-white'}`}
          onClick={() => setMenuOpen(v => !v)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-blue-100 overflow-hidden"
          >
            <nav aria-label="Navegação mobile" className="px-6 py-4 flex flex-col gap-4">
              {links.map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-[#1B3A6B] font-medium text-base hover:text-green-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 rounded"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contato"
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold px-5 py-2.5 rounded-full text-white text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
                style={{ background: 'linear-gradient(135deg, #16A34A, #15803d)' }}
              >
                Fale Conosco
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

// ─── Hero ──────────────────────────────────────────────────────────────────────
function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 120])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])

  return (
    <section aria-labelledby="hero-heading" className="relative min-h-screen flex items-center overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y }} aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1800&q=80"
          alt=""
          className="w-full h-full object-cover object-center scale-110"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(15,36,71,0.88) 0%, rgba(27,58,107,0.78) 50%, rgba(21,128,61,0.6) 100%)' }}
        />
      </motion.div>

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-20"
        style={{ opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          aria-hidden="true"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8 border"
          style={{ background: 'rgba(22,163,74,0.15)', borderColor: 'rgba(22,163,74,0.4)', color: '#86efac' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
          Líder em distribuição farmacêutica no Brasil
        </motion.div>

        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-white text-5xl md:text-7xl font-black leading-none tracking-tight max-w-3xl mb-6"
        >
          Distribuição de medicamentos{' '}
          <span style={{ color: '#4ade80' }}>e materiais hospitalares.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-white/75 text-lg md:text-xl max-w-xl leading-relaxed mb-10"
        >
          Conectamos fabricantes e clientes com precisão, agilidade e total conformidade sanitária. O estoque certo, no lugar certo, na hora certa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#contato"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-base transition-all duration-200 hover:scale-105 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{ background: 'linear-gradient(135deg, #16A34A, #15803d)' }}
          >
            Seja um parceiro <ChevronRight size={18} aria-hidden="true" />
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-base border border-white/30 backdrop-blur-sm hover:bg-white/10 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Nossos serviços
          </a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg"
          aria-label="Números da Efraim Pharma"
        >
          {[
            { value: '8 anos', label: 'De atuação no mercado' },
            { value: '6 mil', label: 'Clientes satisfeitos' },
            { value: '50+', label: 'Colaboradores entre RJ, MG e ES' },
          ].map(s => (
            <div key={s.label}>
              <dt className="text-2xl md:text-3xl font-black text-white mb-1">{s.value}</dt>
              <dd className="text-xs text-white/55 font-medium leading-tight">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2" aria-hidden="true">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-px h-12 mx-auto" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)' }} />
        </motion.div>
      </div>
    </section>
  )
}

// ─── Sobre ─────────────────────────────────────────────────────────────────────
function Sobre() {
  const principles = [
    {
      icon: Award,
      title: 'Qualidade',
      desc: 'Prezamos pela qualidade em todos os processos, desde a aquisição até a entrega do produto.',
      color: '#1B3A6B',
    },
    {
      icon: Truck,
      title: 'Agilidade',
      desc: 'Nossa frota própria garante rapidez na entrega e no sucesso do recebimento do pedido.',
      color: '#16A34A',
    },
    {
      icon: Package,
      title: 'Especialidade',
      desc: 'Estoque com grande variedade de medicamentos e artigos hospitalares.',
      color: '#2563EB',
    },
  ]

  return (
    <section id="sobre" aria-labelledby="sobre-heading" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <Reveal>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16A34A' }}>Sobre a Efraim Pharma</span>
              <h2 id="sobre-heading" className="text-4xl md:text-5xl font-black mt-3 mb-6 leading-tight" style={{ color: '#1B3A6B' }}>
                Juntos pelo<br />
                <span style={{ color: '#16A34A' }}>sucesso</span> da saúde.
              </h2>

              <blockquote className="border-l-4 pl-5 mb-6" style={{ borderColor: '#16A34A' }}>
                <p className="text-gray-500 text-base italic leading-relaxed">
                  "Estar juntos é um começo, ficar juntos é um progresso e trabalhar juntos é sucesso."
                </p>
                <cite className="text-sm font-semibold mt-2 block not-italic" style={{ color: '#1B3A6B' }}>— Henry Ford</cite>
              </blockquote>

              <p className="text-gray-500 text-lg leading-relaxed">
                Ao longo de todos esses anos, a Efraim Pharma tem trabalhado com três princípios fundamentais:{' '}
                <strong style={{ color: '#1B3A6B' }}>Qualidade</strong>,{' '}
                <strong style={{ color: '#16A34A' }}>Agilidade</strong>{' '}
                e <strong style={{ color: '#2563EB' }}>Especialidade</strong>.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl opacity-10" style={{ background: 'linear-gradient(135deg, #1B3A6B, #16A34A)' }} aria-hidden="true" />
              <img
                src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=900&q=80"
                alt="Galpão de distribuição farmacêutica com prateleiras repletas de caixas de medicamentos"
                className="relative rounded-2xl w-full h-80 md:h-96 object-cover shadow-2xl"
              />
              <div
                className="absolute -bottom-4 -right-4 w-36 h-20 rounded-2xl px-5 flex flex-col items-center justify-center text-white shadow-xl"
                style={{ background: 'linear-gradient(135deg, #1B3A6B, #16A34A)' }}
                aria-hidden="true"
              >
                <span className="text-2xl font-black leading-none">8 anos</span>
                <span className="text-xs font-medium text-white/80 text-center mt-1">de atuação</span>
              </div>
            </div>
          </Reveal>
        </div>

        <ul className="grid md:grid-cols-3 gap-6 list-none" aria-label="Nossos princípios">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <li
                className="rounded-2xl p-7 border"
                style={{ borderColor: `${p.color}20`, background: `${p.color}06` }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${p.color}18` }}
                  aria-hidden="true"
                >
                  <p.icon size={20} style={{ color: p.color }} aria-hidden="true" />
                </div>
                <h3 className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: p.color }}>{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.2}>
          <dl
            className="mt-12 rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8"
            style={{ background: 'linear-gradient(135deg, #0f2447, #1B3A6B)' }}
            aria-label="Dados da empresa"
          >
            {[
              { value: '50+', label: 'Colaboradores entre RJ, MG e ES' },
              { value: '8', label: 'Anos de atuação' },
              { value: '6 mil', label: 'Clientes satisfeitos' },
              { value: '24h', label: 'Assistência a emergências' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <dt className="text-3xl md:text-4xl font-black text-white mb-1">{s.value}</dt>
                <dd className="text-xs text-white/70 leading-snug">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Serviços ──────────────────────────────────────────────────────────────────
function Servicos() {
  const highlights = [
    { icon: Package, label: 'Milhares de produtos em estoque' },
    { icon: Globe, label: 'Atuação em todo o mercado nacional' },
    { icon: Users, label: 'Atendimento personalizado' },
    { icon: Shield, label: 'Assistência 24h a emergências' },
  ]

  return (
    <section id="servicos" aria-labelledby="servicos-heading" className="py-24" style={{ background: '#F8FAFC' }}>
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16A34A' }}>Nossos Produtos</span>
          <h2 id="servicos-heading" className="text-4xl md:text-5xl font-black mt-3 leading-tight" style={{ color: '#1B3A6B' }}>
            Tudo o que sua farmácia<br />ou hospital precisa
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Reveal>
            <article className="bg-white rounded-2xl p-8 border border-blue-50 h-full" aria-labelledby="medicamentos-heading">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: '#1B3A6B15' }} aria-hidden="true">
                <FileCheck size={22} style={{ color: '#1B3A6B' }} aria-hidden="true" />
              </div>
              <h3 id="medicamentos-heading" className="font-bold text-xl mb-4" style={{ color: '#1B3A6B' }}>Medicamentos</h3>
              <ul className="space-y-2.5 mb-5">
                {['Tarjados', 'Psicotrópicos', 'MIP (isentos de prescrição)', 'Termolábeis', 'Soros'].map(item => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#1B3A6B' }} aria-hidden="true" />
                    <span className="text-sm text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              <p
                className="text-xs font-medium px-3 py-1.5 rounded-full inline-block"
                style={{ background: '#DBEAFE', color: '#1B3A6B' }}
              >
                Referência · Similar · Genérico
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <article className="bg-white rounded-2xl p-8 border border-blue-50 h-full" aria-labelledby="materiais-heading">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: '#16A34A15' }} aria-hidden="true">
                <Thermometer size={22} style={{ color: '#16A34A' }} aria-hidden="true" />
              </div>
              <h3 id="materiais-heading" className="font-bold text-xl mb-4" style={{ color: '#1B3A6B' }}>Materiais Diversos</h3>
              <ul className="space-y-2.5 mb-5">
                {['Correlatos', 'Saneantes', 'Antissépticos', 'Cosméticos'].map(item => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#16A34A' }} aria-hidden="true" />
                    <span className="text-sm text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              <p
                className="text-xs font-medium px-3 py-1.5 rounded-full inline-block"
                style={{ background: '#DCFCE7', color: '#15803d' }}
              >
                Artigos hospitalares e correlatos
              </p>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 list-none" aria-label="Diferenciais operacionais">
            {highlights.map((h, i) => (
              <li
                key={h.label}
                className="flex items-center gap-3 bg-white rounded-xl px-5 py-4 border border-blue-50"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: i % 2 === 0 ? '#1B3A6B15' : '#16A34A15' }}
                  aria-hidden="true"
                >
                  <h.icon size={18} style={{ color: i % 2 === 0 ? '#1B3A6B' : '#16A34A' }} aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold leading-snug" style={{ color: '#1B3A6B' }}>{h.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Diferenciais ──────────────────────────────────────────────────────────────
function Diferenciais() {
  return (
    <section id="diferenciais" aria-labelledby="diferenciais-heading" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden h-96">
              <img
                src="https://images.unsplash.com/photo-1585435557343-3b092031a831?w=900&q=80"
                alt="Profissionais de saúde em ambiente hospitalar"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,36,71,0.7) 0%, transparent 60%)' }} aria-hidden="true" />
              <dl className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-3" aria-label="Destaques">
                {[
                  { value: 'ANVISA', label: 'Autorização ativa' },
                  { value: '6 mil+', label: 'Clientes ativos' },
                ].map(s => (
                  <div
                    key={s.label}
                    className="rounded-xl p-4 backdrop-blur-sm"
                    style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)' }}
                  >
                    <dt className="text-2xl font-black text-white">{s.value}</dt>
                    <dd className="text-xs text-white/70 mt-0.5">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16A34A' }}>Por que a Efraim</span>
              <h2 id="diferenciais-heading" className="text-4xl md:text-5xl font-black mt-3 mb-6 leading-tight" style={{ color: '#1B3A6B' }}>
                Parceria que vai além da entrega
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Não somos apenas um fornecedor. Somos o parceiro que cuida para que cada cliente nunca fique sem o produto que o paciente precisa.
              </p>
            </Reveal>

            <ul className="space-y-5 list-none">
              {[
                {
                  title: 'Atendimento personalizado',
                  desc: 'Representante dedicado para cada cliente — farmácias, hospitais, clínicas e distribuidores — com suporte ativo e visitas periódicas.',
                },
                {
                  title: 'Flexibilidade de pedidos',
                  desc: 'Condições adaptadas a cada perfil de cliente, com pedidos mínimos acessíveis e parcelamento facilitado.',
                },
                {
                  title: 'Conformidade garantida',
                  desc: 'Produtos com nota fiscal, rastreabilidade e documentação em conformidade com a ANVISA.',
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={i * 0.1}>
                  <li className="flex gap-4">
                    <div className="w-1 rounded-full shrink-0" style={{ background: 'linear-gradient(to bottom, #1B3A6B, #16A34A)' }} aria-hidden="true" />
                    <div>
                      <h3 className="font-bold text-base mb-1" style={{ color: '#1B3A6B' }}>{item.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── CTA Banner ────────────────────────────────────────────────────────────────
function CTABanner() {
  return (
    <section aria-label="Chamada para ação — seja parceiro Efraim Pharma" className="py-20" style={{ background: 'linear-gradient(135deg, #1B3A6B 0%, #0f2447 60%, #15803d 100%)' }}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
            Leve saúde a mais pessoas.<br />
            <span style={{ color: '#4ade80' }}>Escolha a Efraim.</span>
          </h2>
          <p className="text-white/75 text-lg mb-10 max-w-xl mx-auto">
            Junte-se aos milhares de clientes que já confiam na Efraim Pharma para garantir o abastecimento com agilidade e segurança.
          </p>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full text-white font-bold text-base transition-all duration-200 hover:scale-105 hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{ background: 'linear-gradient(135deg, #16A34A, #15803d)' }}
          >
            Quero ser parceiro <ChevronRight size={18} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Contato ───────────────────────────────────────────────────────────────────
function Contato() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ nome: '', email: '', telefone: '', mensagem: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const inputClass = "w-full px-4 py-3 rounded-xl border border-blue-100 bg-blue-50/40 text-[#1B3A6B] placeholder:text-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"

  return (
    <section id="contato" aria-labelledby="contato-heading" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
        <Reveal>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16A34A' }}>Fale conosco</span>
            <h2 id="contato-heading" className="text-4xl md:text-5xl font-black mt-3 mb-6 leading-tight" style={{ color: '#1B3A6B' }}>
              Vamos conversar?
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              Entre em contato e descubra como a Efraim Pharma pode ser o parceiro ideal para o seu negócio.
            </p>

            <address className="not-italic space-y-5">
              {[
                { icon: Phone, label: 'Telefone', value: '(21) 97039-2921', href: 'tel:+5521970392921' },
                { icon: Mail, label: 'E-mail', value: 'contato@efraimpharma.com.br', href: 'mailto:contato@efraimpharma.com.br' },
                { icon: MapPin, label: 'Endereço', value: 'Estrada Caxambu — Duque de Caxias, RJ', href: undefined },
              ].map(c => (
                <div key={c.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #1B3A6B15, #16A34A15)' }} aria-hidden="true">
                    <c.icon size={18} style={{ color: '#1B3A6B' }} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{c.label}</div>
                    {c.href ? (
                      <a href={c.href} className="text-sm font-medium hover:text-green-600 transition-colors focus-visible:outline-1 focus-visible:outline-green-500 rounded" style={{ color: '#1B3A6B' }}>{c.value}</a>
                    ) : (
                      <div className="text-sm font-medium" style={{ color: '#1B3A6B' }}>{c.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </address>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="rounded-3xl p-8 border border-blue-50 bg-blue-50/30">
            <div aria-live="polite" aria-atomic="true">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    role="status"
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: '#DCFCE7' }} aria-hidden="true">
                      <CheckCircle size={32} style={{ color: '#16A34A' }} aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold mb-2" style={{ color: '#1B3A6B' }}>Mensagem enviada!</h3>
                    <p className="text-gray-500 text-sm">Nossa equipe entrará em contato em breve.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    noValidate
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-nome" className="block text-xs font-semibold mb-1.5" style={{ color: '#1B3A6B' }}>
                          Nome <span aria-hidden="true" className="text-red-400">*</span>
                          <span className="sr-only">(obrigatório)</span>
                        </label>
                        <input
                          id="contact-nome"
                          required
                          type="text"
                          autoComplete="name"
                          placeholder="Seu nome"
                          className={inputClass}
                          value={form.nome}
                          onChange={e => setForm(f => ({ ...f, nome: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-telefone" className="block text-xs font-semibold mb-1.5" style={{ color: '#1B3A6B' }}>
                          Telefone
                        </label>
                        <input
                          id="contact-telefone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="(11) 99999-9999"
                          className={inputClass}
                          value={form.telefone}
                          onChange={e => setForm(f => ({ ...f, telefone: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold mb-1.5" style={{ color: '#1B3A6B' }}>
                        E-mail <span aria-hidden="true" className="text-red-400">*</span>
                        <span className="sr-only">(obrigatório)</span>
                      </label>
                      <input
                        id="contact-email"
                        required
                        type="email"
                        autoComplete="email"
                        placeholder="seu@email.com"
                        className={inputClass}
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-mensagem" className="block text-xs font-semibold mb-1.5" style={{ color: '#1B3A6B' }}>
                        Mensagem <span aria-hidden="true" className="text-red-400">*</span>
                        <span className="sr-only">(obrigatório)</span>
                      </label>
                      <textarea
                        id="contact-mensagem"
                        required
                        rows={4}
                        placeholder="Como podemos ajudar?"
                        className={`${inputClass} resize-none`}
                        value={form.mensagem}
                        onChange={e => setForm(f => ({ ...f, mensagem: e.target.value }))}
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-full text-white font-semibold text-base cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
                      style={{ background: 'linear-gradient(135deg, #16A34A, #15803d)' }}
                    >
                      Enviar mensagem <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Footer ────────────────────────────────────────────────────────────────────
export function Footer() {
  return (
    <footer style={{ background: '#0f2447' }} className="py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <LogoFull dark={false} showTagline />

          <nav aria-label="Links do rodapé" className="flex flex-wrap gap-6 justify-center items-center">
            {['Sobre', 'Serviços', 'Diferenciais', 'Contato'].map(l => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-sm text-white/60 hover:text-white transition-colors focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
              >
                {l}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-end gap-1.5">
            <p className="text-white/50 text-xs">
              © {new Date().getFullYear()} Efraim Pharma. Todos os direitos reservados.
            </p>
            <Link
              to="/ouvidoria"
              className="text-xs text-white/50 hover:text-white/80 transition-colors underline underline-offset-2 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
            >
              Canal de Ouvidoria
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:text-white focus:font-semibold focus:text-sm" style={{ background: '#16A34A' }}>
        Pular para o conteúdo principal
      </a>
      <Nav />
      <main id="main-content">
        <Hero />
        <Sobre />
        <Servicos />
        <Diferenciais />
        <CTABanner />
        <Contato />
      </main>
      <Footer />
    </>
  )
}
