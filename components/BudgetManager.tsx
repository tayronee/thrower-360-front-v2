import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  FileText, Plus, Search, Filter, Edit, Eye, MoreHorizontal,
  Calendar, DollarSign, Building2, User, Clock, CheckCircle,
  XCircle, MessageSquare, AlertTriangle, TrendingUp, ArrowUpCircle,
  ArrowDownCircle, Handshake, Save, Download, Upload, Send
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

// Mock data para orçamentos
const mockBudgets = [
  {
    id: 1,
    numero: 'ORC-2024-001',
    empresa: {
      id: 1,
      nome: 'Tech Solutions Ltda',
      cnpj: '12.345.678/0001-90'
    },
    titulo: 'Sistema de Gestão Financeira',
    descricao: 'Desenvolvimento de sistema completo para gestão financeira empresarial com integração bancária.',
    valor: 150000,
    moeda: 'BRL',
    validade: '2024-02-28',
    status: 'Pendente',
    prioridade: 'Alta',
    responsavel: 'João Silva',
    dataCriacao: '2024-01-15',
    dataUltimaAtualizacao: '2024-01-15',
    anexos: [
      { nome: 'proposta_tecnica.pdf', tamanho: '2.1 MB' },
      { nome: 'cronograma.xlsx', tamanho: '842 KB' }
    ],
    historico: [
      {
        id: 1,
        data: '2024-01-15',
        usuario: 'João Silva',
        acao: 'Criou',
        detalhes: 'Orçamento criado e enviado para análise'
      }
    ],
    comentarios: []
  },
  {
    id: 2,
    numero: 'ORC-2024-002',
    empresa: {
      id: 2,
      nome: 'Indústrias Metalúrgicas SA',
      cnpj: '98.765.432/0001-01'
    },
    titulo: 'Sistema de Controle de Produção',
    descricao: 'Modernização do sistema de controle de produção com IoT e dashboards em tempo real.',
    valor: 280000,
    moeda: 'BRL',
    validade: '2024-03-15',
    status: 'Aprovado',
    prioridade: 'Média',
    responsavel: 'Maria Santos',
    dataCriacao: '2024-01-10',
    dataUltimaAtualizacao: '2024-01-20',
    anexos: [
      { nome: 'especificacao_tecnica.pdf', tamanho: '3.8 MB' }
    ],
    historico: [
      {
        id: 1,
        data: '2024-01-10',
        usuario: 'Maria Santos',
        acao: 'Criou',
        detalhes: 'Orçamento criado e enviado para análise'
      },
      {
        id: 2,
        data: '2024-01-18',
        usuario: 'Roberto Santos',
        acao: 'Comentou',
        detalhes: 'Solicitou ajustes no cronograma de entrega'
      },
      {
        id: 3,
        data: '2024-01-20',
        usuario: 'Roberto Santos',
        acao: 'Aprovou',
        detalhes: 'Orçamento aprovado após ajustes'
      }
    ],
    comentarios: [
      {
        id: 1,
        data: '2024-01-18',
        usuario: 'Roberto Santos',
        comentario: 'Gostaríamos de antecipar a entrega em 2 semanas se possível.'
      }
    ]
  },
  {
    id: 3,
    numero: 'ORC-2024-003',
    empresa: {
      id: 3,
      nome: 'Comércio Digital ME',
      cnpj: '11.222.333/0001-44'
    },
    titulo: 'E-commerce Marketplace',
    descricao: 'Desenvolvimento de plataforma de marketplace para vendedores terceirizados.',
    valor: 95000,
    moeda: 'BRL',
    validade: '2024-02-10',
    status: 'Em Negociação',
    prioridade: 'Alta',
    responsavel: 'Carlos Oliveira',
    dataCriacao: '2024-01-12',
    dataUltimaAtualizacao: '2024-01-22',
    anexos: [],
    historico: [
      {
        id: 1,
        data: '2024-01-12',
        usuario: 'Carlos Oliveira',
        acao: 'Criou',
        detalhes: 'Orçamento criado e enviado para análise'
      },
      {
        id: 2,
        data: '2024-01-20',
        usuario: 'Julia Apple',
        acao: 'Negociou',
        detalhes: 'Solicitou desconto de 15% no valor total'
      }
    ],
    comentarios: [
      {
        id: 1,
        data: '2024-01-20',
        usuario: 'Julia Apple',
        comentario: 'O valor está acima do nosso orçamento. Seria possível um desconto?'
      }
    ]
  },
  {
    id: 4,
    numero: 'ORC-2024-004',
    empresa: {
      id: 1,
      nome: 'Tech Solutions Ltda',
      cnpj: '12.345.678/0001-90'
    },
    titulo: 'Sistema de RH',
    descricao: 'Módulo complementar para gestão de recursos humanos.',
    valor: 75000,
    moeda: 'BRL',
    validade: '2024-01-25',
    status: 'Rejeitado',
    prioridade: 'Baixa',
    responsavel: 'Ana Silva',
    dataCriacao: '2024-01-08',
    dataUltimaAtualizacao: '2024-01-19',
    anexos: [],
    historico: [
      {
        id: 1,
        data: '2024-01-08',
        usuario: 'Ana Silva',
        acao: 'Criou',
        detalhes: 'Orçamento criado e enviado para análise'
      },
      {
        id: 2,
        data: '2024-01-19',
        usuario: 'Fernanda Silva',
        acao: 'Rejeitou',
        detalhes: 'Orçamento rejeitado - fora do escopo atual'
      }
    ],
    comentarios: [
      {
        id: 1,
        data: '2024-01-19',
        usuario: 'Fernanda Silva',
        comentario: 'Por enquanto vamos focar no sistema principal. Podemos reavaliar este módulo no futuro.'
      }
    ]
  }
];

