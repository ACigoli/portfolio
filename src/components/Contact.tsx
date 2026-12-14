import { useState, type FormEvent } from 'react'
import { DADOS } from '../data/dados'
import { useTilt } from '../hooks/useTilt'
import { abrirMailto, enviarMensagem } from '../lib/contato'
import { cx } from '../lib/utils'
import type { Rede } from '../types'
import { MailIcon, PhoneIcon, PinIcon, SOCIAL_ICONS } from './icons'
import { Reveal } from './Reveal'

type Campo = 'name' | 'email' | 'subject' | 'msg'
const VAZIO: Record<Campo, string> = { name: '', email: '', subject: '', msg: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const CAMPOS: { k: Campo; label: string; erro: string; type?: string; autoComplete?: string }[] = [
  { k: 'name', label: 'Seu nome', erro: 'Informe seu nome', autoComplete: 'name' },
  { k: 'email', label: 'Seu e-mail', erro: 'E-mail inválido', type: 'email', autoComplete: 'email' },
  { k: 'subject', label: 'Assunto', erro: 'Informe o assunto' },
  { k: 'msg', label: 'Mensagem', erro: 'Escreva sua mensagem' },
]

export function Contact({ toast }: { toast: (msg: string) => void }) {
  const [values, setValues] = useState(VAZIO)
  const [errors, setErrors] = useState<Partial<Record<Campo, boolean>>>({})
  const [sending, setSending] = useState(false)
  const [honey, setHoney] = useState('')
  const submitRef = useTilt<HTMLButtonElement>('magnetic')

  const copy = () => {
    navigator.clipboard?.writeText(DADOS.email).then(
      () => toast('E-mail copiado!'),
      () => toast(DADOS.email),
    )
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const bad: Partial<Record<Campo, boolean>> = {}
    for (const { k } of CAMPOS) {
      const v = values[k].trim()
      bad[k] = !v || (k === 'email' && !EMAIL_RE.test(v))
    }
    if (sending) return
    setErrors(bad)
    if (Object.values(bad).some(Boolean)) {
      toast('Preencha os campos destacados')
      return
    }
    const mensagem = { ...values, honey }
    setSending(true)
    try {
      await enviarMensagem(mensagem)
      toast('Mensagem enviada! Respondo em até 48h.')
      setValues(VAZIO)
    } catch {
      toast('Não foi possível enviar. Abrindo seu app de e-mail…')
      abrirMailto(mensagem)
    } finally {
      setSending(false)
    }
  }

  const field = ({ k, label, erro, type, autoComplete }: (typeof CAMPOS)[number]) => {
    const props = {
      id: `f-${k}`,
      placeholder: ' ',
      value: values[k],
      onChange: (e: { target: { value: string } }) => {
        setValues((v) => ({ ...v, [k]: e.target.value }))
        setErrors((er) => ({ ...er, [k]: false }))
      },
    }
    return (
      <div className={cx('field', errors[k] && 'err')} key={k}>
        {k === 'msg' ? <textarea rows={4} {...props} /> : <input type={type} autoComplete={autoComplete} {...props} />}
        <label htmlFor={`f-${k}`}>{label}</label>
        <span className="msg">{erro}</span>
      </div>
    )
  }

  return (
    <section id="contato">
      <div className="wrap contact">
        <div>
          <Reveal as="p" className="eyebrow">Contato</Reveal>
          <Reveal as="h2" delay={1} className="title">
            Vamos criar algo
            <br />
            juntos?
          </Reveal>
          <Reveal delay={2} style={{ marginTop: 30 }}>
            <div className="info-row">
              <MailIcon />
              <div>
                <small>E-mail</small>
                <a href={`mailto:${DADOS.email}`}>{DADOS.email}</a>
                <button className="copy" onClick={copy}>Copiar</button>
              </div>
            </div>
            <div className="info-row">
              <PhoneIcon />
              <div>
                <small>Telefone</small>
                <a href={`tel:${DADOS.telefone.replace(/\D/g, '')}`}>{DADOS.telefone}</a>
              </div>
            </div>
            <div className="info-row">
              <PinIcon />
              <div>
                <small>Localização</small>
                <span>{DADOS.cidade}</span>
              </div>
            </div>
            <div className="contact-social">
              {(Object.entries(DADOS.redes) as [Rede, string][]).map(([k, u]) => (
                <a key={k} href={u} target="_blank" rel="noopener" aria-label={k}>
                  {SOCIAL_ICONS[k]}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal as="form" delay={2} noValidate onSubmit={submit}>
          <h3>Vamos tomar um café e conversar.</h3>
          <p>Conte um pouco sobre o seu projeto ou oportunidade. Respondo em até 48h.</p>
          <div className="row">{CAMPOS.slice(0, 2).map(field)}</div>
          {CAMPOS.slice(2).map(field)}
          <input
            type="text"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ display: 'none' }}
            value={honey}
            onChange={(e) => setHoney(e.target.value)}
          />
          <button className="btn" type="submit" ref={submitRef} disabled={sending} aria-busy={sending}>
            {sending ? 'Enviando…' : 'Enviar mensagem →'}
          </button>
        </Reveal>
      </div>
    </section>
  )
}
