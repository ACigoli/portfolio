/* =====================================================================
   ✏️  EDITE AQUI: todos os seus dados ficam neste objeto.
   Troque os textos entre aspas e o site se atualiza sozinho.
   ===================================================================== */
import type { Dados } from '../types'
import matos1 from '../assets/previews/matos-1.jpg'
import matos2 from '../assets/previews/matos-2.jpg'
import matos3 from '../assets/previews/matos-3.jpg'
import matos4 from '../assets/previews/matos-4.jpg'
import tecnoos1 from '../assets/previews/tecnoos-1.jpg'
import tecnoos2 from '../assets/previews/tecnoos-2.jpg'
import tecnoos3 from '../assets/previews/tecnoos-3.jpg'
import lifeelevaApp1 from '../assets/previews/lifeeleva-app-1.jpg'
import lifeelevaApp2 from '../assets/previews/lifeeleva-app-2.jpg'
import lifeeleva1 from '../assets/previews/lifeeleva-1.jpg'
import lifeeleva2 from '../assets/previews/lifeeleva-2.jpg'
import lifeeleva3 from '../assets/previews/lifeeleva-3.jpg'
import lbeauty1 from '../assets/previews/lbeauty-1.jpg'
import lbeauty2 from '../assets/previews/lbeauty-2.jpg'
import lbeauty3 from '../assets/previews/lbeauty-3.jpg'
import lbeauty4 from '../assets/previews/lbeauty-4.jpg'
import lbeauty5 from '../assets/previews/lbeauty-5.jpg'
import redecampo1 from '../assets/previews/redecampo-1.jpg'
import redecampo2 from '../assets/previews/redecampo-2.jpg'
import comunidades1 from '../assets/previews/comunidades-1.jpg'
import comunidades2 from '../assets/previews/comunidades-2.jpg'
import comunidades3 from '../assets/previews/comunidades-3.jpg'
import cnlcord1 from '../assets/previews/cnlcord-1.jpg'
import cnlcord2 from '../assets/previews/cnlcord-2.jpg'
import cnlfinance1 from '../assets/previews/cnlfinance-1.jpg'
import cnlfinance2 from '../assets/previews/cnlfinance-2.jpg'
import cnlfinance3 from '../assets/previews/cnlfinance-3.jpg'
import swagger1 from '../assets/previews/swagger-1.jpg'
import swagger2 from '../assets/previews/swagger-2.jpg'

