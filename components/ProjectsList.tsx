import React, { useState, useCallback, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from './ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  FolderOpen, Plus, Search, Filter, MoreHorizontal, Settings,
  Users, Calendar, TrendingUp, Edit, Trash2, Play, Clock,
  Target, CheckCircle, AlertCircle, Folder
} from 'lucide-react';

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'active' | 'paused' | 'completed';
  priority: 'low' | 'medium' | 'high';
  startDate: string;
  endDate?: string;
  progress: number;
  budget?: number;
  teamMembers: string[];
  tasksCount: number;
  completedTasks: number;
  color: string;
  client?: string;
  createdAt: string;
  updatedAt: string;
}

// Dados iniciais dos projetos
const initialProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'Sistema de E-commerce Thrower',
    description: 'Desenvolvimento completo de plataforma de e-commerce com integração de pagamento e gestão de estoque.',
    status: 'active',
    priority: 'high',
    startDate: '2024-11-01',
    endDate: '2024-12-31',
    progress: 65,
    budget: 150000,
    teamMembers: ['João Silva', 'Maria Santos', 'Pedro Costa'],
    tasksCount: 45,
    completedTasks: 29,
    color: '#0066cc',
    client: 'TechCorp Solutions',
    createdAt: '2024-11-01',
    updatedAt: '2024-12-15'
  },
  {
    id: 'proj-2',
    name: 'App Mobile Delivery',
    description: 'Aplicativo mobile para delivery de comida com sistema de rastreamento em tempo real.',
    status: 'active',
    priority: 'medium',
    startDate: '2024-10-15',
    endDate: '2025-02-28',
    progress: 35,
    budget: 80000,
    teamMembers: ['Ana Rodrigues', 'Carlos Oliveira'],
    tasksCount: 32,
    completedTasks: 11,
    color: '#10b981',
    client: 'FoodTech Ltda',
    createdAt: '2024-10-15',
    updatedAt: '2024-12-14'
  },
  {
    id: 'proj-3',
    name: 'Sistema de RH Interno',
    description: 'Plataforma interna para gestão de recursos humanos, folha de pagamento e controle de ponto.',
    status: 'planning',
    priority: 'low',
    startDate: '2025-01-15',
    endDate: '2025-06-30',
    progress: 5,
    budget: 120000,
    teamMembers: ['Lucas Silva', 'Fernanda Lima'],
    tasksCount: 18,
    completedTasks: 1,
    color: '#8b5cf6',
    client: 'Thrower (Interno)',
    createdAt: '2024-12-01',
    updatedAt: '2024-12-10'
  },
  {
    id: 'proj-4',
    name: 'Dashboard Analytics',
    description: 'Dashboard completo de analytics para acompanhamento de métricas de negócio.',
    status: 'completed',
    priority: 'medium',
    startDate: '2024-08-01',
    endDate: '2024-10-31',
    progress: 100,
    budget: 60000,
    teamMembers: ['Roberto Santos', 'Julia Costa'],
    tasksCount: 28,
    completedTasks: 28,
    color: '#f59e0b',
    client: 'DataAnalytics Inc',
    createdAt: '2024-08-01',
    updatedAt: '2024-10-31'
  }
];

