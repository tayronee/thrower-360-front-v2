import { BoardColumn, BoardGroup, BoardItem, BoardView, Automation, UserPermissions, GroupColor } from './types';

// Predefined colors for groups
export const groupColors: GroupColor[] = [
  { name: 'Verde', value: '#00C875', light: '#E6FFF4' },
  { name: 'Azul', value: '#0086C0', light: '#E6F6FF' },
  { name: 'Laranja', value: '#FDAB3D', light: '#FFF4E6' },
  { name: 'Vermelho', value: '#E2445C', light: '#FFE6EA' },
  { name: 'Roxo', value: '#A25DDC', light: '#F4E6FF' },
  { name: 'Rosa', value: '#FF158A', light: '#FFE6F2' },
  { name: 'Amarelo', value: '#FFCB00', light: '#FFFCE6' },
  { name: 'Cinza', value: '#C4C4C4', light: '#F5F5F5' },
  { name: 'Marrom', value: '#BB7711', light: '#F9F2E6' },
  { name: 'Turquesa', value: '#00D2D2', light: '#E6FFFE' }
];

// Mock Data with enhanced groups
export const initialColumns: BoardColumn[] = [
  { id: 'name', name: 'Item', type: 'text', width: 250, config: {}, hidden: false, permissions: 'edit', position: 0 },
  { id: 'status', name: 'Status', type: 'status', width: 130, config: {
    options: [
      { label: 'Não Iniciado', color: '#C4C4C4', id: 'not-started' },
      { label: 'Em Progresso', color: '#FDAB3D', id: 'working' },
      { label: 'Concluído', color: '#00C875', id: 'done' },
      { label: 'Bloqueado', color: '#E2445C', id: 'stuck' }
    ]
  }, hidden: false, permissions: 'edit', position: 1 },
  { id: 'person', name: 'Responsável', type: 'person', width: 140, config: {}, hidden: false, permissions: 'edit', position: 2 },
  { id: 'date', name: 'Data de Entrega', type: 'date', width: 130, config: {}, hidden: false, permissions: 'edit', position: 3 },
  { id: 'priority', name: 'Prioridade', type: 'dropdown', width: 110, config: {
    options: ['Alta', 'Média', 'Baixa']
  }, hidden: false, permissions: 'edit', position: 4 },
  { id: 'progress', name: 'Progresso', type: 'number', width: 110, config: { format: 'percentage' }, hidden: false, permissions: 'edit', position: 5 }
];

export const initialGroups: BoardGroup[] = [
  { 
    id: 'backlog', 
    name: '📋 Backlog', 
    color: '#C4C4C4', 
    collapsed: false, 
    position: 0,
    description: 'Itens aguardando para serem iniciados',
    itemCount: 0
  },
  { 
    id: 'sprint1', 
    name: '🚀 Sprint 1 - Janeiro', 
    color: '#0086C0', 
    collapsed: false, 
    position: 1,
    description: 'Sprint atual em desenvolvimento',
    itemCount: 0
  },
  { 
    id: 'in-progress', 
    name: '⚡ Em Desenvolvimento', 
    color: '#FDAB3D', 
    collapsed: false, 
    position: 2,
    description: 'Tarefas em andamento pela equipe',
    itemCount: 0
  },
  { 
    id: 'review', 
    name: '👀 Em Revisão', 
    color: '#A25DDC', 
    collapsed: false, 
    position: 3,
    description: 'Itens aguardando review e aprovação',
    itemCount: 0
  },
  { 
    id: 'done', 
    name: '✅ Concluído', 
    color: '#00C875', 
    collapsed: false, 
    position: 4,
    description: 'Tarefas finalizadas e entregues',
    itemCount: 0
  }
];

