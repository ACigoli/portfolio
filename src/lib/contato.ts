import { DADOS } from '../data/dados'

/**
 * Envio do formulário de contato pelo FormSubmit (https://formsubmit.co):
 * o serviço repassa a mensagem para DADOS.email, sem servidor próprio.
 * Na primeira mensagem, o FormSubmit manda um e-mail de ativação para
 * DADOS.email — é só clicar em "Activate Form" uma única vez.
 */
export interface Mensagem {
  name: string
  email: string
  subject: string
  msg: string
  /** Campo-armadilha: pessoas não veem, robôs preenchem. */
  honey: string
}

export async function enviarMensagem(m: Mensagem) {
  const res = await fetch(`https://formsubmit.co/ajax/${DADOS.email}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      Nome: m.name,
      email: m.email, // o FormSubmit usa este campo como "responder para"
      Assunto: m.subject,
      Mensagem: m.msg,
      _subject: `[Portfólio] ${m.subject}`,
      _template: 'table',
      _captcha: 'false',
      _honey: m.honey,
    }),
  })
  const data = (await res.json().catch(() => null)) as { success?: string | boolean } | null
  if (!res.ok || String(data?.success) !== 'true') throw new Error('Falha no envio')
}

/** Plano B se o serviço falhar: abre o app de e-mail da pessoa já preenchido. */
export function abrirMailto(m: Mensagem) {
  const body = `${m.msg}\n\n— ${m.name} (${m.email})`
  location.href = `mailto:${DADOS.email}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(body)}`
}
