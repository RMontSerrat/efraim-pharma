import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, CheckCircle, Lock, Eye, EyeOff } from 'lucide-react'
import { Nav, Footer } from './App'

const categories = [
  { value: 'sugestao', label: 'Sugestão' },
  { value: 'reclamacao', label: 'Reclamação' },
  { value: 'elogio', label: 'Elogio' },
  { value: 'denuncia', label: 'Denúncia' },
  { value: 'outro', label: 'Outro' },
]

function generateProtocol() {
  const date = new Date()
  const yy = date.getFullYear().toString().slice(2)
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  const rand = Math.floor(Math.random() * 90000 + 10000)
  return `OUV-${yy}${mm}${dd}-${rand}`
}

export default function Ouvidoria() {
  const [form, setForm] = useState({ categoria: '', mensagem: '' })
  const [submitted, setSubmitted] = useState(false)
  const [protocol, setProtocol] = useState('')
  const [showInfo, setShowInfo] = useState(false)

  const inputClass = "w-full px-4 py-3 rounded-xl border border-blue-100 bg-blue-50/40 text-[#1B3A6B] placeholder:text-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const p = generateProtocol()
    setProtocol(p)
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <a href="#ouvidoria-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:text-white focus:font-semibold focus:text-sm" style={{ background: '#16A34A' }}>
        Pular para o conteúdo principal
      </a>

      <Nav />

      <main id="ouvidoria-content" className="max-w-2xl mx-auto px-6 pt-32 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10"
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
            style={{ background: 'linear-gradient(135deg, #1B3A6B15, #16A34A15)' }}
            aria-hidden="true"
          >
            <ShieldCheck size={26} style={{ color: '#1B3A6B' }} aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-black mb-3" style={{ color: '#1B3A6B' }}>Canal de Ouvidoria</h1>
          <p className="text-gray-500 text-base leading-relaxed max-w-md mx-auto">
            Envie sua mensagem de forma totalmente anônima. Nenhum dado pessoal é coletado ou armazenado.
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          aria-expanded={showInfo}
          aria-controls="anonymity-info"
          onClick={() => setShowInfo(v => !v)}
          className="w-full flex items-center justify-between px-5 py-4 rounded-2xl mb-6 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
          style={{ background: '#DCFCE7', border: '1px solid #16A34A30' }}
        >
          <div className="flex items-center gap-3">
            <Lock size={16} style={{ color: '#16A34A' }} aria-hidden="true" />
            <span className="text-sm font-semibold" style={{ color: '#15803d' }}>
              Sua identidade está protegida
            </span>
          </div>
          {showInfo
            ? <EyeOff size={15} style={{ color: '#16A34A' }} aria-hidden="true" />
            : <Eye size={15} style={{ color: '#16A34A' }} aria-hidden="true" />
          }
        </motion.button>

        <AnimatePresence>
          {showInfo && (
            <motion.div
              id="anonymity-info"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <ul className="px-5 py-4 rounded-2xl mb-6 text-sm text-gray-600 leading-relaxed space-y-1.5 list-none" style={{ background: '#F0FDF4', border: '1px solid #16A34A20' }}>
                <li>• Não solicitamos nome, e-mail ou qualquer dado de identificação.</li>
                <li>• Sua mensagem é registrada apenas com um número de protocolo.</li>
                <li>• O canal é gerenciado internamente pela equipe de conformidade.</li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-8 border border-blue-50 shadow-sm"
        >
          <div aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  role="status"
                  className="flex flex-col items-center text-center py-6"
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5" style={{ background: '#DCFCE7' }} aria-hidden="true">
                    <CheckCircle size={32} style={{ color: '#16A34A' }} aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-black mb-2" style={{ color: '#1B3A6B' }}>Mensagem recebida</h2>
                  <p className="text-gray-500 text-sm mb-4 max-w-xs">
                    Sua mensagem foi registrada com sucesso. Guarde o protocolo abaixo caso queira acompanhar.
                  </p>
                  <p className="sr-only">Número do protocolo: {protocol}</p>
                  <div
                    className="px-6 py-3 rounded-xl font-mono font-bold text-base tracking-wider mb-8"
                    style={{ background: '#EFF6FF', color: '#1B3A6B' }}
                    aria-hidden="true"
                  >
                    {protocol}
                  </div>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ categoria: '', mensagem: '' }) }}
                    className="text-sm font-medium transition-colors hover:text-green-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 rounded"
                    style={{ color: '#1B3A6B' }}
                  >
                    Enviar outra mensagem
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  noValidate
                  aria-label="Formulário de ouvidoria anônima"
                >
                  <div>
                    <label htmlFor="ouv-categoria" className="block text-xs font-semibold mb-1.5" style={{ color: '#1B3A6B' }}>
                      Categoria <span aria-hidden="true" className="text-red-400">*</span>
                      <span className="sr-only">(obrigatório)</span>
                    </label>
                    <select
                      id="ouv-categoria"
                      required
                      className={inputClass}
                      value={form.categoria}
                      onChange={e => setForm(f => ({ ...f, categoria: e.target.value }))}
                    >
                      <option value="" disabled>Selecione uma categoria</option>
                      {categories.map(c => (
                        <option key={c.value} value={c.value}>{c.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="ouv-mensagem" className="block text-xs font-semibold mb-1.5" style={{ color: '#1B3A6B' }}>
                      Mensagem <span aria-hidden="true" className="text-red-400">*</span>
                      <span className="sr-only">(obrigatório, mínimo 20 caracteres)</span>
                    </label>
                    <textarea
                      id="ouv-mensagem"
                      required
                      rows={6}
                      minLength={20}
                      placeholder="Descreva sua mensagem com o máximo de detalhes possível..."
                      className={`${inputClass} resize-none`}
                      value={form.mensagem}
                      onChange={e => setForm(f => ({ ...f, mensagem: e.target.value }))}
                      aria-describedby="ouv-char-count"
                    />
                    <div id="ouv-char-count" className="flex justify-between mt-1.5">
                      <span className="text-xs text-gray-400">Mínimo 20 caracteres</span>
                      <span className="text-xs text-gray-400" aria-live="polite">{form.mensagem.length} caracteres</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl text-white font-bold text-sm transition-all duration-200 hover:scale-[1.02] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
                    style={{ background: 'linear-gradient(135deg, #1B3A6B, #16A34A)' }}
                  >
                    Enviar anonimamente
                  </button>

                  <p className="text-center text-xs text-gray-400 leading-relaxed">
                    Ao enviar, você confirma que nenhum dado pessoal foi incluído na mensagem.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  )
}
