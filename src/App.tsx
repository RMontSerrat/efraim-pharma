import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  Truck, Shield, Thermometer, FileCheck, Globe, Phone, Mail, MapPin,
  ChevronRight, Menu, X, CheckCircle, Award, Users, Package
} from 'lucide-react'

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
function Nav() {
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
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1B3A6B, #16A34A)' }}>
            <span className="text-white font-black text-sm">E</span>
          </div>
          <span className={`font-bold text-lg tracking-tight transition-colors ${scrolled ? 'text-[#1B3A6B]' : 'text-white'}`}>
            Efraim <span style={{ color: '#16A34A' }}>Pharma</span>
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:text-green-600 ${
                scrolled ? 'text-[#1B3A6B]' : 'text-white/90'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            className="text-sm font-semibold px-5 py-2 rounded-full text-white transition-all duration-200 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #16A34A, #15803d)' }}
          >
            Fale Conosco
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-[#1B3A6B]' : 'text-white'}`}
          onClick={() => setMenuOpen(v => !v)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-blue-100 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-[#1B3A6B] font-medium text-base hover:text-green-600 transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contato"
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold px-5 py-2.5 rounded-full text-white text-center"
                style={{ background: 'linear-gradient(135deg, #16A34A, #15803d)' }}
              >
                Fale Conosco
              </a>
            </div>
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
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <img
          src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1800&q=80"
          alt=""
          className="w-full h-full object-cover object-center scale-110"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(15,36,71,0.88) 0%, rgba(27,58,107,0.78) 50%, rgba(21,128,61,0.6) 100%)'
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-20"
        style={{ opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8 border"
          style={{ background: 'rgba(22,163,74,0.15)', borderColor: 'rgba(22,163,74,0.4)', color: '#86efac' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Distribuição Farmacêutica de Confiança
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-white text-5xl md:text-7xl font-black leading-none tracking-tight max-w-3xl mb-6"
        >
          Efraim{' '}
          <span style={{ color: '#4ade80' }}>Pharma</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-white/75 text-lg md:text-xl max-w-xl leading-relaxed mb-10"
        >
          Levamos saúde com precisão, segurança e velocidade a cada ponto de venda.
          Sua farmácia nunca para.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#contato"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-base transition-all duration-200 hover:scale-105 hover:shadow-xl"
            style={{ background: 'linear-gradient(135deg, #16A34A, #15803d)' }}
          >
            Seja um parceiro <ChevronRight size={18} />
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-base border border-white/30 backdrop-blur-sm hover:bg-white/10 transition-all duration-200"
          >
            Nossos serviços
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg"
        >
          {[
            { value: '5.000+', label: 'SKUs disponíveis' },
            { value: '48h', label: 'Prazo de entrega' },
            { value: '99%', label: 'Acurácia nos pedidos' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-2xl md:text-3xl font-black text-white mb-1">{s.value}</div>
              <div className="text-xs text-white/55 font-medium leading-tight">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-px h-12 mx-auto" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)' }} />
      </motion.div>
    </section>
  )
}

// ─── Sobre ─────────────────────────────────────────────────────────────────────
function Sobre() {
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16A34A' }}>Sobre nós</span>
            <h2 className="text-4xl md:text-5xl font-black mt-3 mb-6 leading-tight" style={{ color: '#1B3A6B' }}>
              Décadas de experiência.<br />
              <span style={{ color: '#16A34A' }}>Compromisso</span> com a saúde.
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              A Efraim Pharma é uma distribuidora farmacêutica com atuação regional consolidada, conectando fabricantes e farmácias com eficiência, segurança e respeito à legislação sanitária.
            </p>
            <p className="text-gray-500 text-lg leading-relaxed">
              Nossa estrutura logística garante que os medicamentos certos cheguem ao lugar certo, na hora certa, com toda a rastreabilidade exigida pela ANVISA.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                'Licença ANVISA ativa',
                'Cadeia fria homologada',
                'Rastreabilidade SNGPC',
                'Equipe técnica especializada',
              ].map(item => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle size={16} style={{ color: '#16A34A' }} className="shrink-0" />
                  <span className="text-sm font-medium" style={{ color: '#1B3A6B' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="relative">
            <div
              className="absolute -inset-4 rounded-3xl opacity-10"
              style={{ background: 'linear-gradient(135deg, #1B3A6B, #16A34A)' }}
            />
            <img
              src="https://images.unsplash.com/photo-1576602976047-174e57a47881?w=900&q=80"
              alt="Armazém farmacêutico"
              className="relative rounded-2xl w-full h-80 md:h-96 object-cover shadow-2xl"
            />
            <div
              className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl p-4 flex flex-col items-center justify-center text-white shadow-xl"
              style={{ background: 'linear-gradient(135deg, #1B3A6B, #16A34A)' }}
            >
              <span className="text-3xl font-black">15+</span>
              <span className="text-xs font-medium text-white/80 text-center mt-1">anos de mercado</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Serviços ──────────────────────────────────────────────────────────────────
const services = [
  {
    icon: Truck,
    title: 'Distribuição Regional',
    desc: 'Entregamos em farmácias, drogarias e redes em toda a região com frota rastreada e motoristas treinados.',
    color: '#1B3A6B',
  },
  {
    icon: Thermometer,
    title: 'Cadeia Fria',
    desc: 'Armazenamento e transporte refrigerado com monitoramento contínuo de temperatura para produtos sensíveis.',
    color: '#16A34A',
  },
  {
    icon: Shield,
    title: 'Segurança Sanitária',
    desc: 'Processos auditados, conformidade ANVISA e SNGPC, com rastreabilidade completa de ponta a ponta.',
    color: '#2563EB',
  },
  {
    icon: FileCheck,
    title: 'Gestão de Pedidos',
    desc: 'Plataforma digital para pedidos, controle de estoque e acompanhamento de entrega em tempo real.',
    color: '#1B3A6B',
  },
  {
    icon: Package,
    title: 'Estoque Amplo',
    desc: 'Mais de 5.000 SKUs entre medicamentos, OTC, genéricos e produtos de higiene e beleza.',
    color: '#16A34A',
  },
  {
    icon: Globe,
    title: 'Cobertura Regional',
    desc: 'Atendemos municípios em toda a área de atuação com frequência de visitas e rotas otimizadas.',
    color: '#2563EB',
  },
]

function Servicos() {
  return (
    <section id="servicos" className="py-24" style={{ background: '#F8FAFC' }}>
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16A34A' }}>O que fazemos</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 leading-tight" style={{ color: '#1B3A6B' }}>
            Soluções para toda a<br />cadeia farmacêutica
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="group bg-white rounded-2xl p-7 hover:shadow-lg transition-all duration-300 border border-blue-50 hover:border-blue-100 hover:-translate-y-1">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${s.color}15` }}
                >
                  <s.icon size={22} style={{ color: s.color }} />
                </div>
                <h3 className="font-bold text-lg mb-3" style={{ color: '#1B3A6B' }}>{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Diferenciais ──────────────────────────────────────────────────────────────
function Diferenciais() {
  const stats = [
    { icon: Award, value: 'ANVISA', label: 'Autorização ativa', color: '#16A34A' },
    { icon: Users, value: '200+', label: 'Clientes ativos', color: '#1B3A6B' },
    { icon: Package, value: '5.000+', label: 'Produtos em catálogo', color: '#2563EB' },
    { icon: Truck, value: '48h', label: 'Prazo máximo de entrega', color: '#16A34A' },
  ]

  return (
    <section id="diferenciais" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden h-96">
              <img
                src="https://images.unsplash.com/photo-1585435557343-3b092031a831?w=900&q=80"
                alt="Equipe farmacêutica"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(15,36,71,0.7) 0%, transparent 60%)' }}
              />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="grid grid-cols-2 gap-3">
                  {stats.slice(0, 2).map(s => (
                    <div
                      key={s.label}
                      className="rounded-xl p-4 backdrop-blur-sm"
                      style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)' }}
                    >
                      <div className="text-2xl font-black text-white">{s.value}</div>
                      <div className="text-xs text-white/70 mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16A34A' }}>Por que a Efraim</span>
              <h2 className="text-4xl md:text-5xl font-black mt-3 mb-6 leading-tight" style={{ color: '#1B3A6B' }}>
                Parceria que vai além da entrega
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Não somos apenas um fornecedor. Somos o parceiro que cuida para que sua farmácia nunca fique sem o produto que o paciente precisa.
              </p>
            </Reveal>

            <div className="space-y-5">
              {[
                {
                  title: 'Atendimento personalizado',
                  desc: 'Representante dedicado para cada cliente, com visitas periódicas e suporte ativo.',
                },
                {
                  title: 'Flexibilidade de pedidos',
                  desc: 'Pedidos mínimos acessíveis, parcelamento e condições adaptadas ao porte da sua farmácia.',
                },
                {
                  title: 'Conformidade garantida',
                  desc: 'Produtos com NF, rastreabilidade e documentação em conformidade com a ANVISA.',
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={i * 0.1}>
                  <div className="flex gap-4">
                    <div className="w-1 rounded-full shrink-0" style={{ background: 'linear-gradient(to bottom, #1B3A6B, #16A34A)' }} />
                    <div>
                      <h4 className="font-bold text-base mb-1" style={{ color: '#1B3A6B' }}>{item.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── CTA Banner ────────────────────────────────────────────────────────────────
function CTABanner() {
  return (
    <section className="py-20" style={{ background: 'linear-gradient(135deg, #1B3A6B 0%, #0f2447 60%, #15803d 100%)' }}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
            Leve saúde a mais pessoas.<br />
            <span style={{ color: '#4ade80' }}>Escolha a Efraim.</span>
          </h2>
          <p className="text-white/65 text-lg mb-10 max-w-xl mx-auto">
            Junte-se às centenas de farmácias que já confiam na nossa estrutura para abastecer seu estoque com eficiência.
          </p>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full text-white font-bold text-base transition-all duration-200 hover:scale-105 hover:shadow-2xl"
            style={{ background: 'linear-gradient(135deg, #16A34A, #15803d)' }}
          >
            Quero ser parceiro <ChevronRight size={18} />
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

  const inputClass = "w-full px-4 py-3 rounded-xl border border-blue-100 bg-blue-50/40 text-[#1B3A6B] placeholder:text-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all"

  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
        <Reveal>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#16A34A' }}>Fale conosco</span>
            <h2 className="text-4xl md:text-5xl font-black mt-3 mb-6 leading-tight" style={{ color: '#1B3A6B' }}>
              Vamos conversar?
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              Entre em contato e descubra como a Efraim Pharma pode ser o parceiro ideal para a sua farmácia.
            </p>

            <div className="space-y-5">
              {[
                { icon: Phone, label: 'Telefone', value: '(11) 4000-0000' },
                { icon: Mail, label: 'E-mail', value: 'contato@efraimpharma.com.br' },
                { icon: MapPin, label: 'Endereço', value: 'Av. Farmacêutica, 1200 — São Paulo, SP' },
              ].map(c => (
                <div key={c.label} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'linear-gradient(135deg, #1B3A6B15, #16A34A15)' }}
                  >
                    <c.icon size={18} style={{ color: '#1B3A6B' }} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{c.label}</div>
                    <div className="text-sm font-medium" style={{ color: '#1B3A6B' }}>{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="rounded-3xl p-8 border border-blue-50 bg-blue-50/30">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                    style={{ background: '#DCFCE7' }}
                  >
                    <CheckCircle size={32} style={{ color: '#16A34A' }} />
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
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1B3A6B' }}>Nome</label>
                      <input
                        required
                        type="text"
                        placeholder="Seu nome"
                        className={inputClass}
                        value={form.nome}
                        onChange={e => setForm(f => ({ ...f, nome: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1B3A6B' }}>Telefone</label>
                      <input
                        type="tel"
                        placeholder="(11) 99999-9999"
                        className={inputClass}
                        value={form.telefone}
                        onChange={e => setForm(f => ({ ...f, telefone: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1B3A6B' }}>E-mail</label>
                    <input
                      required
                      type="email"
                      placeholder="seu@email.com"
                      className={inputClass}
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1B3A6B' }}>Mensagem</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Como podemos ajudar sua farmácia?"
                      className={`${inputClass} resize-none`}
                      value={form.mensagem}
                      onChange={e => setForm(f => ({ ...f, mensagem: e.target.value }))}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl text-white font-bold text-sm transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
                    style={{ background: 'linear-gradient(135deg, #1B3A6B, #16A34A)' }}
                  >
                    Enviar mensagem
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: '#0f2447' }} className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #1B3A6B, #16A34A)' }}
            >
              <span className="text-white font-black text-sm">E</span>
            </div>
            <span className="font-bold text-lg text-white">
              Efraim <span style={{ color: '#4ade80' }}>Pharma</span>
            </span>
          </div>

          <nav className="flex flex-wrap gap-6 justify-center">
            {['Sobre', 'Serviços', 'Diferenciais', 'Contato'].map(l => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-sm text-white/50 hover:text-white transition-colors"
              >
                {l}
              </a>
            ))}
          </nav>

          <p className="text-white/35 text-xs">
            © {new Date().getFullYear()} Efraim Pharma. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Sobre />
      <Servicos />
      <Diferenciais />
      <CTABanner />
      <Contato />
      <Footer />
    </>
  )
}
