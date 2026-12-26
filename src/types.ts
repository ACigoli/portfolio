import type { ReactNode } from 'react'

export type Rede = 'github' | 'linkedin' | 'instagram' | 'whatsapp'

export type TipoExperiencia = 'Freelancer' | 'Trabalho' | 'Formação'

/** [nome exibido, chave do ícone em src/assets/tech] */
export type Tecnologia = [nome: string, icone: string]

export interface GrupoStack {
  grupo: string
  itens: Tecnologia[]
}

export interface Experiencia {
  tipo: TipoExperiencia
  cargo: string
  empresa: string
  periodo: string
  resumo: string
  itens: string[]
}

export interface Projeto {
  titulo: string
  categorias: string[]
  /** [cor do brilho, cor de fundo] usadas na arte gerada do card */
  cor: [string, string]
  /** O problema que o projeto resolve, em uma frase, para quem chega sem contexto. */
  problema: string
  /** A solução: o que o sistema faz e como. */
  descricao: string
  tags: string[]
  demo: string
  codigo: string
  /** Link para baixar o app Android (opcional). */
  app?: string
  /** Imagem de capa no lugar da arte gerada (opcional). */
  imagem?: string
  /** Mockups ilustrativos: o primeiro vira capa do card; o modal mostra todos. */
  previews?: string[]
}

export interface Dados {
  nome: string
  iniciais: string
  profissao: string
  cargos: string[]
  bio: string
  email: string
  telefone: string
  cidade: string
  redes: Record<Rede, string>
  sobreTitulo: ReactNode
  sobre: ReactNode[]
  stack: GrupoStack[]
  competencias: string[]
  experiencias: Experiencia[]
  projetos: Projeto[]
}