export const initialItems: BoardItem[] = [
  {
    id: 'item1',
    groupId: 'backlog',
    name: 'Implementar sistema de autenticação OAuth 2.0',
    position: 0,
    expanded: false,
    selected: false,
    archived: false,
    data: {
      status: 'not-started',
      person: 'João Silva',
      date: '2024-02-15',
      priority: 'Alta',
      progress: 0
    },
    subitems: [
      { id: 'sub1', parentId: 'item1', name: 'Configurar JWT tokens', position: 0, data: { status: 'not-started', person: 'João Silva' }, selected: false },
      { id: 'sub2', parentId: 'item1', name: 'Implementar middleware de autenticação', position: 1, data: { status: 'not-started', person: 'Maria Santos' }, selected: false },
      { id: 'sub3', parentId: 'item1', name: 'Criar telas de login/logout', position: 2, data: { status: 'not-started', person: 'Carlos Oliveira' }, selected: false }
    ],
    comments: [],
    attachments: [],
    updates: []
  },
  {
    id: 'item2',
    groupId: 'backlog',
    name: 'Design da interface principal do dashboard',
    position: 1,
    expanded: false,
    selected: false,
    archived: false,
    data: {
      status: 'not-started',
      person: 'Maria Santos',
      date: '2024-02-10',
      priority: 'Média',
      progress: 0
    },
    subitems: [
      { id: 'sub4', parentId: 'item2', name: 'Wireframes das telas principais', position: 0, data: { status: 'not-started', person: 'Maria Santos' }, selected: false },
      { id: 'sub5', parentId: 'item2', name: 'Protótipo navegável', position: 1, data: { status: 'not-started', person: 'Ana Silva' }, selected: false }
    ],
    comments: [],
    attachments: [],
    updates: []
  },
  {
    id: 'item3',
    groupId: 'sprint1',
    name: 'Configurar estrutura do banco de dados',
    position: 0,
    expanded: true,
    selected: false,
    archived: false,
    data: {
      status: 'working',
      person: 'Carlos Oliveira',
      date: '2024-02-08',
      priority: 'Alta',
      progress: 75
    },
    subitems: [
      { id: 'sub6', parentId: 'item3', name: 'Modelagem das tabelas principais', position: 0, data: { status: 'done', person: 'Carlos Oliveira' }, selected: false },
      { id: 'sub7', parentId: 'item3', name: 'Scripts de migração', position: 1, data: { status: 'working', person: 'Carlos Oliveira' }, selected: false }
    ],
    comments: [],
    attachments: [],
    updates: []
  },
  {
    id: 'item4',
    groupId: 'in-progress',
    name: 'Implementar API REST para gestão de usuários',
    position: 0,
    expanded: false,
    selected: false,
    archived: false,
    data: {
      status: 'working',
      person: 'Pedro Costa',
      date: '2024-02-12',
      priority: 'Alta',
      progress: 60
    },
    subitems: [],
    comments: [],
    attachments: [],
    updates: []
  },
  {
    id: 'item5',
    groupId: 'review',
    name: 'Testes unitários do módulo de autenticação',
    position: 0,
    expanded: false,
    selected: false,
    archived: false,
    data: {
      status: 'working',
      person: 'Ana Silva',
      date: '2024-02-07',
      priority: 'Média',
      progress: 90
    },
    subitems: [],
    comments: [],
    attachments: [],
    updates: []
  },
  {
    id: 'item6',
    groupId: 'done',
    name: 'Documentação inicial do projeto e arquitetura',
    position: 0,
    expanded: false,
    selected: false,
    archived: false,
    data: {
      status: 'done',
      person: 'Ana Silva',
      date: '2024-02-05',
      priority: 'Baixa',
      progress: 100
    },
    subitems: [],
    comments: [],
    attachments: [],
    updates: []
  }
];

export const initialViews: BoardView[] = [
  { id: 'main', name: 'Tabela Principal', type: 'table', filters: [], sorts: [], hiddenColumns: [], hiddenGroups: [], config: {} },
  { id: 'kanban', name: 'Kanban por Status', type: 'kanban', filters: [], sorts: [], hiddenColumns: [], hiddenGroups: [], config: { groupBy: 'status' } },
  { id: 'calendar', name: 'Calendário', type: 'calendar', filters: [], sorts: [], hiddenColumns: [], hiddenGroups: [], config: { dateColumn: 'date' } },
  { id: 'timeline', name: 'Timeline do Projeto', type: 'timeline', filters: [], sorts: [], hiddenColumns: [], hiddenGroups: [], config: {} }
];

export const initialAutomations: Automation[] = [
  {
    id: 'auto1',
    name: 'Mover para Concluído quando progresso = 100%',
    trigger: { type: 'column_change', column: 'progress' },
    conditions: [{ column: 'progress', operator: 'equals', value: 100 }],
    actions: [
      { type: 'change_column_value', column: 'status', value: 'done' }, 
      { type: 'move_to_group', group: 'done' },
      { type: 'notify_person', message: 'Tarefa concluída!' }
    ],
    active: true
  },
  {
    id: 'auto2',
    name: 'Alterar status ao entrar no grupo Em Desenvolvimento',
    trigger: { type: 'group_change', group: 'in-progress' },
    conditions: [],
    actions: [
      { type: 'change_column_value', column: 'status', value: 'working' }
    ],
    active: true
  }
];

// User permissions (in a real app, this would come from auth/API)
export const currentUserPermissions: UserPermissions = {
  canEditBoard: true,
  canMoveItems: true,
  canMoveColumns: true,
  canEditItems: true
};

// Column Types for Add Column Modal
export const columnTypes = [
  { id: 'text', name: 'Texto', description: 'Campo de texto livre' },
  { id: 'number', name: 'Número', description: 'Valores numéricos' },
  { id: 'status', name: 'Status', description: 'Rótulos coloridos' },
  { id: 'person', name: 'Pessoa', description: 'Responsável pela tarefa' },
  { id: 'date', name: 'Data', description: 'Data específica' },
  { id: 'timeline', name: 'Timeline', description: 'Período início/fim' },
  { id: 'dropdown', name: 'Dropdown', description: 'Lista de opções' },
  { id: 'formula', name: 'Fórmula', description: 'Cálculos automáticos' }
];

// Trigger Types for Automation Modal
export const triggerTypes = [
  { id: 'column_change', name: 'Quando uma coluna mudar' },
  { id: 'group_change', name: 'Quando item mudar de grupo' },
  { id: 'item_created', name: 'Quando um item for criado' },
  { id: 'date_arrives', name: 'Quando uma data chegar' },
  { id: 'recurring', name: 'Recorrente (diário/semanal)' }
];