const BudgetManager = () => {
  const [budgets, setBudgets] = useState(mockBudgets);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [actionComment, setActionComment] = useState('');

  // Filtros
  const filteredBudgets = budgets.filter(budget => {
    const matchSearch = budget.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       budget.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       budget.empresa.nome.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = selectedStatus === 'all' || budget.status === selectedStatus;
    const matchPriority = selectedPriority === 'all' || budget.prioridade === selectedPriority;
    
    return matchSearch && matchStatus && matchPriority;
  });

  // Stats para dashboard
  const stats = [
    {
      label: 'Total de Orçamentos',
      value: budgets.length.toString(),
      icon: FileText,
      color: 'text-blue-600'
    },
    {
      label: 'Pendentes',
      value: budgets.filter(b => b.status === 'Pendente').length.toString(),
      icon: Clock,
      color: 'text-yellow-600'
    },
    {
      label: 'Aprovados',
      value: budgets.filter(b => b.status === 'Aprovado').length.toString(),
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      label: 'Valor Total',
      value: `R$ ${budgets.filter(b => b.status === 'Aprovado').reduce((acc, b) => acc + b.valor, 0).toLocaleString()}`,
      icon: DollarSign,
      color: 'text-purple-600'
    }
  ];

  const handleBudgetAction = (action, comment = '') => {
    if (!selectedBudget) return;

    const updatedBudgets = budgets.map(budget => {
      if (budget.id === selectedBudget.id) {
        const newHistoryItem = {
          id: budget.historico.length + 1,
          data: new Date().toISOString().split('T')[0],
          usuario: 'Usuário Atual', // Em um sistema real, seria o usuário logado
          acao: action,
          detalhes: `Orçamento ${action.toLowerCase()}${comment ? ' com comentário' : ''}`
        };

        const newComment = comment ? {
          id: budget.comentarios.length + 1,
          data: new Date().toISOString().split('T')[0],
          usuario: 'Usuário Atual',
          comentario: comment
        } : null;

        return {
          ...budget,
          status: action === 'Aprovou' ? 'Aprovado' : 
                 action === 'Rejeitou' ? 'Rejeitado' : 
                 action === 'Negociou' ? 'Em Negociação' : budget.status,
          dataUltimaAtualizacao: new Date().toISOString().split('T')[0],
          historico: [...budget.historico, newHistoryItem],
          comentarios: newComment ? [...budget.comentarios, newComment] : budget.comentarios
        };
      }
      return budget;
    });

    setBudgets(updatedBudgets);
    setActionComment('');
    
    // Atualizar o orçamento selecionado para refletir as mudanças
    const updatedBudget = updatedBudgets.find(b => b.id === selectedBudget.id);
    setSelectedBudget(updatedBudget);
  };

  const getStatusBadge = (status) => {
    const variants = {
      'Pendente': { variant: 'secondary', icon: Clock, color: 'text-yellow-600' },
      'Aprovado': { variant: 'default', icon: CheckCircle, color: 'text-green-600' },
      'Rejeitado': { variant: 'destructive', icon: XCircle, color: 'text-red-600' },
      'Em Negociação': { variant: 'outline', icon: MessageSquare, color: 'text-blue-600' }
    };
    const config = variants[status] || variants['Pendente'];
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className="h-3 w-3" />
        {status}
      </Badge>
    );
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      'Alta': 'bg-red-100 text-red-800',
      'Média': 'bg-yellow-100 text-yellow-800',
      'Baixa': 'bg-green-100 text-green-800'
    };
    const icons = {
      'Alta': ArrowUpCircle,
      'Média': ArrowUpCircle,
      'Baixa': ArrowDownCircle
    };
    const Icon = icons[priority] || ArrowUpCircle;
    
    return (
      <Badge className={`${colors[priority] || ''} flex items-center gap-1`}>
        <Icon className="h-3 w-3" />
        {priority}
      </Badge>
    );
  };

  const formatCurrency = (value, currency = 'BRL') => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: currency
    }).format(value);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:items-center md:justify-between">
        <div>
          <h1 className="flex items-center gap-3">
            <FileText className="h-6 w-6" />
            Gestão de Orçamentos
          </h1>
          <p className="text-muted-foreground text-sm">
            Análise, aprovação e negociação de propostas comerciais
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Novo Orçamento
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-medium">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4 md:items-end">
            <div className="flex-1">
              <Label htmlFor="search">Buscar Orçamento</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Número, título ou empresa..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Label htmlFor="status-filter">Status</Label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="Pendente">Pendente</SelectItem>
                  <SelectItem value="Aprovado">Aprovado</SelectItem>
                  <SelectItem value="Rejeitado">Rejeitado</SelectItem>
                  <SelectItem value="Em Negociação">Em Negociação</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Label htmlFor="priority-filter">Prioridade</Label>
              <Select value={selectedPriority} onValueChange={setSelectedPriority}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="Alta">Alta</SelectItem>
                  <SelectItem value="Média">Média</SelectItem>
                  <SelectItem value="Baixa">Baixa</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Budgets Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            Orçamentos ({filteredBudgets.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Orçamento</TableHead>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Prioridade</TableHead>
                  <TableHead>Validade</TableHead>
                  <TableHead>Responsável</TableHead>
                  <TableHead className="w-[120px]">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBudgets.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                      Nenhum orçamento encontrado
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredBudgets.map((budget) => (
                    <TableRow 
                      key={budget.id}
                      className="cursor-pointer hover:bg-muted/50 transition-colors"
                      onClick={() => {
                        setSelectedBudget(budget);
                        setIsViewModalOpen(true);
                      }}
                    >
                      <TableCell>
                        <div>
                          <div className="font-medium">{budget.numero}</div>
                          <div className="text-sm text-muted-foreground">{budget.titulo}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{budget.empresa.nome}</div>
                          <div className="text-sm text-muted-foreground">{budget.empresa.cnpj}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{formatCurrency(budget.valor)}</div>
                      </TableCell>
                      <TableCell>{getStatusBadge(budget.status)}</TableCell>
                      <TableCell>{getPriorityBadge(budget.prioridade)}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {new Date(budget.validade).toLocaleDateString('pt-BR')}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs">
                              {budget.responsavel.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{budget.responsavel}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedBudget(budget);
                              setIsViewModalOpen(true);
                            }}
                            className="h-8 w-8 p-0"
                            title="Visualizar detalhes"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => e.stopPropagation()}
                                className="h-8 w-8 p-0"
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Download className="mr-2 h-4 w-4" />
                                Baixar PDF
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Send className="mr-2 h-4 w-4" />
                                Enviar por Email
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* View Budget Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {selectedBudget?.numero} - {selectedBudget?.titulo}
            </DialogTitle>
          </DialogHeader>
          
          {selectedBudget && (
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="details">Detalhes</TabsTrigger>
                <TabsTrigger value="history">Histórico</TabsTrigger>
                <TabsTrigger value="comments">Comentários ({selectedBudget.comentarios.length})</TabsTrigger>
                <TabsTrigger value="attachments">Anexos ({selectedBudget.anexos.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-medium">{selectedBudget.titulo}</h3>
                    <p className="text-muted-foreground">{selectedBudget.empresa.nome}</p>
                  </div>
                  <div className="flex gap-2">
                    {getStatusBadge(selectedBudget.status)}
                    {getPriorityBadge(selectedBudget.prioridade)}
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        Informações Financeiras
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <Label>Valor Total</Label>
                        <p className="text-2xl font-medium text-green-600">
                          {formatCurrency(selectedBudget.valor)}
                        </p>
                      </div>
                      <div>
                        <Label>Validade</Label>
                        <p>{new Date(selectedBudget.validade).toLocaleDateString('pt-BR')}</p>
                      </div>
                      <div>
                        <Label>Moeda</Label>
                        <p>{selectedBudget.moeda}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Building2 className="h-4 w-4" />
                        Informações da Empresa
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <Label>Empresa</Label>
                        <p>{selectedBudget.empresa.nome}</p>
                      </div>
                      <div>
                        <Label>CNPJ</Label>
                        <p className="font-mono">{selectedBudget.empresa.cnpj}</p>
                      </div>
                      <div>
                        <Label>Responsável</Label>
                        <p>{selectedBudget.responsavel}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Label>Descrição do Projeto</Label>
                  <p className="text-sm mt-1 p-4 bg-muted rounded-lg">{selectedBudget.descricao}</p>
                </div>

                {/* Ações de Aprovação */}
                {selectedBudget.status === 'Pendente' && (
                  <Card className="border-blue-200 bg-blue-50/50">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Handshake className="h-4 w-4" />
                        Ações do Orçamento
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="actionComment">Comentário (Opcional)</Label>
                        <Textarea
                          id="actionComment"
                          value={actionComment}
                          onChange={(e) => setActionComment(e.target.value)}
                          placeholder="Adicione um comentário sobre sua decisão..."
                          rows={3}
                        />
                      </div>
                      <div className="flex gap-3">
                        <Button 
                          onClick={() => handleBudgetAction('Aprovou', actionComment)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Aprovar
                        </Button>
                        <Button 
                          variant="destructive"
                          onClick={() => handleBudgetAction('Rejeitou', actionComment)}
                        >
                          <XCircle className="h-4 w-4 mr-2" />
                          Rejeitar
                        </Button>
                        <Button 
                          variant="outline"
                          onClick={() => handleBudgetAction('Negociou', actionComment)}
                        >
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Negociar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="history" className="space-y-4">
                <div className="space-y-4">
                  {selectedBudget.historico.map((item) => (
                    <div key={item.id} className="flex items-start gap-3 p-4 border rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{item.usuario}</span>
                          <span className="text-sm text-muted-foreground">{item.acao}</span>
                          <span className="text-xs text-muted-foreground">
                            {new Date(item.data).toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.detalhes}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="comments" className="space-y-4">
                {selectedBudget.comentarios.length === 0 ? (
                  <div className="text-center text-muted-foreground py-8">
                    <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>Nenhum comentário ainda</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {selectedBudget.comentarios.map((comment) => (
                      <div key={comment.id} className="flex items-start gap-3 p-4 border rounded-lg">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>
                            {comment.usuario.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">{comment.usuario}</span>
                            <span className="text-xs text-muted-foreground">
                              {new Date(comment.data).toLocaleDateString('pt-BR')}
                            </span>
                          </div>
                          <p className="text-sm">{comment.comentario}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="attachments" className="space-y-4">
                {selectedBudget.anexos.length === 0 ? (
                  <div className="text-center text-muted-foreground py-8">
                    <Upload className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>Nenhum anexo</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedBudget.anexos.map((anexo, index) => (
                      <div key={index} className="flex items-center gap-3 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                        <FileText className="h-8 w-8 text-blue-600" />
                        <div className="flex-1">
                          <p className="font-medium">{anexo.nome}</p>
                          <p className="text-sm text-muted-foreground">{anexo.tamanho}</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>
              Fechar
            </Button>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Baixar PDF
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BudgetManager;