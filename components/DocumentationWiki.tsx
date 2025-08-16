import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { 
  BookOpen, Search, Play, CheckCircle, ArrowRight, 
  FileText, Users, Settings, Database, BarChart3,
  Lightbulb, HelpCircle, Star, Clock, Target,
  Zap, Shield, Cpu, Monitor, Smartphone, Download,
  ExternalLink, ChevronRight, AlertCircle, Info,
  FileInput, FileOutput, Search as SearchIcon,
  Upload, Download as DownloadIcon, Eye, Edit,
  Plus, Minus, Calculator
} from 'lucide-react';

const DocumentationWiki = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSection, setActiveSection] = useState('getting-started');

  // Mock data para a documentação
  const quickStartCards = [
    {
      title: 'Primeiro Login',
      description: 'Configure sua conta e personalize o dashboard',
      duration: '2 min',
      icon: Users,
      steps: 3
    },
    {
      title: 'Criar Primeira Tarefa',
      description: 'Aprenda a usar o sistema de gestão de tarefas',
      duration: '5 min',
      icon: CheckCircle,
      steps: 5
    },
    {
      title: 'Cadastrar Pontos de Função',
      description: 'Tutorial completo da metodologia IFPUG',
      duration: '15 min',
      icon: Database,
      steps: 8
    },
    {
      title: 'Configurar Produtividade',
      description: 'Defina parâmetros para cálculos de esforço',
      duration: '3 min',
      icon: Settings,
      steps: 4
    }
  ];

  const functionTypeDetails = [
    {
      type: 'ILF',
      name: 'Internal Logical File',
      icon: '🗃️',
      color: 'bg-blue-100 text-blue-800',
      definition: 'Grupo logicamente relacionado de dados ou informações de controle identificáveis pelo usuário, mantido dentro da fronteira da aplicação.',
      characteristics: [
        'Mantido pela aplicação sendo contada',
        'Modificado através de um ou mais EIs',
        'Possui estrutura lógica reconhecível pelo usuário',
        'Contém dados persistentes'
      ],
      examples: [
        {
          name: 'Arquivo de Clientes',
          description: 'Tabela que armazena informações dos clientes (nome, CPF, endereço, telefone, email)',
          dets: 'Nome, CPF, Endereço, Telefone, Email, Data Nascimento, Status = 7 DETs',
          rets: 'Dados Pessoais + Dados Contato = 2 RETs',
          complexity: 'Baixa (2 RETs, 7 DETs)'
        },
        {
          name: 'Arquivo de Produtos',
          description: 'Catálogo de produtos com informações técnicas e comerciais',
          dets: 'Código, Nome, Descrição, Preço, Categoria, Fornecedor, Estoque, etc. = 12 DETs',
          rets: 'Dados Básicos + Dados Comerciais + Dados Estoque = 3 RETs',
          complexity: 'Média (3 RETs, 12 DETs)'
        }
      ],
      countingRules: [
        'Conte apenas uma vez por aplicação',
        'Identifique subgrupos lógicos (RETs)',
        'Conte apenas DETs reconhecidos pelo usuário',
        'Não conte campos calculados ou derivados'
      ]
    },
    {
      type: 'EIF',
      name: 'External Interface File',
      icon: '🔗',
      color: 'bg-green-100 text-green-800',
      definition: 'Grupo logicamente relacionado de dados ou informações de controle identificáveis pelo usuário, referenciado pela aplicação mas mantido dentro da fronteira de outra aplicação.',
      characteristics: [
        'Mantido por outra aplicação',
        'Usado mas não modificado pela aplicação',
        'Deve ser um ILF na aplicação que o mantém',
        'Contado apenas na leitura/consulta'
      ],
      examples: [
        {
          name: 'CEP API (Correios)',
          description: 'Interface para consulta de endereços por CEP',
          dets: 'CEP, Logradouro, Bairro, Cidade, UF = 5 DETs',
          rets: 'Dados do Endereço = 1 RET',
          complexity: 'Baixa (1 RET, 5 DETs)'
        },
        {
          name: 'Base de Produtos Externos',
          description: 'Catálogo de produtos de fornecedores externos',
          dets: 'Código Fornecedor, Nome Produto, Preço, Disponibilidade, etc. = 8 DETs',
          rets: 'Dados Produto + Dados Fornecedor = 2 RETs',
          complexity: 'Baixa (2 RETs, 8 DETs)'
        }
      ],
      countingRules: [
        'Deve ser um ILF em outro sistema',
        'Conte apenas se for efetivamente usado',
        'Não conte se apenas "passa" pela aplicação',
        'Considera apenas dados acessados'
      ]
    },
    {
      type: 'EI',
      name: 'External Input',
      icon: '📝',
      color: 'bg-purple-100 text-purple-800',
      definition: 'Processo elementar que processa dados ou informações de controle que vêm de fora da fronteira da aplicação. O processo deve manter um ou mais ILFs e/ou alterar o comportamento do sistema.',
      characteristics: [
        'Mantém (adiciona/modifica/exclui) ILFs',
        'Processo elementar único',
        'Dados vêm de fora da fronteira',
        'Pode incluir validações e processamento'
      ],
      examples: [
        {
          name: 'Cadastrar Cliente',
          description: 'Tela para incluir novo cliente no sistema',
          dets: 'Nome, CPF, Endereço, Telefone, Email + botões = 6 DETs',
          ftrs: 'Arquivo Clientes + Arquivo Log = 2 FTRs',
          complexity: 'Baixa (2 FTRs, 6 DETs)'
        },
        {
          name: 'Atualizar Estoque',
          description: 'Processo de entrada/saída de produtos no estoque',
          dets: 'Produto, Quantidade, Tipo Movimento, Motivo, Data, Usuário = 6 DETs',
          ftrs: 'Produtos + Movimentações + Fornecedores = 3 FTRs',
          complexity: 'Alta (3 FTRs, 6 DETs)'
        },
        {
          name: 'Login no Sistema',
          description: 'Autenticação de usuário com validação',
          dets: 'Usuário, Senha, botão Login = 3 DETs',
          ftrs: 'Usuários = 1 FTR',
          complexity: 'Baixa (1 FTR, 3 DETs)'
        }
      ],
      countingRules: [
        'Deve manter pelo menos um ILF',
        'Conte validações como parte do processo',
        'Não conte confirmações simples',
        'Agrupe lógica relacionada em um EI'
      ]
    },
    {
      type: 'EO',
      name: 'External Output',
      icon: '📊',
      color: 'bg-orange-100 text-orange-800',
      definition: 'Processo elementar que envia dados ou informações de controle para fora da fronteira da aplicação. Inclui processamento adicional além da recuperação de dados.',
      characteristics: [
        'Inclui processamento de dados',
        'Pode conter cálculos, totalizações',
        'Apresenta dados derivados',
        'Saída formatada para o usuário'
      ],
      examples: [
        {
          name: 'Relatório de Vendas',
          description: 'Relatório com totalizações e gráficos de vendas por período',
          dets: 'Produto, Quantidade, Valor Total, % Participação, Gráfico = 5 DETs',
          ftrs: 'Vendas + Produtos = 2 FTRs',
          complexity: 'Baixa (2 FTRs, 5 DETs)'
        },
        {
          name: 'Fatura PDF',
          description: 'Geração de fatura em PDF com cálculos de impostos',
          dets: 'Cliente, Itens, Subtotal, Impostos, Total, etc. = 12 DETs',
          ftrs: 'Clientes + Produtos + Vendas + Impostos = 4 FTRs',
          complexity: 'Alta (4 FTRs, 12 DETs)'
        },
        {
          name: 'Dashboard Executivo',
          description: 'Painel com KPIs e indicadores calculados',
          dets: 'Total Vendas, Meta, % Atingimento, Gráfico Evolução = 4 DETs',
          ftrs: 'Vendas + Metas = 2 FTRs',
          complexity: 'Baixa (2 FTRs, 4 DETs)'
        }
      ],
      countingRules: [
        'Deve incluir processamento adicional',
        'Conte cálculos como indicador de EO',
        'Não conte listagens simples (são EQ)',
        'Considere formatação especial'
      ]
    },
    {
      type: 'EQ',
      name: 'External Inquiry',
      icon: '🔍',
      color: 'bg-cyan-100 text-cyan-800',
      definition: 'Processo elementar que envia dados ou informações de controle para fora da fronteira da aplicação. Recupera dados sem processamento adicional.',
      characteristics: [
        'Apenas recupera dados',
        'Não inclui cálculos ou processamento',
        'Apresenta dados como estão armazenados',
        'Consulta simples'
      ],
      examples: [
        {
          name: 'Consultar Cliente',
          description: 'Busca e exibição dos dados de um cliente específico',
          dets: 'CPF (entrada) + Nome, Endereço, Telefone (saída) = 4 DETs',
          ftrs: 'Clientes = 1 FTR',
          complexity: 'Baixa (1 FTR, 4 DETs)'
        },
        {
          name: 'Listar Produtos',
          description: 'Lista simples de produtos sem totalizações',
          dets: 'Filtro Categoria + Lista (Código, Nome, Preço) = 4 DETs',
          ftrs: 'Produtos = 1 FTR',
          complexity: 'Baixa (1 FTR, 4 DETs)'
        },
        {
          name: 'Histórico de Pedidos',
          description: 'Consulta histórica de pedidos do cliente',
          dets: 'Cliente + Data, Número, Status, Valor = 5 DETs',
          ftrs: 'Pedidos + Clientes = 2 FTRs',
          complexity: 'Baixa (2 FTRs, 5 DETs)'
        }
      ],
      countingRules: [
        'Não deve incluir cálculos',
        'Se houver processamento, é EO',
        'Conte entrada e saída de dados',
        'Agrupe consultas relacionadas'
      ]
    }
  ];

  const commonMistakes = [
    {
      title: 'Contar ILF/EIF múltiplas vezes',
      description: 'ILF e EIF devem ser contados apenas uma vez por aplicação, mesmo sendo usados em várias funcionalidades.',
      solution: 'O sistema controla automaticamente para evitar duplicações.'
    },
    {
      title: 'Confundir EO com EQ',
      description: 'Se há qualquer processamento (cálculo, totalização, formatação especial), é EO, não EQ.',
      solution: 'Identifique se existe processamento além da simples recuperação de dados.'
    },
    {
      title: 'Contar campos técnicos como DETs',
      description: 'IDs técnicos, timestamps automáticos e campos não visíveis ao usuário não são DETs.',
      solution: 'Conte apenas campos reconhecidos e utilizados pelo usuário.'
    },
    {
      title: 'Não identificar RETs corretamente',
      description: 'RETs são subgrupos lógicos de dados, não tabelas físicas do banco.',
      solution: 'Pense na perspectiva do usuário: quais agrupamentos lógicos ele reconhece?'
    }
  ];

  const faqData = [
    {
      category: 'Geral',
      questions: [
        {
          q: 'Como fazer backup dos meus dados?',
          a: 'O sistema realiza backup automático a cada 6 horas. Você pode exportar seus dados manualmente em Configurações > Exportar Dados.'
        },
        {
          q: 'Posso usar o sistema offline?',
          a: 'Não, o sistema requer conexão com internet para sincronização em tempo real entre os membros da equipe.'
        },
        {
          q: 'Quantos usuários posso adicionar?',
          a: 'Não há limite de usuários. O sistema suporta desde pequenas equipes até organizações com centenas de colaboradores.'
        }
      ]
    },
    {
      category: 'Gestão de Tarefas',
      questions: [
        {
          q: 'Como criar subtarefas?',
          a: 'Clique no botão "+" ao lado de qualquer tarefa e selecione "Adicionar Subtarefa". Subtarefas herdam as configurações da tarefa pai.'
        },
        {
          q: 'Posso mover tarefas entre grupos?',
          a: 'Sim, use drag & drop para mover tarefas entre diferentes grupos ou estados. As dependências serão mantidas automaticamente.'
        },
        {
          q: 'Como configurar notificações?',
          a: 'Acesse Configurações > Notificações para personalizar alertas por email, push e dentro do sistema.'
        }
      ]
    },
    {
      category: 'Pontos de Função',
      questions: [
        {
          q: 'O que são DETs e FTRs?',
          a: 'DETs (Data Element Types) são campos de dados únicos e não repetitivos reconhecidos pelo usuário. FTRs (File Type Referenced) são arquivos lógicos referenciados pelo processo. RETs (Record Element Types) são subgrupos lógicos de dados dentro de ILF/EIF.'
        },
        {
          q: 'Como diferenciar EO de EQ?',
          a: 'EO (External Output) inclui processamento adicional como cálculos, totalizações ou formatação especial. EQ (External Inquiry) apenas recupera e apresenta dados sem processamento.'
        },
        {
          q: 'Quando contar como EI vs EO?',
          a: 'EI (External Input) processa dados de entrada e mantém ILFs. EO gera saídas com processamento. Se o processo tanto recebe dados quanto gera saídas processadas, conte como EI + EO separados.'
        },
        {
          q: 'Como evitar contagem duplicada?',
          a: 'O sistema controla automaticamente ILF e EIF por projeto, alertando sobre possíveis duplicações durante o cadastro.'
        },
        {
          q: 'Posso alterar a produtividade depois?',
          a: 'Sim, alterações na produtividade recalculam automaticamente o esforço e custo de todas as funcionalidades associadas.'
        },
        {
          q: 'Como contar telas com múltiplas funções?',
          a: 'Se uma tela executa funções distintas (ex: consultar E alterar), conte como processos separados (EQ + EI). Se são etapas de um mesmo processo, conte como um único EI/EO/EQ.'
        }
      ]
    }
  ];

  const glossaryTerms = [
    {
      term: 'UFP',
      definition: 'Unadjusted Function Points - Pontos de função não ajustados, medida base da metodologia IFPUG para dimensionar software.',
      category: 'IFPUG'
    },
    {
      term: 'DET',
      definition: 'Data Element Type - Campo de dado único, não repetitivo e reconhecido pelo usuário que cruza a fronteira da aplicação.',
      category: 'IFPUG'
    },
    {
      term: 'FTR',
      definition: 'File Type Referenced - Arquivo lógico referenciado por um processo elementar (EI, EO, EQ).',
      category: 'IFPUG'
    },
    {
      term: 'RET',
      definition: 'Record Element Type - Subgrupo lógico de dados dentro de um ILF ou EIF, reconhecido pelo usuário.',
      category: 'IFPUG'
    },
    {
      term: 'ILF',
      definition: 'Internal Logical File - Arquivo lógico interno mantido pelo sistema em desenvolvimento.',
      category: 'IFPUG'
    },
    {
      term: 'EIF',
      definition: 'External Interface File - Arquivo de interface externa de outro sistema.',
      category: 'IFPUG'
    },
    {
      term: 'EI',
      definition: 'External Input - Processo elementar que mantém ILFs através de dados vindos de fora da aplicação.',
      category: 'IFPUG'
    },
    {
      term: 'EO',
      definition: 'External Output - Processo elementar que envia dados para fora da aplicação com processamento adicional.',
      category: 'IFPUG'
    },
    {
      term: 'EQ',
      definition: 'External Inquiry - Processo elementar que envia dados para fora da aplicação sem processamento adicional.',
      category: 'IFPUG'
    },
    {
      term: 'Fronteira da Aplicação',
      definition: 'Limite conceitual entre a aplicação sendo medida e o usuário ou outras aplicações que interagem com ela.',
      category: 'IFPUG'
    },
    {
      term: 'Processo Elementar',
      definition: 'Menor unidade de atividade significativa para o usuário final. Deve ser completa, auto-contida e deixar o negócio em estado consistente.',
      category: 'IFPUG'
    },
    {
      term: 'Sprint',
      definition: 'Período de tempo fixo (1-4 semanas) para completar um conjunto específico de tarefas.',
      category: 'Metodologia'
    },
    {
      term: 'Kanban',
      definition: 'Método visual para gerenciar trabalho conforme ele se move através de um processo.',
      category: 'Metodologia'
    },
    {
      term: 'Backlog',
      definition: 'Lista priorizada de funcionalidades, melhorias e correções a serem implementadas.',
      category: 'Metodologia'
    }
  ];

  const filteredGlossary = glossaryTerms.filter(item =>
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:items-center md:justify-between">
        <div className="min-w-0">
          <h1 className="text-xl md:text-2xl flex items-center gap-3">
            <BookOpen className="h-6 w-6" />
            Central de Ajuda
          </h1>
          <p className="text-muted-foreground text-sm">
            Documentação completa, tutoriais e guias para dominar o sistema
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar na documentação..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeSection} onValueChange={setActiveSection}>
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          <TabsTrigger value="getting-started">Início Rápido</TabsTrigger>
          <TabsTrigger value="tasks">Gestão de Tarefas</TabsTrigger>
          <TabsTrigger value="function-points">Pontos de Função</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
          <TabsTrigger value="glossary">Glossário</TabsTrigger>
        </TabsList>

        {/* Getting Started */}
        <TabsContent value="getting-started" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Comece Agora em 4 Passos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickStartCards.map((card, index) => (
                  <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <card.icon className="h-5 w-5 text-primary" />
                        </div>
                        <Badge variant="outline">{card.duration}</Badge>
                      </div>
                      <h4 className="font-medium mb-2">{card.title}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{card.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{card.steps} passos</span>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="h-5 w-5" />
                  Visão Geral do Sistema
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium">Dashboard Inteligente</div>
                      <div className="text-sm text-muted-foreground">
                        Visão consolidada de todas as atividades, métricas e indicadores em tempo real
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium">Gestão de Tarefas</div>
                      <div className="text-sm text-muted-foreground">
                        Sistema completo estilo Monday.com com Kanban, cronogramas e dependências
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium">Pontos de Função IFPUG</div>
                      <div className="text-sm text-muted-foreground">
                        Metodologia oficial para estimar esforço e custo de desenvolvimento
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium">Relatórios Avançados</div>
                      <div className="text-sm text-muted-foreground">
                        Business Intelligence com dashboards interativos e exportação de dados
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  Dicas de Produtividade
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2 mb-1">
                      <Star className="h-4 w-4 text-blue-600" />
                      <span className="font-medium text-blue-800">Atalhos de Teclado</span>
                    </div>
                    <p className="text-sm text-blue-700">
                      Use Ctrl+N para criar tarefas rapidamente e Tab para navegar entre campos
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2 mb-1">
                      <Target className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-green-800">Templates</span>
                    </div>
                    <p className="text-sm text-green-700">
                      Crie templates de tarefas para padronizar processos recorrentes da equipe
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-2 mb-1">
                      <BarChart3 className="h-4 w-4 text-purple-600" />
                      <span className="font-medium text-purple-800">Automações</span>
                    </div>
                    <p className="text-sm text-purple-700">
                      Configure regras automáticas para status, atribuições e notificações
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tasks Guide */}
        <TabsContent value="tasks" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Guia Completo de Gestão de Tarefas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-sm flex items-center justify-center">1</span>
                    Criando sua Primeira Tarefa
                  </h3>
                  <div className="space-y-2 ml-8">
                    <p className="text-sm text-muted-foreground">
                      Clique no botão "Nova Tarefa" no canto superior direito ou use o atalho Ctrl+N
                    </p>
                    <div className="p-3 bg-muted rounded-lg">
                      <code className="text-sm">Dashboard → Gestão de Tarefas → + Nova Tarefa</code>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 text-sm flex items-center justify-center">2</span>
                    Organizando em Grupos
                  </h3>
                  <div className="space-y-2 ml-8">
                    <p className="text-sm text-muted-foreground">
                      Organize tarefas por projeto, departamento ou qualquer critério que faça sentido para sua equipe
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• <strong>Por Projeto:</strong> "Website Novo", "App Mobile", "Sistema Interno"</li>
                      <li>• <strong>Por Departamento:</strong> "Desenvolvimento", "Design", "Marketing"</li>
                      <li>• <strong>Por Sprint:</strong> "Sprint 1", "Sprint 2", "Backlog"</li>
                    </ul>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 text-sm flex items-center justify-center">3</span>
                    Configurando Colunas
                  </h3>
                  <div className="space-y-2 ml-8">
                    <p className="text-sm text-muted-foreground">
                      Personalize as colunas para capturar as informações essenciais do seu workflow
                    </p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <strong>Colunas Básicas:</strong>
                        <ul className="text-muted-foreground mt-1">
                          <li>• Status</li>
                          <li>• Responsável</li>
                          <li>• Prioridade</li>
                          <li>• Data de Entrega</li>
                        </ul>
                      </div>
                      <div>
                        <strong>Colunas Avançadas:</strong>
                        <ul className="text-muted-foreground mt-1">
                          <li>• Estimativa de Horas</li>
                          <li>• Progresso (%)</li>
                          <li>• Tags/Labels</li>
                          <li>• Orçamento</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 text-sm flex items-center justify-center">4</span>
                    Colaboração em Equipe
                  </h3>
                  <div className="space-y-2 ml-8">
                    <p className="text-sm text-muted-foreground">
                      Mantenha toda a equipe sincronizada com comentários, menções e notificações
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        Use <code>@nome</code> para mencionar colegas nos comentários
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        Anexe arquivos arrastando e soltando na tarefa
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                        Configure notificações para mudanças importantes
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5" />
                  Atalhos Úteis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Nova Tarefa</span>
                      <Badge variant="outline">Ctrl + N</Badge>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Buscar</span>
                      <Badge variant="outline">Ctrl + F</Badge>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Salvar</span>
                      <Badge variant="outline">Ctrl + S</Badge>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Duplicar Tarefa</span>
                      <Badge variant="outline">Ctrl + D</Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3">Views Disponíveis</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded border-2 border-blue-500"></div>
                      <span className="text-sm">Kanban Board</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded border-2 border-green-500"></div>
                      <span className="text-sm">Lista de Tarefas</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded border-2 border-purple-500"></div>
                      <span className="text-sm">Cronograma</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded border-2 border-orange-500"></div>
                      <span className="text-sm">Calendário</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Function Points Guide - SIGNIFICANTLY EXPANDED */}
        <TabsContent value="function-points" className="space-y-6">
          {/* Introduction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Introdução aos Pontos de Função IFPUG
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">O que são Pontos de Função?</h4>
                  <p className="text-sm text-muted-foreground">
                    Pontos de Função é uma metodologia padronizada internacional para medir o tamanho funcional 
                    de software do ponto de vista do usuário, independente da tecnologia utilizada. Desenvolvida 
                    pelo <strong>IFPUG (International Function Point Users Group)</strong>, é amplamente 
                    utilizada para estimar esforço, custo e produtividade no desenvolvimento de software.
                  </p>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3">Princípios Fundamentais</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <div>
                          <div className="font-medium text-sm">Perspectiva do Usuário</div>
                          <div className="text-xs text-muted-foreground">
                            Mede funcionalidades que o usuário reconhece e utiliza
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                        <div>
                          <div className="font-medium text-sm">Independência Tecnológica</div>
                          <div className="text-xs text-muted-foreground">
                            Não depende da linguagem ou plataforma utilizada
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                        <div>
                          <div className="font-medium text-sm">Padronização</div>
                          <div className="text-xs text-muted-foreground">
                            Metodologia oficial reconhecida mundialmente
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                        <div>
                          <div className="font-medium text-sm">Repetibilidade</div>
                          <div className="text-xs text-muted-foreground">
                            Diferentes contadores chegam ao mesmo resultado
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Function Types Detailed */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Tipos de Função IFPUG Detalhados</h3>
              <Badge variant="outline">5 Tipos Oficiais</Badge>
            </div>

            {functionTypeDetails.map((funcType, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="text-2xl">{funcType.icon}</span>
                    <div>
                      <Badge className={funcType.color}>{funcType.type}</Badge>
                      <div className="font-medium">{funcType.name}</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Definition */}
                  <div>
                    <h4 className="font-medium mb-2">Definição IFPUG</h4>
                    <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg italic">
                      "{funcType.definition}"
                    </p>
                  </div>

                  {/* Characteristics */}
                  <div>
                    <h4 className="font-medium mb-3">Características</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {funcType.characteristics.map((char, charIndex) => (
                        <div key={charIndex} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{char}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Examples */}
                  <div>
                    <h4 className="font-medium mb-3">Exemplos Práticos</h4>
                    <div className="space-y-4">
                      {funcType.examples.map((example, exampleIndex) => (
                        <div key={exampleIndex} className="border rounded-lg p-4 bg-muted/30">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="font-medium text-sm">{example.name}</div>
                            <Badge variant="outline" className="text-xs">{example.complexity}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">{example.description}</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            <div>
                              <span className="font-medium">DETs:</span>
                              <div className="text-muted-foreground">{example.dets}</div>
                            </div>
                            <div>
                              <span className="font-medium">
                                {funcType.type === 'ILF' || funcType.type === 'EIF' ? 'RETs:' : 'FTRs:'}
                              </span>
                              <div className="text-muted-foreground">
                                {funcType.type === 'ILF' || funcType.type === 'EIF' ? example.rets : example.rets}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Counting Rules */}
                  <div>
                    <h4 className="font-medium mb-3">Regras de Contagem</h4>
                    <div className="space-y-2">
                      {funcType.countingRules.map((rule, ruleIndex) => (
                        <div key={ruleIndex} className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">{rule}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Complexity Matrix */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Matriz de Complexidade IFPUG Oficial
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  A complexidade é determinada pela combinação de DETs e FTRs/RETs segundo a matriz oficial IFPUG:
                </p>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-muted">
                        <th className="border border-gray-300 p-3 text-left">Tipo</th>
                        <th className="border border-gray-300 p-3 text-center">Baixa</th>
                        <th className="border border-gray-300 p-3 text-center">Média</th>
                        <th className="border border-gray-300 p-3 text-center">Alta</th>
                        <th className="border border-gray-300 p-3 text-center">Critérios</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 p-3 font-medium">
                          <Badge className="bg-blue-100 text-blue-800">ILF</Badge>
                        </td>
                        <td className="border border-gray-300 p-3 text-center">7 UFP</td>
                        <td className="border border-gray-300 p-3 text-center">10 UFP</td>
                        <td className="border border-gray-300 p-3 text-center">15 UFP</td>
                        <td className="border border-gray-300 p-3 text-xs">
                          <div>Baixa: 1 RET, 1-19 DETs</div>
                          <div>Média: 2-5 RETs, 1-50 DETs</div>
                          <div>Alta: 6+ RETs ou 51+ DETs</div>
                        </td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-gray-300 p-3 font-medium">
                          <Badge className="bg-green-100 text-green-800">EIF</Badge>
                        </td>
                        <td className="border border-gray-300 p-3 text-center">5 UFP</td>
                        <td className="border border-gray-300 p-3 text-center">7 UFP</td>
                        <td className="border border-gray-300 p-3 text-center">10 UFP</td>
                        <td className="border border-gray-300 p-3 text-xs">
                          <div>Baixa: 1 RET, 1-19 DETs</div>
                          <div>Média: 2-5 RETs, 1-50 DETs</div>
                          <div>Alta: 6+ RETs ou 51+ DETs</div>
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-3 font-medium">
                          <Badge className="bg-purple-100 text-purple-800">EI</Badge>
                        </td>
                        <td className="border border-gray-300 p-3 text-center">3 UFP</td>
                        <td className="border border-gray-300 p-3 text-center">4 UFP</td>
                        <td className="border border-gray-300 p-3 text-center">6 UFP</td>
                        <td className="border border-gray-300 p-3 text-xs">
                          <div>Baixa: 0-1 FTR, 1-4 DETs</div>
                          <div>Média: 0-2 FTRs, 5-15 DETs</div>
                          <div>Alta: 3+ FTRs ou 16+ DETs</div>
                        </td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-gray-300 p-3 font-medium">
                          <Badge className="bg-orange-100 text-orange-800">EO</Badge>
                        </td>
                        <td className="border border-gray-300 p-3 text-center">4 UFP</td>
                        <td className="border border-gray-300 p-3 text-center">5 UFP</td>
                        <td className="border border-gray-300 p-3 text-center">7 UFP</td>
                        <td className="border border-gray-300 p-3 text-xs">
                          <div>Baixa: 0-1 FTR, 1-5 DETs</div>
                          <div>Média: 2-3 FTRs, 6-19 DETs</div>
                          <div>Alta: 4+ FTRs ou 20+ DETs</div>
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-3 font-medium">
                          <Badge className="bg-cyan-100 text-cyan-800">EQ</Badge>
                        </td>
                        <td className="border border-gray-300 p-3 text-center">3 UFP</td>
                        <td className="border border-gray-300 p-3 text-center">4 UFP</td>
                        <td className="border border-gray-300 p-3 text-center">6 UFP</td>
                        <td className="border border-gray-300 p-3 text-xs">
                          <div>Baixa: 0-1 FTR, 1-5 DETs</div>
                          <div>Média: 2-3 FTRs, 6-19 DETs</div>
                          <div>Alta: 4+ FTRs ou 20+ DETs</div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Common Mistakes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Erros Comuns e Como Evitar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {commonMistakes.map((mistake, index) => (
                  <div key={index} className="border border-yellow-200 rounded-lg p-4 bg-yellow-50">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <div className="space-y-2">
                        <div className="font-medium text-yellow-800">{mistake.title}</div>
                        <div className="text-sm text-yellow-700">{mistake.description}</div>
                        <div className="text-sm">
                          <span className="font-medium text-green-800">Solução: </span>
                          <span className="text-green-700">{mistake.solution}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Process Steps */}
          <Card>
            <CardHeader>
              <CardTitle>Processo de Contagem Passo a Passo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 text-sm font-medium flex items-center justify-center flex-shrink-0">1</div>
                  <div>
                    <div className="font-medium mb-2">Determinar Fronteira da Aplicação</div>
                    <div className="text-sm text-muted-foreground mb-2">
                      Defina claramente o que está dentro e fora do escopo da aplicação sendo medida.
                    </div>
                    <div className="text-xs bg-blue-50 p-2 rounded border border-blue-200">
                      <strong>Dica:</strong> A fronteira separa a aplicação do usuário e de outras aplicações.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 text-sm font-medium flex items-center justify-center flex-shrink-0">2</div>
                  <div>
                    <div className="font-medium mb-2">Identificar ILFs e EIFs</div>
                    <div className="text-sm text-muted-foreground mb-2">
                      Identifique todos os grupos lógicos de dados mantidos (ILF) ou referenciados (EIF).
                    </div>
                    <div className="text-xs bg-green-50 p-2 rounded border border-green-200">
                      <strong>Dica:</strong> Pense nos dados que o usuário reconhece, não nas tabelas técnicas.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 text-sm font-medium flex items-center justify-center flex-shrink-0">3</div>
                  <div>
                    <div className="font-medium mb-2">Identificar Processos Elementares</div>
                    <div className="text-sm text-muted-foreground mb-2">
                      Identifique cada processo elementar e classifique como EI, EO ou EQ.
                    </div>
                    <div className="text-xs bg-purple-50 p-2 rounded border border-purple-200">
                      <strong>Dica:</strong> Um processo elementar deve ser completo, auto-contido e deixar o negócio consistente.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 text-sm font-medium flex items-center justify-center flex-shrink-0">4</div>
                  <div>
                    <div className="font-medium mb-2">Contar DETs e FTRs/RETs</div>
                    <div className="text-sm text-muted-foreground mb-2">
                      Para cada função, conte os DETs e FTRs/RETs segundo as regras IFPUG.
                    </div>
                    <div className="text-xs bg-orange-50 p-2 rounded border border-orange-200">
                      <strong>Dica:</strong> Conte apenas elementos reconhecidos e utilizados pelo usuário.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 text-sm font-medium flex items-center justify-center flex-shrink-0">5</div>
                  <div>
                    <div className="font-medium mb-2">Determinar Complexidade e UFP</div>
                    <div className="text-sm text-muted-foreground mb-2">
                      Use a matriz IFPUG para determinar complexidade e atribuir UFP.
                    </div>
                    <div className="text-xs bg-red-50 p-2 rounded border border-red-200">
                      <strong>Dica:</strong> O sistema calcula automaticamente baseado nos DETs/FTRs informados.
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* FAQ */}
        <TabsContent value="faq" className="space-y-6">
          <div className="space-y-6">
            {faqData.map((section, sectionIndex) => (
              <Card key={sectionIndex}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <HelpCircle className="h-5 w-5" />
                    {section.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {section.questions.map((faq, faqIndex) => (
                    <div key={faqIndex} className="space-y-2">
                      <div className="font-medium flex items-start gap-2">
                        <span className="text-primary mt-1">Q:</span>
                        {faq.q}
                      </div>
                      <div className="text-sm text-muted-foreground ml-4 pl-2 border-l-2 border-muted">
                        <span className="font-medium">R:</span> {faq.a}
                      </div>
                      {faqIndex < section.questions.length - 1 && <Separator />}
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Glossary */}
        <TabsContent value="glossary" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Glossário Técnico
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredGlossary.map((item, index) => (
                  <Card key={index} className="p-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{item.term}</h4>
                        <Badge variant="outline" className="text-xs">
                          {item.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {item.definition}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
              
              {filteredGlossary.length === 0 && searchTerm && (
                <div className="text-center py-8">
                  <Search className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">
                    Nenhum termo encontrado para "{searchTerm}"
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Contact Support */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="font-medium mb-1">Precisa de mais ajuda?</h3>
              <p className="text-sm text-muted-foreground">
                Nossa equipe de suporte está pronta para ajudar você
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <ExternalLink className="h-4 w-4 mr-2" />
                Suporte Técnico
              </Button>
              <Button size="sm">
                <Download className="h-4 w-4 mr-2" />
                Manual PDF
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DocumentationWiki;