export const DADOS: Dados = {
  nome: 'Alexsandro Cigoli',
  iniciais: 'AC',
  profissao: 'Desenvolvedor Full Stack', // aparece embaixo do nome na barra do topo
  cargos: ['Desenvolvedor Full Stack', 'Automação de processos', 'Desenvolvedor Flutter', 'Sistemas web em React'],
  bio: 'Desenvolvedor Full Stack com mais de 4 anos de experiência. Crio apps em Flutter, sistemas web em React e automações com Node.js, Python e IA que tiram o trabalho repetitivo do dia a dia das empresas.',
  email: 'contato.alekisgg@gmail.com',
  telefone: '+55 (17) 99187-0222',
  cidade: 'Santa Helena, PR — Brasil',
  redes: {
    github: 'https://github.com/ACigoli',
    linkedin: 'https://www.linkedin.com/in/acigoli/',
    instagram: 'https://instagram.com/alekisgg',
    whatsapp: 'https://wa.me/5517991870222',
  },
  sobreTitulo: (
    <>
      Transformo café em <em>código</em> e processos manuais em sistemas que trabalham sozinhos.
    </>
  ),
  sobre: [
    <>
      Sou o <strong>Alexsandro</strong>, desenvolvedor Full Stack. Comecei a programar em 2017, no curso técnico da ETEC, e desde
      então nunca mais parei. Hoje curso <strong>Ciência da Computação na UTFPR</strong> e trabalho com apps em{' '}
      <strong>Flutter</strong>, sistemas web em <strong>React</strong> e APIs em <strong>Node.js</strong> e{' '}
      <strong>Python</strong>.
    </>,
    <>
      O que mais me motiva é <strong>automatizar</strong>: olhar para uma rotina manual e repetitiva e transformá-la em um
      sistema que trabalha sozinho. Hoje desenvolvo soluções sob medida para pequenos negócios, como o escritório{' '}
      <strong>Matos Advogados</strong> e <strong>assistências técnicas</strong>, unindo sistemas web, integrações e{' '}
      <strong>inteligência artificial</strong> para que as pessoas gastem tempo com o que realmente importa.
    </>,
    <>
      Também desenvolvo bots e portais para comunidades no Discord, que automatizam registro, promoções, advertências e
      controle de horas, e no estágio da UTFPR construí o <strong>Rede Campo</strong> de ponta a ponta, em parceria com o
      IDR-Paraná.
    </>,
    <>
      Gosto de código limpo, de interfaces que qualquer pessoa entende de primeira e de ver uma tarefa chata desaparecer da
      rotina de alguém.
    </>,
  ],
  // Tecnologias: [nome, ícone]. Ícones disponíveis em src/assets/tech (nome do arquivo sem .svg).
  stack: [
    { grupo: 'Mobile', itens: [['Flutter', 'flutter'], ['Dart', 'dart'], ['MobX', 'mobx']] },
    {
      grupo: 'Front-end',
      itens: [['React', 'react'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['Vite', 'vitejs'], ['Tailwind', 'tailwindcss'], ['Tauri', 'tauri']],
    },
    {
      grupo: 'Back-end',
      itens: [['Node.js', 'nodejs'], ['Python', 'python'], ['FastAPI', 'fastapi'], ['Prisma', 'prisma'], ['TypeORM', 'typeorm'], ['JWT', 'jwt'], ['Swagger', 'swagger'], ['Discord bots', 'discordjs']],
    },
    { grupo: 'Banco de dados', itens: [['PostgreSQL', 'postgresql'], ['Supabase', 'supabase'], ['MongoDB', 'mongodb'], ['Firebase', 'firebase']] },
    {
      grupo: 'Deploy e ferramentas',
      itens: [['Git', 'git'], ['GitHub', 'github'], ['Docker', 'docker'], ['Cloudflare', 'cloudflare'], ['Linux', 'linux'], ['PM2', 'pm2']],
    },
  ],
  competencias: ['Automação de processos', 'Integração com IA', 'Trabalho em equipe', 'Comunicação', 'Resolução de problemas', 'Organização', 'Aprendizado contínuo', 'Código limpo'],
  experiencias: [
    {
      tipo: 'Freelancer', cargo: 'Desenvolvedor Full Stack e Automação', empresa: 'Projetos para clientes e produtos próprios', periodo: 'Em paralelo',
      resumo: 'Sistemas sob medida e automações para pequenos negócios e comunidades.',
      itens: [
        'Sistema interno e automações com IA para o escritório Matos Advogados: CRM, agenda, financeiro, documentos e publicações',
        'TecnoOS, sistema para assistências técnicas com ordens de serviço, estoque, caixa, garantias e aviso ao cliente pelo WhatsApp',
        'LifeEleva, app de finanças pessoais com plano pago e cobrança recorrente pelo Mercado Pago',
        'Bots e portais para comunidades no Discord, com registro, promoções e controle de horas automáticos',
      ],
    },
    {
      tipo: 'Trabalho', cargo: 'Estagiário de Desenvolvimento Flutter', empresa: 'Universidade Tecnológica Federal do Paraná (UTFPR)', periodo: 'jun/2024 — out/2026',
      resumo: 'Desenvolvimento de aplicativos mobile e APIs para projetos da universidade em parceria com o IDR-Paraná.',
      itens: [
        'Desenvolvimento do Manejo App, aplicativo em Flutter e Dart para gestão de dados agropecuários',
        'Desenvolvimento do Rede Campo de ponta a ponta, do app em Flutter à API e ao deploy, em parceria com o IDR-Paraná',
        'Versionamento no GitHub com branches, pull requests e revisão de código',
      ],
    },
    {
      tipo: 'Trabalho', cargo: 'Desenvolvedor Front-End', empresa: 'Município de Santa Helena', periodo: 'jun/2022 — jun/2024',
      resumo: 'Criação de interfaces e aplicativos para serviços do setor público.',
      itens: ['Desenvolvimento de interfaces e aplicativos móveis em Flutter para serviços públicos', 'Soluções digitais para otimizar processos internos da prefeitura'],
    },
    {
      tipo: 'Formação', cargo: 'Bacharelado em Ciência da Computação', empresa: 'UTFPR — Santa Helena', periodo: '2019 — dez/2026',
      resumo: 'Graduação com previsão de conclusão em dezembro de 2026.',
      itens: ['TCC: Rede Campo, plataforma de venda direta do produtor rural ao consumidor'],
    },
    {
      tipo: 'Formação', cargo: 'Técnico em Informática', empresa: 'ETEC — Escola Técnica Estadual de São Paulo', periodo: '2017 — 2018',
      resumo: 'Formação técnica com base em programação, redes e manutenção.',
      itens: ['Primeiro contato com desenvolvimento de software'],
    },
  ],
  projetos: [
    {
      titulo: 'Matos Advogados: sistema interno e automações', categorias: ['Automação', 'IA', 'Full Stack'], cor: ['#e3142c', '#2a0a10'],
      problema: 'Um escritório de advocacia precisava acompanhar publicações, prazos, clientes e cobranças num só lugar, sem conferir tribunal por tribunal nem redigir cada peça do zero.',
      descricao: 'Site público e sistema interno de um escritório de advocacia. CRM em quadro, clientes, agenda integrada ao Google Agenda e Meet, audiências, tarefas e prazos, financeiro com cobranças pelo Asaas e documentos cifrados com assinatura pelo ZapSign. Automações: as publicações da AASP são buscadas a cada 2 horas, distribuídas pela regra do tribunal e ligadas ao cliente pelo número do processo; o Estúdio de peças usa IA para ler os documentos do cliente e redigir a minuta em .docx; as reuniões são gravadas, transcritas e resumidas; e um conector MCP deixa o Claude de cada advogado ler e tratar publicações direto do sistema.',
      tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Claude API', 'OpenAI', 'MCP', 'Fly.io', 'Cloudflare'], demo: '', codigo: '',
      previews: [matos1, matos2, matos3, matos4],
    },
    {
      titulo: 'TecnoOS: gestão para assistências técnicas', categorias: ['Full Stack', 'SaaS', 'Automação'], cor: ['#3b3f46', '#e3142c'],
      problema: 'Em muitas assistências técnicas o conserto é controlado no papel ou no WhatsApp, e o cliente precisa ligar para saber se o aparelho ficou pronto.',
      descricao: 'Sistema completo para quem conserta eletrônicos: ordens de serviço com status e histórico, envio do status ao cliente pelo WhatsApp com a mensagem pronta, portal para o cliente acompanhar o conserto, estoque, vendas, caixa, contas a receber, garantias, lembretes, relatórios, etiquetas com código de barras e PDFs.',
      tags: ['React', 'Zustand', 'Recharts', 'Node.js', 'TypeScript', 'Prisma', 'PostgreSQL'], demo: '', codigo: '',
      previews: [tecnoos1, tecnoos2, tecnoos3],
    },
    {
      titulo: 'Rede Campo', categorias: ['Mobile', 'Full Stack'], cor: ['#e3142c', '#0c0d0f'],
      problema: 'Pequenos produtores rurais dependem de intermediários para vender, e o consumidor não tem um jeito simples de comprar direto de quem produz.',
      descricao: 'Plataforma de venda direta entre produtores rurais e consumidores, criada no estágio e TCC em parceria com o IDR-Paraná. App em Flutter e API em Node.js/TypeScript com PostgreSQL: 12 módulos, mais de 60 endpoints REST documentados com Swagger, autenticação JWT e deploy em Linux com PM2 e Apache.',
      tags: ['Flutter', 'Node.js', 'TypeScript', 'PostgreSQL', 'Swagger', 'JWT', 'PM2'], demo: '', codigo: '',
      previews: [redecampo1, redecampo2],
    },
    {
      titulo: 'LifeEleva: finanças e organização pessoal', categorias: ['SaaS', 'Mobile', 'Full Stack'], cor: ['#8a8d93', '#121418'],
      problema: 'Contas, cartões, parcelas e metas ficam espalhados entre apps de banco e planilhas, e no fim do mês ninguém sabe quanto realmente pode gastar.',
      descricao: 'Sistema de finanças e organização pessoal, no ar em lifeeleva.com e no Android. Junta contas, cartões e parcelas, contas fixas, metas e investimentos e mostra quanto sobra até o fim do mês. O app Android em Flutter é offline-first: as leituras ficam num banco local Drift criptografado com SQLCipher, as gravações entram numa fila que sobe sozinha quando a rede volta, e ele traz widget na tela inicial, desbloqueio por digital, alarme de remédio e a Lau, assistente por comandos de voz. Plano grátis e Pro, com assinatura e cobrança recorrente pelo Mercado Pago (webhooks), cupons de parceiros e login pelo Supabase.',
      tags: ['React', 'TypeScript', 'Flutter', 'MobX', 'Drift', 'Supabase', 'Node.js', 'Mercado Pago', 'Fly.io', 'Cloudflare'], demo: 'https://lifeeleva.com', codigo: '', app: 'https://lifeeleva.com/baixar-app',
      previews: [lifeelevaApp1, lifeelevaApp2, lifeeleva2, lifeeleva3, lifeeleva1],
    },
    {
      titulo: 'L Beauty: site para estúdio de beleza', categorias: ['IA', 'Front-end'], cor: ['#631d38', '#1a0a10'],
      problema: 'Antes de marcar unhas, cílios ou sobrancelhas, a cliente quer saber se a cor combina com ela e quando a profissional atende na sua cidade, e isso vira uma longa troca de mensagens.',
      descricao: 'Site com identidade visual própria para um estúdio de unhas, cílios e sobrancelhas. O provador virtual pinta o esmalte numa mão de exemplo ou numa foto da própria cliente: um modelo de detecção de mãos (TensorFlow.js) roda num Web Worker, no próprio aparelho, e a foto nunca sai do celular. Também tem comparador de efeitos de cílios e sobrancelhas, monograma 3D em vidro com Three.js, agenda em que cada dia atende uma cidade, com os horários livres, e pedido de horário que vira uma mensagem pronta no WhatsApp. Versão demonstrativa, com agenda fictícia.',
      tags: ['JavaScript', 'Vite', 'Three.js', 'GSAP', 'TensorFlow.js', 'Web Workers', 'Cloudflare Workers'], demo: 'https://lbeauty.cigoli.workers.dev', codigo: 'https://github.com/ACigoli/lbeauty',
      previews: [lbeauty1, lbeauty2, lbeauty3, lbeauty4, lbeauty5],
    },
    {
      titulo: 'Portais e bots para comunidades no Discord', categorias: ['Automação', 'Full Stack'], cor: ['#24272d', '#e3142c'],
      problema: 'Em comunidades grandes de jogos, registro, promoções, advertências e horas de serviço dos membros dependiam de moderadores anotando tudo à mão.',
      descricao: 'Sistemas para comunidades de jogos (SPEED e GRA). Bots que automatizam registro e aprovação de membros, promoções, advertências, ausências e controle de horas em serviço, com avisos automáticos. Portais web com login pelo Discord, painel de membros, recrutamento, conquistas, comprovantes e área administrativa.',
      tags: ['Python', 'discord.py', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Node.js', 'Cloudflare R2'], demo: '', codigo: '',
      previews: [comunidades1, comunidades2, comunidades3],
    },
    {
      titulo: 'CNLcord', categorias: ['Desktop', 'Full Stack'], cor: ['#3b3f46', '#0c0d0f'],
      problema: 'Entender, construindo do zero, o que um app como o Discord resolve por baixo: mensagens em tempo real, permissões e voz ponto a ponto.',
      descricao: 'Um "mini Discord" para desktop: contas, servidores com convite, cargos com permissões, canais de texto e voz, chat em tempo real e chamadas de voz com compartilhamento de tela P2P via WebRTC.',
      tags: ['Tauri', 'React', 'TypeScript', 'WebSocket', 'WebRTC', 'Prisma'], demo: '', codigo: '',
      previews: [cnlcord1, cnlcord2],
    },
    {
      titulo: 'Bot Ascend', categorias: ['Automação'], cor: ['#e3142c', '#121418'],
      problema: 'Em comunidades de Valorant, os moderadores precisavam atualizar à mão o cargo de cada jogador sempre que o rank mudava.',
      descricao: 'Bot de Discord para comunidades de Valorant: define os cargos de cada jogador automaticamente pelo rank e mantém um painel de jogadores atualizado.',
      tags: ['Node.js', 'discord.js', 'API do Valorant'], demo: '', codigo: '',
    },
    {
      titulo: 'CNL Finance', categorias: ['Full Stack'], cor: ['#e9e9ea', '#3b3f46'],
      problema: 'Dividir gastos, empréstimos e assinaturas entre amigos vira bagunça quando tudo fica perdido na conversa do grupo.',
      descricao: 'Controle financeiro entre amigos: transações, cartões, empréstimos, assinaturas, contas a pagar, metas e investimentos.',
      tags: ['React', 'Tailwind', 'Node.js', 'TypeScript', 'Prisma', 'PostgreSQL'], demo: '', codigo: '',
      previews: [cnlfinance1, cnlfinance2, cnlfinance3],
    },
    {
      titulo: 'Manejo App', categorias: ['Mobile'], cor: ['#3b3f46', '#0c0d0f'],
      problema: 'Pesquisadores e produtores precisavam registrar dados de manejo agropecuário direto no campo, pelo celular.',
      descricao: 'Aplicativo mobile para gestão de dados agropecuários, desenvolvido durante o estágio na UTFPR.',
      tags: ['Flutter', 'Dart'], demo: '', codigo: '',
    },
    {
      titulo: 'Swagger Example', categorias: ['API'], cor: ['#3b3f46', '#e3142c'],
      problema: 'Sem documentação, quem vai usar uma API precisa ler o código para descobrir rotas, parâmetros e respostas.',
      descricao: 'Exemplo de documentação de API com Swagger, feito para a disciplina de Tecnologia em Desenvolvimento de Sistemas.',
      tags: ['TypeScript', 'Swagger', 'API REST'], demo: '', codigo: 'https://github.com/ACigoli/Swagger_example',
      previews: [swagger1, swagger2],
    },
  ],
}