interface ProjectsListProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsList: React.FC<ProjectsListProps> = ({ onSelectProject }) => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedProjects, setSelectedProjects] = useState<string[]>([]);
  
  // Modal states
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  
  // Form state
  const [projectForm, setProjectForm] = useState({
    name: '',
    description: '',
    status: 'planning' as const,
    priority: 'medium' as const,
    startDate: '',
    endDate: '',
    budget: '',
    client: '',
    teamMembers: [] as string[],
    color: '#0066cc'
  });

  // Filtros
  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.client?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [projects, searchTerm, statusFilter]);

  // Estatísticas
  const stats = useMemo(() => {
    const total = projects.length;
    const active = projects.filter(p => p.status === 'active').length;
    const completed = projects.filter(p => p.status === 'completed').length;
    const totalBudget = projects.reduce((sum, p) => sum + (p.budget || 0), 0);
    const avgProgress = projects.length > 0 
      ? Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)
      : 0;

    return { total, active, completed, totalBudget, avgProgress };
  }, [projects]);

  // Handlers
  const handleAddProject = useCallback(() => {
    setProjectForm({
      name: '',
      description: '',
      status: 'planning',
      priority: 'medium',
      startDate: '',
      endDate: '',
      budget: '',
      client: '',
      teamMembers: [],
      color: '#0066cc'
    });
    setEditingProject(null);
    setIsProjectModalOpen(true);
  }, []);

  const handleEditProject = useCallback((project: Project) => {
    setProjectForm({
      name: project.name,
      description: project.description,
      status: project.status,
      priority: project.priority,
      startDate: project.startDate,
      endDate: project.endDate || '',
      budget: project.budget?.toString() || '',
      client: project.client || '',
      teamMembers: project.teamMembers,
      color: project.color
    });
    setEditingProject(project);
    setIsProjectModalOpen(true);
  }, []);

  const handleSaveProject = useCallback(() => {
    if (!projectForm.name.trim()) return;

    const projectData: Project = {
      id: editingProject?.id || `proj-${Date.now()}`,
      name: projectForm.name,
      description: projectForm.description,
      status: projectForm.status,
      priority: projectForm.priority,
      startDate: projectForm.startDate,
      endDate: projectForm.endDate || undefined,
      progress: editingProject?.progress || 0,
      budget: projectForm.budget ? parseFloat(projectForm.budget) : undefined,
      teamMembers: projectForm.teamMembers,
      tasksCount: editingProject?.tasksCount || 0,
      completedTasks: editingProject?.completedTasks || 0,
      color: projectForm.color,
      client: projectForm.client || undefined,
      createdAt: editingProject?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setProjects(prev => 
      editingProject 
        ? prev.map(p => p.id === editingProject.id ? projectData : p)
        : [...prev, projectData]
    );

    setIsProjectModalOpen(false);
    setEditingProject(null);
  }, [projectForm, editingProject]);

  const handleDeleteProject = useCallback((projectId: string) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
  }, []);

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'planning': return 'bg-gray-100 text-gray-800';
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: Project['priority']) => {
    switch (priority) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Project['status']) => {
    switch (status) {
      case 'planning': return <Clock className="h-4 w-4" />;
      case 'active': return <Play className="h-4 w-4" />;
      case 'paused': return <AlertCircle className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      default: return <Folder className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 lg:flex-row lg:space-y-0 lg:items-center lg:justify-between">
        <div>
          <h1 className="flex items-center gap-3">
            <FolderOpen className="h-6 w-6" />
            Projetos - Thrower
          </h1>
          <p className="text-muted-foreground text-sm">
            Gerencie todos os projetos da empresa e acesse suas tarefas
          </p>
        </div>
        <div className="flex items-center gap-2">
          {selectedProjects.length > 0 && (
            <Badge variant="secondary" className="mr-2">
              {selectedProjects.length} selecionados
            </Badge>
          )}
          <Button variant="outline" onClick={handleAddProject}>
            <Plus className="h-4 w-4 mr-2" />
            Novo Projeto
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col space-y-4 lg:flex-row lg:space-y-0 lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar projetos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos Status</SelectItem>
                  <SelectItem value="planning">Planejamento</SelectItem>
                  <SelectItem value="active">Ativo</SelectItem>
                  <SelectItem value="paused">Pausado</SelectItem>
                  <SelectItem value="completed">Concluído</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center gap-2">
              {selectedProjects.length > 0 && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setSelectedProjects([])}
                >
                  Desmarcar Todos
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-medium">{stats.total}</p>
              </div>
              <FolderOpen className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Ativos</p>
                <p className="text-2xl font-medium">{stats.active}</p>
              </div>
              <Play className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Concluídos</p>
                <p className="text-2xl font-medium">{stats.completed}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Progresso Médio</p>
                <p className="text-2xl font-medium">{stats.avgProgress}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Orçamento Total</p>
                <p className="text-2xl font-medium">
                  {new Intl.NumberFormat('pt-BR', { 
                    style: 'currency', 
                    currency: 'BRL',
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0
                  }).format(stats.totalBudget)}
                </p>
              </div>
              <Target className="h-8 w-8 text-indigo-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lista de Projetos */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Projetos</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <FolderOpen className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <h3 className="font-medium mb-2">Nenhum projeto encontrado</h3>
              <p className="mb-4">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Tente ajustar os filtros de busca' 
                  : 'Crie seu primeiro projeto para começar'
                }
              </p>
              {!searchTerm && statusFilter === 'all' && (
                <Button onClick={handleAddProject}>
                  <Plus className="h-4 w-4 mr-2" />
                  Criar Primeiro Projeto
                </Button>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Projeto</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Prioridade</TableHead>
                  <TableHead>Progresso</TableHead>
                  <TableHead>Equipe</TableHead>
                  <TableHead>Tarefas</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Prazo</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProjects.map((project) => (
                  <TableRow 
                    key={project.id} 
                    className="hover:bg-muted/50 cursor-pointer"
                    onClick={() => onSelectProject(project)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: project.color }}
                        />
                        <div>
                          <div className="font-medium">{project.name}</div>
                          <div className="text-sm text-muted-foreground line-clamp-1">
                            {project.description}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(project.status)}
                        <Badge variant="outline" className={getStatusColor(project.status)}>
                          {project.status === 'planning' ? 'Planejamento' :
                           project.status === 'active' ? 'Ativo' :
                           project.status === 'paused' ? 'Pausado' : 'Concluído'}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getPriorityColor(project.priority)}>
                        {project.priority === 'low' ? 'Baixa' : 
                         project.priority === 'medium' ? 'Média' : 'Alta'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-muted rounded-full h-2 min-w-20">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium min-w-12">{project.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{project.teamMembers.length}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <span className="font-medium">{project.completedTasks}</span>
                        <span className="text-muted-foreground">/{project.tasksCount}</span>
                      </div>
                    </TableCell>
                    <TableCell>{project.client || '-'}</TableCell>
                    <TableCell>
                      {project.endDate ? (
                        <div className="text-sm">
                          {new Date(project.endDate).toLocaleDateString('pt-BR')}
                        </div>
                      ) : '-'}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            onSelectProject(project);
                          }}>
                            <FolderOpen className="mr-2 h-4 w-4" />
                            Abrir Projeto
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            handleEditProject(project);
                          }}>
                            <Edit className="mr-2 h-4 w-4" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteProject(project.id);
                            }}
                            className="text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Excluir
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Modal Projeto */}
      <Dialog open={isProjectModalOpen} onOpenChange={setIsProjectModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingProject ? 'Editar Projeto' : 'Novo Projeto'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="projectName">Nome do Projeto</Label>
                <Input
                  id="projectName"
                  value={projectForm.name}
                  onChange={(e) => setProjectForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Digite o nome do projeto..."
                />
              </div>
              
              <div>
                <Label htmlFor="projectClient">Cliente</Label>
                <Input
                  id="projectClient"
                  value={projectForm.client}
                  onChange={(e) => setProjectForm(prev => ({ ...prev, client: e.target.value }))}
                  placeholder="Nome do cliente..."
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="projectDescription">Descrição</Label>
              <Textarea
                id="projectDescription"
                value={projectForm.description}
                onChange={(e) => setProjectForm(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Descreva o projeto..."
                rows={3}
              />
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="projectStatus">Status</Label>
                <Select
                  value={projectForm.status}
                  onValueChange={(value: Project['status']) => setProjectForm(prev => ({ ...prev, status: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="planning">Planejamento</SelectItem>
                    <SelectItem value="active">Ativo</SelectItem>
                    <SelectItem value="paused">Pausado</SelectItem>
                    <SelectItem value="completed">Concluído</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="projectPriority">Prioridade</Label>
                <Select
                  value={projectForm.priority}
                  onValueChange={(value: Project['priority']) => setProjectForm(prev => ({ ...prev, priority: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Baixa</SelectItem>
                    <SelectItem value="medium">Média</SelectItem>
                    <SelectItem value="high">Alta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="projectBudget">Orçamento (R$)</Label>
                <Input
                  id="projectBudget"
                  type="number"
                  value={projectForm.budget}
                  onChange={(e) => setProjectForm(prev => ({ ...prev, budget: e.target.value }))}
                  placeholder="150000"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="projectStartDate">Data de Início</Label>
                <Input
                  id="projectStartDate"
                  type="date"
                  value={projectForm.startDate}
                  onChange={(e) => setProjectForm(prev => ({ ...prev, startDate: e.target.value }))}
                />
              </div>
              
              <div>
                <Label htmlFor="projectEndDate">Data de Fim</Label>
                <Input
                  id="projectEndDate"
                  type="date"
                  value={projectForm.endDate}
                  onChange={(e) => setProjectForm(prev => ({ ...prev, endDate: e.target.value }))}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsProjectModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSaveProject}>
              {editingProject ? 'Salvar' : 'Criar Projeto'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};