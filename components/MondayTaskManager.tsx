import React, { useState, useCallback, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Checkbox } from './ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from './ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';

const BusinessDaysInfo = ({ startDate, endDate }) => {
  const { days, hours } = calculateBusinessDaysAndHours(startDate, endDate);
  return (
    <div className="flex flex-col text-xs">
      <span><b>{days}</b> dias úteis</span>
      <span><b>{hours}</b> horas</span>
    </div>
  );
};

// Componente para exibir os dias úteis e horas
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar } from './ui/calendar';
import { 
  CheckSquare, Plus, Search, Filter, MoreHorizontal, Settings,
  Grid3x3, CalendarDays, BarChart3, Edit, Trash2, FolderPlus,
  ChevronDown, ChevronRight, Clock, Users, Target, TrendingUp,
  ArrowLeft, Play, AlertCircle, CheckCircle, CornerDownRight,
  FileText, Copy, Eye
} from 'lucide-react';

// Interface do projeto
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
function calculateBusinessDaysAndHours(startDate, endDate) {
  if (!startDate || !endDate) return { days: '-', hours: '-' };
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return { days: '-', hours: '-' };
  let count = 0;
  let hours = 0;
  let current = new Date(start);
  while (current <= end) {
    const day = current.getDay();
    if (day !== 0 && day !== 6) { // 0 = domingo, 6 = sábado
      count++;
      hours += 8; // Considerando 8h úteis por dia
    }
    current.setDate(current.getDate() + 1);
  }
  return { days: count, hours };
}

function formatDateRange(startDate: string, endDate: string) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const fmt = (d: Date) => `${months[d.getMonth()]} ${d.getDate()}`;
  if (start.toDateString() === end.toDateString()) return fmt(start);
  return `${fmt(start)} - ${fmt(end)}`;
}

// Interface da tarefa com subtarefas
interface Task {
  id: string;
  name: string;
  status: 'todo' | 'doing' | 'done' | 'blocked';
  priority: 'low' | 'medium' | 'high';
  assignee?: string;
  dueDate?: string;
  description?: string;
  groupId: string;
  completed: boolean;
  parentId?: string; // ID da tarefa pai (para subtarefas)
  subtasks: Task[]; // Array de subtarefas
  expanded: boolean; // Se a tarefa está expandida para mostrar subtarefas
  level: number; // Nível hierárquico (0 = principal, 1 = subtarefa, etc.)
  schedule?: {
    startDate: string;
    endDate: string;
  }; // Cronograma da tarefa
  blockedReason?: string;
}

interface TaskGroup {
  id: string;
  name: string;
  color: string;
  collapsed: boolean;
  tasks: Task[];
}

interface MondayTaskManagerProps {
  project: Project;
  onBackToProjects: () => void;
}

export const MondayTaskManager: React.FC<MondayTaskManagerProps> = ({ 
  project, 
  onBackToProjects 
}) => {
  // Dados iniciais das tarefas com subtarefas
  const getInitialGroups = (projectId: string): TaskGroup[] => {
    const baseGroups: TaskGroup[] = [
      {
        id: 'group-1',
        name: 'Sprint Atual',
        color: project.color,
        collapsed: false,
        tasks: [] as Task[]
      },
      {
        id: 'group-2',
        name: 'Backlog',
        color: '#6366f1',
        collapsed: false,
        tasks: [] as Task[]
      }
    ];

    // Tarefas com subtarefas de exemplo
    if (projectId === 'proj-1') {
      // Obter datas atuais para criar exemplos realistas
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
      const weekAgo = new Date(today);
      weekAgo.setDate(today.getDate() - 7);
      const nextWeek = new Date(today);
      nextWeek.setDate(today.getDate() + 7);
      const nextMonth = new Date(today);
      nextMonth.setMonth(today.getMonth() + 1);
      const twoWeeksAgo = new Date(today);
      twoWeeksAgo.setDate(today.getDate() - 14);
      
      const formatDate = (date: Date) => date.toISOString().split('T')[0];


      baseGroups[0].tasks = [
        {
          id: 'task-1',
          name: 'Implementar carrinho de compras',
          status: 'doing',
          priority: 'high',
          assignee: 'João Silva',
          dueDate: '2024-12-20',
          description: 'Desenvolver funcionalidade completa do carrinho de compras com integração ao banco de dados, validação de produtos, cálculo de frete automático, aplicação de cupons de desconto e sincronização com estoque em tempo real.',
          groupId: 'group-1',
          completed: false,
          expanded: true,
          level: 0,
          schedule: {
            startDate: formatDate(weekAgo),
            endDate: formatDate(nextWeek)
          },
          subtasks: [
            {
              id: 'subtask-1-1',
              name: 'Criar interface do carrinho',
              status: 'done',
              priority: 'medium',
              assignee: 'João Silva',
              dueDate: '2024-12-15',
              description: 'Interface responsiva para adicionar/remover produtos com design moderno e experiência do usuário otimizada para desktop e mobile.',
              groupId: 'group-1',
              completed: true,
              parentId: 'task-1',
              expanded: false,
              level: 1,
              schedule: {
                startDate: formatDate(twoWeeksAgo),
                endDate: formatDate(weekAgo)
              },
              subtasks: []
            },
            {
              id: 'subtask-1-2',
              name: 'Implementar cálculo de frete',
              status: 'doing',
              priority: 'high',
              assignee: 'Maria Santos',
              dueDate: '2024-12-18',
              description: 'Integração com APIs de correios e transportadoras para cálculo automático de frete baseado em CEP, peso e dimensões dos produtos, incluindo múltiplas opções de entrega.',
              groupId: 'group-1',
              completed: false,
              parentId: 'task-1',
              expanded: false,
              level: 1,
              schedule: {
                startDate: formatDate(yesterday),
                endDate: formatDate(new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000))
              },
              subtasks: []
            },
            {
              id: 'subtask-1-3',
              name: 'Validação de produtos',
              status: 'todo',
              priority: 'medium',
              assignee: 'Pedro Costa',
              dueDate: '2024-12-22',
              description: 'Implementar sistema de validação de disponibilidade de produtos em tempo real, verificação de estoque, validação de preços e regras de negócio para produtos em promoção.',
              groupId: 'group-1',
              completed: false,
              parentId: 'task-1',
              expanded: false,
              level: 1,
              schedule: {
                startDate: formatDate(new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000)),
                endDate: formatDate(nextWeek)
              },
              subtasks: []
            }
          ]
        },
        {
          id: 'task-2',
          name: 'Integração de pagamentos',
          status: 'todo',
          priority: 'high',
          assignee: undefined,
          dueDate: undefined,
          description: 'Implementar integração completa de pagamentos com Stripe, incluindo testes e configuração de métodos de pagamento.',
          groupId: 'group-1',
          completed: false,
          expanded: false,
          level: 0,
          schedule: {
            startDate: formatDate(new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000)),
            endDate: formatDate(nextMonth)
          },
          subtasks: [
            {
              id: 'subtask-2-1',
              name: 'Configurar Stripe',
              status: 'todo',
              priority: 'high',
              assignee: 'Maria Santos',
              dueDate: '2024-12-23',
              description: 'Setup inicial do Stripe com configuração de webhooks, testes de sandbox e implementação de diferentes métodos de pagamento.',
              groupId: 'group-1',
              completed: false,
              parentId: 'task-2',
              expanded: false,
              level: 1,
              schedule: {
                startDate: formatDate(new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)),
                endDate: formatDate(new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000))
              },
              subtasks: []
            },
            {
              id: 'subtask-2-2',
              name: 'Testes de pagamento',
              status: 'todo',
              priority: 'medium',
              assignee: 'João Silva',
              dueDate: '2024-12-25',
              description: 'Criação de suite completa de testes end-to-end para todos os fluxos de pagamento, incluindo casos de sucesso, falha, timeout e estorno.',
              groupId: 'group-1',
              completed: false,
              parentId: 'task-2',
              expanded: false,
              level: 1,
              schedule: {
                startDate: formatDate(new Date(today.getTime() + 15 * 24 * 60 * 60 * 1000)),
                endDate: formatDate(new Date(today.getTime() + 21 * 24 * 60 * 60 * 1000))
              },
              subtasks: []
            }
          ]
        }
      ];

      baseGroups[1].tasks = [
        {
          id: 'task-3',
          name: 'Sistema de avaliações',
          status: 'todo',
          priority: 'medium',
          assignee: 'Pedro Costa',
          dueDate: '2025-01-15',
          description: 'Desenvolvimento de sistema completo de avaliações de produtos pelos clientes com sistema de estrelas, comentários, fotos, moderação automática de conteúdo inadequado e sistema de reputação dos avaliadores.',
          groupId: 'group-2',
          completed: false,
          expanded: false,
          level: 0,
          schedule: {
            startDate: formatDate(twoWeeksAgo),
            endDate: formatDate(nextMonth)
          },
          subtasks: []
        }
      ];
    }

    return baseGroups;
  };

  const [groups, setGroups] = useState<TaskGroup[]>(getInitialGroups(project.id));
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);
  
  // Modal states
  const [isAddGroupModalOpen, setIsAddGroupModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [blockReason, setBlockReason] = useState('');
  const [targetTaskIdForBlock, setTargetTaskIdForBlock] = useState<string | null>(null);
  const [isViewBlockModalOpen, setIsViewBlockModalOpen] = useState(false);
  const [viewBlockReason, setViewBlockReason] = useState('');
  const [viewingTaskId, setViewingTaskId] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [newGroupName, setNewGroupName] = useState('');
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
  const [newGroupColor, setNewGroupColor] = useState<string>(project.color || '#6366f1');
  const [isCreatingSubtask, setIsCreatingSubtask] = useState(false);
  const [parentTaskForSubtask, setParentTaskForSubtask] = useState<string | null>(null);
  
  // Form states
  const [taskForm, setTaskForm] = useState<{
    name: string;
  status: 'todo' | 'doing' | 'done' | 'blocked';
    priority: 'low' | 'medium' | 'high';
    assignee: string;
    dueDate: string;
    description: string;
    groupId: string;
    scheduleStartDate: string;
    scheduleEndDate: string;
  blockedReason?: string;
  }>({
    name: '',
    status: 'todo',
    priority: 'medium',
    assignee: '',
    dueDate: '',
    description: '',
    groupId: '',
    scheduleStartDate: '',
    scheduleEndDate: ''
  });

  // Função para achatar a hierarquia de tarefas para exibição
  const flattenTasks = useCallback((tasks: Task[]): Task[] => {
    const result: Task[] = [];
    
    const processTask = (task: Task) => {
      result.push(task);
      
      if (task.expanded && task.subtasks.length > 0) {
        task.subtasks.forEach(subtask => {
          processTask(subtask);
        });
      }
    };
    
    tasks.forEach(task => processTask(task));
    return result;
  }, []);

  // Filtrar tarefas
  const filteredGroups = useMemo(() => {
    if (!searchTerm) return groups;
    
    return groups.map(group => ({
      ...group,
      tasks: group.tasks.filter(task => {
        const matchesSearch = (t: Task): boolean => {
          const matches = t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.assignee?.toLowerCase().includes(searchTerm.toLowerCase());
          
          // Verificar subtarefas também
          const subtaskMatches = t.subtasks.some(matchesSearch);
          
          return matches || subtaskMatches;
        };
        
        return matchesSearch(task);
      })
    })).filter(group => group.tasks.length > 0);
  }, [groups, searchTerm]);

  // Estatísticas das tarefas
  const taskStats = useMemo(() => {
    const countTasks = (tasks: Task[]): { total: number; completed: number; inProgress: number } => {
      let total = 0;
      let completed = 0;
      let inProgress = 0;
      
      const count = (task: Task) => {
        total++;
        if (task.status === 'done') completed++;
        if (task.status === 'doing') inProgress++;
        
        task.subtasks.forEach(count);
      };
      
      tasks.forEach(count);
      return { total, completed, inProgress };
    };
    
    const allTasks = groups.flatMap(g => g.tasks);
    const stats = countTasks(allTasks);
    
    // Contar pessoas únicas
    const getAllAssignees = (tasks: Task[]): Set<string> => {
      const assignees = new Set<string>();
      
      const collectAssignees = (task: Task) => {
        if (task.assignee) assignees.add(task.assignee);
        task.subtasks.forEach(collectAssignees);
      };
      
      tasks.forEach(collectAssignees);
      return assignees;
    };
    
    const uniqueAssignees = getAllAssignees(allTasks);
    
    return {
      ...stats,
      assignees: uniqueAssignees.size,
      completionRate: stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0
    };
  }, [groups]);

  // Handler para expandir/recolher tarefa
  const handleToggleTaskExpansion = useCallback((taskId: string) => {
    setGroups(prev => prev.map(group => ({
      ...group,
      tasks: group.tasks.map(task => {
        const toggleTask = (t: Task): Task => {
          if (t.id === taskId) {
            return { ...t, expanded: !t.expanded };
          }
          return {
            ...t,
            subtasks: t.subtasks.map(toggleTask)
          };
        };
        return toggleTask(task);
      })
    })));
  }, []);

  // Função para encontrar uma tarefa por ID (incluindo subtarefas)
  const findTaskById = useCallback((taskId: string): Task | null => {
    for (const group of groups) {
      const findInTasks = (tasks: Task[]): Task | null => {
        for (const task of tasks) {
          if (task.id === taskId) return task;
          const found = findInTasks(task.subtasks);
          if (found) return found;
        }
        return null;
      };
      
      const found = findInTasks(group.tasks);
      if (found) return found;
    }
    return null;
  }, [groups]);

  // Handler para adicionar subtarefa
  const handleAddSubtask = useCallback((parentTaskId: string) => {
    setParentTaskForSubtask(parentTaskId);
    setIsCreatingSubtask(true);
    
    const parentTask = findTaskById(parentTaskId);
    if (parentTask) {
      setTaskForm({
        name: '',
        status: 'todo',
        priority: 'medium',
        assignee: '',
        dueDate: '',
        description: '',
        groupId: parentTask.groupId,
        scheduleStartDate: '',
        scheduleEndDate: ''
      });
      setEditingTask(null);
      setIsTaskModalOpen(true);
    }
  }, [findTaskById]);

  // Handlers (atualizados para lidar com subtarefas)
  const handleAddGroup = useCallback(() => {
    if (!newGroupName.trim()) return;

    if (editingGroupId) {
      // Editar grupo existente
      setGroups(prev => prev.map(g => g.id === editingGroupId ? { ...g, name: newGroupName, color: newGroupColor } : g));
      setEditingGroupId(null);
      setNewGroupName('');
      setNewGroupColor(project.color || '#6366f1');
      setIsAddGroupModalOpen(false);
      return;
    }

    const newGroup: TaskGroup = {
      id: `group-${Date.now()}`,
      name: newGroupName,
      color: newGroupColor || (project.color || '#6366f1'),
      collapsed: false,
      tasks: []
    };

  setGroups(prev => [...prev, newGroup]);
  setNewGroupName('');
  setNewGroupColor(project.color || '#6366f1');
  setIsAddGroupModalOpen(false);
  }, [newGroupName, editingGroupId, newGroupColor, project]);

  const handleOpenEditGroup = useCallback((groupId: string) => {
    const group = groups.find(g => g.id === groupId);
    if (!group) return;
    setEditingGroupId(groupId);
  setNewGroupName(group.name);
  setNewGroupColor(group.color || project.color || '#6366f1');
    setIsAddGroupModalOpen(true);
  }, [groups]);

  const handleDeleteGroup = useCallback((groupId: string) => {
    setGroups(prev => prev.filter(g => g.id !== groupId));
  }, []);

  const handleOpenNewGroup = useCallback(() => {
    setEditingGroupId(null);
    setNewGroupName('');
    setNewGroupColor(project.color || '#6366f1');
    setIsAddGroupModalOpen(true);
  }, [project]);

  const handleToggleGroup = useCallback((groupId: string) => {
    setGroups(prev => prev.map(g => 
      g.id === groupId ? { ...g, collapsed: !g.collapsed } : g
    ));
  }, []);

  const handleAddTask = useCallback((groupId: string) => {
    setTaskForm({
      name: '',
      status: 'todo',
      priority: 'medium',
      assignee: '',
      dueDate: '',
      description: '',
      groupId,
      scheduleStartDate: '',
      scheduleEndDate: ''
    });
    setEditingTask(null);
    setIsCreatingSubtask(false);
    setParentTaskForSubtask(null);
    setIsTaskModalOpen(true);
  }, []);

  const handleEditTask = useCallback((task: Task) => {
    setTaskForm({
      name: task.name,
      status: task.status,
      priority: task.priority,
      assignee: task.assignee || '',
      dueDate: task.dueDate || '',
      description: task.description || '',
      groupId: task.groupId,
  scheduleStartDate: task.schedule?.startDate || '',
  scheduleEndDate: task.schedule?.endDate || '',
  blockedReason: task.blockedReason || ''
    });
    setEditingTask(task);
    setIsCreatingSubtask(false);
    setParentTaskForSubtask(null);
    setIsTaskModalOpen(true);
  }, []);

  const handleSaveTask = useCallback(() => {
    if (!taskForm.name.trim()) return;

    const taskData: Task = {
      id: editingTask?.id || `task-${Date.now()}`,
      name: taskForm.name,
      status: taskForm.status,
      priority: taskForm.priority,
      assignee: taskForm.assignee || undefined,
      dueDate: taskForm.dueDate || undefined,
      description: taskForm.description || undefined,
      groupId: taskForm.groupId,
      completed: taskForm.status === 'done',
      parentId: isCreatingSubtask ? parentTaskForSubtask || undefined : editingTask?.parentId,
      subtasks: editingTask?.subtasks || [],
      expanded: editingTask?.expanded || false,
      level: isCreatingSubtask ? 1 : (editingTask?.level || 0),
  // Adicionar cronograma se as datas foram fornecidas
  blockedReason: taskForm.blockedReason,
  schedule: (taskForm.scheduleStartDate && taskForm.scheduleEndDate) ? {
        startDate: taskForm.scheduleStartDate,
        endDate: taskForm.scheduleEndDate
      } : editingTask?.schedule
    };

    setGroups(prev => prev.map(group => {
      if (isCreatingSubtask && parentTaskForSubtask) {
        // Adicionar como subtarefa
        const addSubtask = (tasks: Task[]): Task[] => {
          return tasks.map(task => {
            if (task.id === parentTaskForSubtask) {
              return {
                ...task,
                subtasks: [...task.subtasks, taskData],
                expanded: true // Expandir automaticamente para mostrar a nova subtarefa
              };
            }
            return {
              ...task,
              subtasks: addSubtask(task.subtasks)
            };
          });
        };
        
        return {
          ...group,
          tasks: addSubtask(group.tasks)
        };
      } else if (editingTask) {
        // Editar tarefa existente
        const updateTask = (tasks: Task[]): Task[] => {
          return tasks.map(task => {
            if (task.id === editingTask.id) {
              return { ...taskData, subtasks: task.subtasks, expanded: task.expanded };
            }
            return {
              ...task,
              subtasks: updateTask(task.subtasks)
            };
          });
        };
        
        return {
          ...group,
          tasks: updateTask(group.tasks)
        };
      } else if (group.id === taskForm.groupId) {
        // Adicionar nova tarefa principal
        return {
          ...group,
          tasks: [...group.tasks, taskData]
        };
      }
      
      return group;
    }));

    setIsTaskModalOpen(false);
    setEditingTask(null);
    setIsCreatingSubtask(false);
    setParentTaskForSubtask(null);
  }, [taskForm, editingTask, isCreatingSubtask, parentTaskForSubtask]);

  const handleDeleteTask = useCallback((taskId: string) => {
    setGroups(prev => prev.map(group => {
      const deleteTask = (tasks: Task[]): Task[] => {
        return tasks.filter(task => {
          if (task.id === taskId) return false;
          task.subtasks = deleteTask(task.subtasks);
          return true;
        });
      };
      
      return {
        ...group,
        tasks: deleteTask(group.tasks)
      };
    }));
  }, []);

  const handleTaskStatusChange = useCallback((taskId: string, newStatus: Task['status']) => {
    // If changing to blocked, open justification modal instead of directly setting
    if (newStatus === 'blocked') {
      setTargetTaskIdForBlock(taskId);
      setBlockReason('');
      setIsBlockModalOpen(true);
      return;
    }

    setGroups(prev => prev.map(group => {
      const updateTask = (tasks: Task[]): Task[] => {
        return tasks.map(task => {
          if (task.id === taskId) {
            return { ...task, status: newStatus, completed: newStatus === 'done' };
          }
          return {
            ...task,
            subtasks: updateTask(task.subtasks)
          };
        });
      };
      
      return {
        ...group,
        tasks: updateTask(group.tasks)
      };
    }));
  }, []);

  const confirmBlockTask = useCallback(() => {
    if (!targetTaskIdForBlock) return;
    setGroups(prev => prev.map(group => {
      const updateTask = (tasks: Task[]): Task[] => {
        return tasks.map(task => {
          if (task.id === targetTaskIdForBlock) {
            return { ...task, status: 'blocked', blockedReason: blockReason, completed: false };
          }
          return { ...task, subtasks: updateTask(task.subtasks) };
        });
      };
      return { ...group, tasks: updateTask(group.tasks) };
    }));
    setIsBlockModalOpen(false);
    setTargetTaskIdForBlock(null);
    setBlockReason('');
  }, [targetTaskIdForBlock, blockReason]);

  const handleOpenViewBlock = useCallback((taskId: string) => {
    const task = findTaskById(taskId);
    if (!task) return;
    setViewingTaskId(taskId);
    setViewBlockReason(task.blockedReason || '');
    setIsViewBlockModalOpen(true);
  }, [findTaskById]);

  const handleUnblockTask = useCallback((taskId: string) => {
    setGroups(prev => prev.map(group => {
      const updateTask = (tasks: Task[]): Task[] => {
        return tasks.map(task => {
          if (task.id === taskId) {
            return { ...task, status: 'todo', blockedReason: undefined };
          }
          return { ...task, subtasks: updateTask(task.subtasks) };
        });
      };
      return { ...group, tasks: updateTask(group.tasks) };
    }));
    setIsViewBlockModalOpen(false);
    setViewingTaskId(null);
    setViewBlockReason('');
  }, []);

  const handleSelectTask = useCallback((taskId: string) => {
    setSelectedTasks(prev => 
      prev.includes(taskId)
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  }, []);

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'todo': return 'bg-gray-100 text-gray-800';
      case 'doing': return 'bg-blue-100 text-blue-800';
  case 'done': return 'bg-green-100 text-green-800';
  case 'blocked': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProjectStatusIcon = (status: Project['status']) => {
    switch (status) {
      case 'planning': return <Clock className="h-4 w-4" />;
      case 'active': return <Play className="h-4 w-4" />;
      case 'paused': return <AlertCircle className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      default: return <CheckSquare className="h-4 w-4" />;
    }
  };

  // Componente para renderizar a descrição com truncamento
  const TaskDescription: React.FC<{ description?: string; taskName: string }> = ({ description, taskName }) => {
    if (!description) return <span className="text-muted-foreground">-</span>;

    const isLongDescription = description.length > 100;

    if (!isLongDescription) {
      return (
        <div className="text-sm text-muted-foreground line-clamp-2">
          {description}
        </div>
      );
    }

    return (
      <TooltipProvider>
        <Tooltip delayDuration={300}>
          <TooltipTrigger asChild>
            <div className="text-sm text-muted-foreground line-clamp-2 cursor-help">
              {description}
            </div>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="max-w-md p-3">
            <div className="space-y-2">
              <div className="font-medium text-sm">{taskName}</div>
              <div className="text-xs text-muted-foreground whitespace-pre-wrap">
                {description}
              </div>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  };

  // Componente para renderizar e editar cronograma com barra de progresso
  const TaskSchedule: React.FC<{ task: Task }> = ({ task }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedStartDate, setSelectedStartDate] = useState<Date | undefined>(
      task.schedule?.startDate ? new Date(task.schedule.startDate) : undefined
    );
    const [selectedEndDate, setSelectedEndDate] = useState<Date | undefined>(
      task.schedule?.endDate ? new Date(task.schedule.endDate) : undefined
    );
    const [tempStartDate, setTempStartDate] = useState<Date | undefined>(
      task.schedule?.startDate ? new Date(task.schedule.startDate) : undefined
    );
    const [tempEndDate, setTempEndDate] = useState<Date | undefined>(
      task.schedule?.endDate ? new Date(task.schedule.endDate) : undefined
    );
    const [isSelectingMode, setIsSelectingMode] = useState<'start' | 'end' | null>(null);

    // Função para calcular o progresso temporal do cronograma
    const getScheduleProgress = useCallback((startDate: string, endDate: string) => {
      const now = new Date();
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      // Se ainda não começou
      if (now < start) {
        return 0;
      }
      
      // Se já terminou
      if (now > end) {
        return 100;
      }
      
      // Calcular progresso baseado no tempo decorrido
      const totalDuration = end.getTime() - start.getTime();
      const elapsed = now.getTime() - start.getTime();
      
      return Math.round((elapsed / totalDuration) * 100);
    }, []);

    const formatDateRange = useCallback((startDate: string, endDate: string) => {
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      const formatDate = (date: Date) => {
        const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 
                       'jul', 'ago', 'set', 'out', 'nov', 'dez'];
        return `${months[date.getMonth()]} ${date.getDate()}`;
      };

      // Se for o mesmo dia, mostrar apenas uma data
      if (start.toDateString() === end.toDateString()) {
        return formatDate(start);
      }

      return `${formatDate(start)} - ${formatDate(end)}`;
    }, []);

    const formatDateInput = useCallback((date: Date) => {
      return date.toISOString().split('T')[0];
    }, []);

    const parseInputDate = useCallback((dateString: string) => {
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? undefined : date;
    }, []);

    // Ações rápidas para datas
    const getQuickDateActions = useCallback(() => {
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      
      const nextWeek = new Date(today);
      nextWeek.setDate(today.getDate() + 7);
      
      const nextMonth = new Date(today);
      nextMonth.setMonth(today.getMonth() + 1);

      return [
        { label: 'Hoje', start: today, end: today },
        { label: 'Amanhã', start: tomorrow, end: tomorrow },
        { label: 'Esta Semana', start: today, end: nextWeek },
        { label: 'Próximo Mês', start: today, end: nextMonth },
      ];
    }, []);

    const handleDateSelect = useCallback((date: Date | undefined) => {
      if (!date) return;

      if (isSelectingMode === 'start') {
        setTempStartDate(date);
        // Se a data de fim já existe e é anterior à nova data de início, limpar
        if (tempEndDate && date > tempEndDate) {
          setTempEndDate(undefined);
        }
      } else if (isSelectingMode === 'end') {
        if (tempStartDate && date >= tempStartDate) {
          setTempEndDate(date);
        } else if (!tempStartDate) {
          // Se não tem data de início, definir esta como início
          setTempStartDate(date);
          setIsSelectingMode('start');
        }
      } else {
        // Primeiro clique - definir como data de início
        setTempStartDate(date);
        setTempEndDate(undefined);
        setIsSelectingMode('start');
      }
    }, [isSelectingMode, tempStartDate, tempEndDate]);

    const handleQuickAction = useCallback((action: { start: Date; end: Date }) => {
      setTempStartDate(action.start);
      setTempEndDate(action.end);
      setIsSelectingMode(null);
    }, []);

    const handleSave = useCallback(() => {
      if (tempStartDate && tempEndDate) {
        setSelectedStartDate(tempStartDate);
        setSelectedEndDate(tempEndDate);
        handleScheduleUpdate(task.id, tempStartDate, tempEndDate);
        setIsOpen(false);
      }
    }, [tempStartDate, tempEndDate, task.id]);

    const handleCancel = useCallback(() => {
      setTempStartDate(selectedStartDate);
      setTempEndDate(selectedEndDate);
      setIsSelectingMode(null);
      setIsOpen(false);
    }, [selectedStartDate, selectedEndDate]);

    const handleOpenChange = useCallback((open: boolean) => {
      if (open) {
        // Reset temporários ao abrir
        setTempStartDate(selectedStartDate);
        setTempEndDate(selectedEndDate);
        setIsSelectingMode(selectedStartDate ? null : 'start');
      }
      setIsOpen(open);
    }, [selectedStartDate, selectedEndDate]);

    const handleScheduleUpdate = useCallback((taskId: string, startDate: Date, endDate: Date) => {
      setGroups(prev => prev.map(group => {
        const updateTask = (tasks: Task[]): Task[] => {
          return tasks.map(task => {
            if (task.id === taskId) {
              return { 
                ...task, 
                schedule: {
                  startDate: startDate.toISOString().split('T')[0],
                  endDate: endDate.toISOString().split('T')[0]
                }
              };
            }
            return {
              ...task,
              subtasks: updateTask(task.subtasks)
            };
          });
        };
        
        return {
          ...group,
          tasks: updateTask(group.tasks)
        };
      }));
    }, []);

    if (!task.schedule) {
      return (
        <Popover open={isOpen} onOpenChange={handleOpenChange}>
          <PopoverTrigger asChild>
            <Button variant="ghost" className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground">
              <CalendarDays className="h-3 w-3 mr-1" />
              Definir cronograma
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="start">
            <div className="p-4 border-b">
              <div className="flex items-center gap-2 mb-3">
                <CalendarDays className="h-4 w-4" />
                <span className="font-medium">Definir cronograma</span>
              </div>

              {/* Campos de entrada manual */}
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <Label className="text-xs text-muted-foreground">Data Início</Label>
                  <Input
                    type="date"
                    value={tempStartDate ? formatDateInput(tempStartDate) : ''}
                    onChange={(e) => {
                      const date = parseInputDate(e.target.value);
                      if (date) {
                        setTempStartDate(date);
                        if (tempEndDate && date > tempEndDate) {
                          setTempEndDate(undefined);
                        }
                      }
                    }}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Data Fim</Label>
                  <Input
                    type="date"
                    value={tempEndDate ? formatDateInput(tempEndDate) : ''}
                    onChange={(e) => {
                      const date = parseInputDate(e.target.value);
                      if (date && tempStartDate && date >= tempStartDate) {
                        setTempEndDate(date);
                      }
                    }}
                    disabled={!tempStartDate}
                    className="h-8 text-xs"
                  />
                </div>
              </div>

              {/* Status da seleção */}
              {tempStartDate && tempEndDate && (
                <div className="text-xs text-muted-foreground text-center">
                  {tempStartDate.toLocaleDateString('pt-BR')} - {tempEndDate.toLocaleDateString('pt-BR')}
                </div>
              )}
            </div>

            {/* Preview da barra de progresso se ambas as datas estiverem definidas */}
            {tempStartDate && tempEndDate && (
              <div className="p-4 border-t">
                {(() => {
                  const progressStartDate = tempStartDate.toISOString().split('T')[0];
                  const progressEndDate = tempEndDate.toISOString().split('T')[0];
                  const currentProgress = getScheduleProgress(progressStartDate, progressEndDate);
                  
                  return (
                    <>
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                        <span>Progresso: {currentProgress}%</span>
                        <span>
                          {currentProgress < 100 ? 
                            `${100 - currentProgress}% restante` : 
                            'Finalizado'
                          }
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
                        <div 
                          className="h-full bg-green-500 rounded-full transition-all duration-300"
                          style={{ width: `${Math.min(currentProgress, 100)}%` }}
                        />
                      </div>
                    </>
                  );
                })()}
              </div>
            )}

            {/* Botões de ação */}
            <div className="p-4 border-t flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={handleCancel} className="text-xs">
                Cancelar
              </Button>
              <Button 
                size="sm" 
                onClick={handleSave}
                disabled={!tempStartDate || !tempEndDate}
                className="text-xs"
              >
                Confirmar
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      );
    }

    const progress = getScheduleProgress(task.schedule.startDate, task.schedule.endDate);

    return (
      <Popover open={isOpen} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <div className="cursor-pointer space-y-1 min-w-[120px]">
            {/* Datas do cronograma */}
            <div className="bg-green-100 hover:bg-green-200 dark:bg-green-900 dark:hover:bg-green-800 text-green-800 dark:text-green-200 px-2 py-1 rounded transition-colors">
              <span className="text-xs font-medium">
                {formatDateRange(task.schedule.startDate, task.schedule.endDate)}
              </span>
            </div>
            
            {/* Barra de progresso temporal */}
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
              <div 
                className="h-full bg-green-500 transition-all duration-500 ease-out rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
            
            {/* Texto de progresso */}
            <div className="text-[10px] text-muted-foreground text-center">
              {progress}% do tempo
            </div>
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-0" align="start">
          <div className="p-4 border-b">
            <div className="flex items-center gap-2 mb-3">
              <CalendarDays className="h-4 w-4" />
              <span className="font-medium">Editar cronograma</span>
            </div>

            {/* Campos de entrada manual */}
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <Label className="text-xs text-muted-foreground">Data Início</Label>
                <Input
                  type="date"
                  value={tempStartDate ? formatDateInput(tempStartDate) : ''}
                  onChange={(e) => {
                    const date = parseInputDate(e.target.value);
                    if (date) {
                      setTempStartDate(date);
                      if (tempEndDate && date > tempEndDate) {
                        setTempEndDate(undefined);
                      }
                    }
                  }}
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Data Fim</Label>
                <Input
                  type="date"
                  value={tempEndDate ? formatDateInput(tempEndDate) : ''}
                  onChange={(e) => {
                    const date = parseInputDate(e.target.value);
                    if (date && tempStartDate && date >= tempStartDate) {
                      setTempEndDate(date);
                    }
                  }}
                  disabled={!tempStartDate}
                  className="h-8 text-xs"
                />
              </div>
            </div>

            {/* Status da seleção */}
            {tempStartDate && tempEndDate && (
              <div className="text-xs text-muted-foreground text-center">
                {tempStartDate.toLocaleDateString('pt-BR')} - {tempEndDate.toLocaleDateString('pt-BR')}
              </div>
            )}
          </div>

          {/* Progresso atual e botões de ação */}
          <div className="p-4 border-t">
            {(() => {
              // Calcular progresso baseado nas datas temporárias se disponíveis, senão usar as originais
              const progressStartDate = tempStartDate ? tempStartDate.toISOString().split('T')[0] : task.schedule.startDate;
              const progressEndDate = tempEndDate ? tempEndDate.toISOString().split('T')[0] : task.schedule.endDate;
              const currentProgress = getScheduleProgress(progressStartDate, progressEndDate);
              
              return (
                <>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                    <span>Progresso: {currentProgress}%</span>
                    <span>
                      {currentProgress < 100 ? 
                        `${100 - currentProgress}% restante` : 
                        'Finalizado'
                      }
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
                    <div 
                      className="h-full bg-green-500 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(currentProgress, 100)}%` }}
                    />
                  </div>
                </>
              );
            })()}
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={handleCancel} className="text-xs">
                Cancelar
              </Button>
              <Button 
                size="sm" 
                onClick={handleSave}
                disabled={!tempStartDate || !tempEndDate}
                className="text-xs"
              >
                Salvar
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header com informações do projeto */}
      <div className="flex flex-col space-y-4 lg:flex-row lg:space-y-0 lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onBackToProjects}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar aos Projetos
            </Button>
          </div>
          <h1 className="flex items-center gap-3">
            <div 
              className="w-6 h-6 rounded-full"
              style={{ backgroundColor: project.color }}
            />
            {project.name}
          </h1>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-2">
              {getProjectStatusIcon(project.status)}
              <Badge variant="outline">
                {project.status === 'planning' ? 'Planejamento' :
                 project.status === 'active' ? 'Ativo' :
                 project.status === 'paused' ? 'Pausado' : 'Concluído'}
              </Badge>
            </div>
            {project.client && (
              <Badge variant="outline" className="bg-blue-50 text-blue-700">
                {project.client}
              </Badge>
            )}
            <div className="text-sm text-muted-foreground">
              Progresso: {project.progress}%
            </div>
          </div>
          <p className="text-muted-foreground text-sm mt-1">
            {project.description}
          </p>
        </div>
          <div className="flex items-center gap-2">
          {selectedTasks.length > 0 && (
            <Badge variant="secondary" className="mr-2">
              {selectedTasks.length} selecionadas
            </Badge>
          )}
          <Button variant="outline" onClick={handleOpenNewGroup}>
            <FolderPlus className="h-4 w-4 mr-2" />
            Novo Grupo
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
                  placeholder="Buscar tarefas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              {selectedTasks.length > 0 && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setSelectedTasks([])}
                >
                  Desmarcar Todas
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
                <p className="text-sm text-muted-foreground">Total Tarefas</p>
                <p className="text-2xl font-medium">{taskStats.total}</p>
              </div>
              <CheckSquare className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Em Progresso</p>
                <p className="text-2xl font-medium">{taskStats.inProgress}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Concluídas</p>
                <p className="text-2xl font-medium">{taskStats.completed}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Taxa Conclusão</p>
                <p className="text-2xl font-medium">{taskStats.completionRate}%</p>
              </div>
              <Target className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pessoas</p>
                <p className="text-2xl font-medium">{taskStats.assignees}</p>
              </div>
              <Users className="h-8 w-8 text-indigo-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grupos de Tarefas */}
      <div className="space-y-6">
        {filteredGroups.map((group) => (
          <Card key={group.id} className="overflow-hidden">
            <CardHeader 
                  className="pb-3"
                  style={{ borderTopColor: (editingGroupId === group.id ? newGroupColor : group.color), borderTopWidth: '4px' }}
                >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleToggleGroup(group.id)}
                    className="h-6 w-6 p-0"
                  >
                    {group.collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>
                  
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: (editingGroupId === group.id ? newGroupColor : group.color) }}
                  />
                  
                  <CardTitle className="text-lg">{group.name}</CardTitle>
                  
                  <Badge variant="outline">
                    {group.tasks.length} tarefa{group.tasks.length !== 1 ? 's' : ''}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleAddTask(group.id)}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Nova Tarefa
                  </Button>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleOpenEditGroup(group.id)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Editar Grupo
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        onClick={() => handleDeleteGroup(group.id)}
                        className="text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Excluir Grupo
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardHeader>

            {!group.collapsed && (
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table className="w-full table-fixed">
                    <TableHeader>
                      <TableRow className="border-b">
                        <TableHead className="w-12 px-4 border-r sticky left-0 bg-background z-10"></TableHead>
                        <TableHead className="w-12 px-4 border-r sticky left-12 bg-background z-10"></TableHead>
                        <TableHead className="w-72 px-6 border-r sticky left-24 bg-background z-10">Tarefa</TableHead>
                        <TableHead className="w-48 px-6 border-r">Status</TableHead>
                        <TableHead className="w-32 px-4 border-r">Prioridade</TableHead>
                        <TableHead className="w-40 px-4 border-r">Responsável</TableHead>
                        <TableHead className="w-40 px-4 border-r">Cronograma</TableHead>
                        <TableHead className="w-48 px-4 border-r">Dias Úteis</TableHead>
                        <TableHead className="w-96 px-6 border-r">Descrição</TableHead>
                        <TableHead className="w-20 px-4">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {flattenTasks(group.tasks).map((task) => (
                        <TableRow 
                          key={task.id} 
                          className={`border-b hover:bg-muted/50 ${
                            selectedTasks.includes(task.id) ? 'bg-blue-50 dark:bg-blue-950/20' : ''
                          }`}
                        >
                          {/* Checkbox */}
                          <TableCell className="border-r p-2 sticky left-0 bg-background z-10">
                            <Checkbox
                              checked={selectedTasks.includes(task.id)}
                              onCheckedChange={() => handleSelectTask(task.id)}
                            />
                          </TableCell>
                          
                          {/* Expansão */}
                          <TableCell className="border-r p-2 sticky left-12 bg-background z-10">
                            {task.subtasks.length > 0 && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleToggleTaskExpansion(task.id)}
                                className="h-6 w-6 p-0"
                              >
                                {task.expanded ? (
                                  <ChevronDown className="h-3 w-3" />
                                ) : (
                                  <ChevronRight className="h-3 w-3" />
                                )}
                              </Button>
                            )}
                          </TableCell>
                          
                          {/* Nome da tarefa com indentação */}
                          <TableCell className="border-r p-2 sticky left-24 bg-background z-10">
                            <div 
                              className="flex items-center gap-2"
                              style={{ paddingLeft: `${task.level * 20}px` }}
                            >
                              {task.level > 0 && <CornerDownRight className="h-3 w-3 text-muted-foreground" />}
                              <span className="truncate">{task.name}</span>
                              {task.subtasks.length > 0 && (
                                <Badge variant="outline" className="text-xs">
                                  {task.subtasks.length}
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          
                          {/* Status */}
                          <TableCell className="border-r p-2 relative overflow-hidden">
                            <div className="flex items-center gap-2 whitespace-nowrap pr-10">
                              <Select
                                value={task.status}
                                onValueChange={(value: Task['status']) => 
                                  handleTaskStatusChange(task.id, value)
                                }
                              >
                                <SelectTrigger className="h-8 min-w-[120px] flex-shrink-0">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="todo">
                                    <Badge className={getStatusColor('todo')}>
                                      A Fazer
                                    </Badge>
                                  </SelectItem>
                                  <SelectItem value="doing">
                                    <Badge className={getStatusColor('doing')}>
                                      Fazendo
                                    </Badge>
                                  </SelectItem>
                                  <SelectItem value="done">
                                    <Badge className={getStatusColor('done')}>
                                      Feito
                                    </Badge>
                                  </SelectItem>
                                  <SelectItem value="blocked">
                                    <Badge className={getStatusColor('blocked')}>Bloqueado</Badge>
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            {task.status === 'blocked' && (
                              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button variant="ghost" size="sm" onClick={() => handleOpenViewBlock(task.id)}>
                                        <Eye className="h-4 w-4" />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent className="max-w-xs">
                                      {task.blockedReason && task.blockedReason.length > 140 ? task.blockedReason.slice(0,140) + '...' : (task.blockedReason || 'Ver justificativa')}
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              </div>
                            )}
                          </TableCell>
                          
                          {/* Prioridade */}
                          <TableCell className="border-r p-2">
                            <Badge className={getPriorityColor(task.priority)}>
                              {task.priority === 'low' ? 'Baixa' :
                               task.priority === 'medium' ? 'Média' : 'Alta'}
                            </Badge>
                          </TableCell>
                          {/* Responsável */}
                          <TableCell className="border-r p-2">
                            {task.assignee || '-'}
                          </TableCell>
                          {/* Cronograma */}
                          <TableCell className="border-r p-2">
                            {task.schedule ? (
                              <TaskSchedule task={task} />
                            ) : <span className="text-muted-foreground">-</span>}
                          </TableCell>
                          {/* Dias Úteis */}
                          <TableCell className="border-r p-2">
                            {task.schedule ? (
                              <BusinessDaysInfo startDate={task.schedule.startDate} endDate={task.schedule.endDate} />
                            ) : <span className="text-muted-foreground">-</span>}
                          </TableCell>
                          {/* Descrição */}
                          <TableCell className="border-r p-2">
                            <TaskDescription description={task.description} taskName={task.name} />
                          </TableCell>
                          {/* Ações */}
                          <TableCell className="p-2">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleEditTask(task)}>
                                  <Edit className="mr-2 h-4 w-4" />
                                  Editar
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => handleDeleteTask(task.id)} className="text-destructive">
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Excluir
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                        {/* Linha de resumo do grupo */}
                        {(() => {
                          const visibleTasks = flattenTasks(group.tasks).filter(t => t.schedule && t.schedule.startDate && t.schedule.endDate);
                          if (visibleTasks.length === 0) return null;

                          // menor data de início e maior data de fim
                          const minStart = visibleTasks.reduce((acc, t) => {
                            const d = new Date(t.schedule!.startDate);
                            return acc && new Date(acc) < d ? acc : t.schedule!.startDate;
                          }, visibleTasks[0].schedule!.startDate);

                          const maxEnd = visibleTasks.reduce((acc, t) => {
                            const d = new Date(t.schedule!.endDate);
                            return acc && new Date(acc) > d ? acc : t.schedule!.endDate;
                          }, visibleTasks[0].schedule!.endDate);

                          // Somar horas/dias por tarefa
                          let totalDays = 0;
                          let totalHours = 0;
                          visibleTasks.forEach(t => {
                            const { days, hours } = calculateBusinessDaysAndHours(t.schedule!.startDate, t.schedule!.endDate);
                            if (typeof days === 'number') totalDays += days;
                            if (typeof hours === 'number') totalHours += hours;
                          });

                          return (
                            <TableRow className="bg-muted/10">
                              <TableCell className="border-r p-2" />
                              <TableCell className="border-r p-2" />
                              <TableCell className="border-r p-2">Resumo</TableCell>
                              <TableCell className="border-r p-2" />
                              <TableCell className="border-r p-2" />
                              <TableCell className="border-r p-2" />
                              <TableCell className="border-r p-2">
                                <div className="text-sm font-medium">{formatDateRange(minStart, maxEnd)}</div>
                              </TableCell>
                              <TableCell className="border-r p-2">
                                <div className="flex flex-col text-xs">
                                  <span><b>{totalDays}</b> dias úteis</span>
                                  <span><b>{totalHours}</b> horas</span>
                                </div>
                              </TableCell>
                              <TableCell className="border-r p-2" />
                              <TableCell className="p-2" />
                            </TableRow>
                          );
                        })()}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            )}
          </Card>
        ))}

        {filteredGroups.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <FolderPlus className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-medium mb-2">Nenhum grupo encontrado</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Crie seu primeiro grupo para começar a organizar as tarefas do projeto
              </p>
              <Button onClick={handleOpenNewGroup}>
                <Plus className="h-4 w-4 mr-2" />
                Criar Primeiro Grupo
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Modal Adicionar Grupo */}
      <Dialog open={isAddGroupModalOpen} onOpenChange={setIsAddGroupModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingGroupId ? 'Editar Grupo' : 'Adicionar Novo Grupo'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="groupName">Nome do Grupo</Label>
              <Input
                id="groupName"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                placeholder="Ex: Sprint 1, Backlog..."
              />
            </div>
            <div>
              <Label htmlFor="groupColor">Cor do Grupo</Label>
              <div className="flex items-center gap-3">
                <input
                  id="groupColor"
                  type="color"
                  value={newGroupColor}
                  onChange={(e) => setNewGroupColor(e.target.value)}
                  className="h-8 w-12 p-0 border rounded"
                />
                <Input
                  type="text"
                  value={newGroupColor}
                  onChange={(e) => setNewGroupColor(e.target.value)}
                  className="w-36"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddGroupModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleAddGroup}>
              {editingGroupId ? 'Salvar' : 'Criar Grupo'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

        {/* Modal justificativa de bloqueio */}
        <Dialog open={isBlockModalOpen} onOpenChange={setIsBlockModalOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Justificar Bloqueio</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="blockReason">Motivo do Bloqueio</Label>
                <Textarea
                  id="blockReason"
                  value={blockReason}
                  onChange={(e) => setBlockReason(e.target.value)}
                  placeholder="Descreva o motivo pelo qual essa tarefa está bloqueada"
                  rows={5}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => { setIsBlockModalOpen(false); setTargetTaskIdForBlock(null); setBlockReason(''); }}>
                Cancelar
              </Button>
              <Button onClick={confirmBlockTask} disabled={!blockReason.trim()}>
                Confirmar Bloqueio
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

      {/* Modal Tarefa/Subtarefa */}
      <Dialog open={isTaskModalOpen} onOpenChange={setIsTaskModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingTask ? 
                (editingTask.level > 0 ? 'Editar Subtarefa' : 'Editar Tarefa') : 
                (isCreatingSubtask ? 'Nova Subtarefa' : 'Nova Tarefa')
              }
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="taskName">
                {isCreatingSubtask ? 'Nome da Subtarefa' : 'Nome da Tarefa'}
              </Label>
              <Input
                id="taskName"
                value={taskForm.name}
                onChange={(e) => setTaskForm(prev => ({ ...prev, name: e.target.value }))}
                placeholder={isCreatingSubtask ? "Digite o nome da subtarefa..." : "Digite o nome da tarefa..."}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="taskStatus">Status</Label>
                <Select
                  value={taskForm.status}
                  onValueChange={(value: Task['status']) => setTaskForm(prev => ({ ...prev, status: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todo">Para Fazer</SelectItem>
                    <SelectItem value="doing">Fazendo</SelectItem>
                    <SelectItem value="done">Concluído</SelectItem>
                    <SelectItem value="blocked">Bloqueado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="taskPriority">Prioridade</Label>
                <Select
                  value={taskForm.priority}
                  onValueChange={(value: Task['priority']) => setTaskForm(prev => ({ ...prev, priority: value }))}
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
            </div>
            {taskForm.status === 'blocked' && (
              <div>
                <Label htmlFor="taskBlockedReason">Justificativa do Bloqueio</Label>
                <Textarea
                  id="taskBlockedReason"
                  value={taskForm.blockedReason || ''}
                  onChange={(e) => setTaskForm(prev => ({ ...prev, blockedReason: e.target.value }))}
                  placeholder="Descreva o motivo pelo qual essa tarefa está bloqueada"
                  rows={4}
                />
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="taskAssignee">Responsável</Label>
                <Select
                  value={taskForm.assignee}
                  onValueChange={(value) => setTaskForm(prev => ({ ...prev, assignee: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecionar responsável..." />
                  </SelectTrigger>
                  <SelectContent>
                    {project.teamMembers.map((member) => (
                      <SelectItem key={member} value={member}>
                        {member}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="taskDueDate">Data de Entrega</Label>
                <Input
                  id="taskDueDate"
                  type="date"
                  value={taskForm.dueDate}
                  onChange={(e) => setTaskForm(prev => ({ ...prev, dueDate: e.target.value }))}
                />
              </div>
            </div>
            
            {/* Seção de Cronograma */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Cronograma</Label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="scheduleStartDate" className="text-xs text-muted-foreground">Data de Início</Label>
                  <Input
                    id="scheduleStartDate"
                    type="date"
                    value={taskForm.scheduleStartDate}
                    onChange={(e) => setTaskForm(prev => ({ ...prev, scheduleStartDate: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="scheduleEndDate" className="text-xs text-muted-foreground">Data de Fim</Label>
                  <Input
                    id="scheduleEndDate"
                    type="date"
                    value={taskForm.scheduleEndDate}
                    onChange={(e) => setTaskForm(prev => ({ ...prev, scheduleEndDate: e.target.value }))}
                    disabled={!taskForm.scheduleStartDate}
                    min={taskForm.scheduleStartDate}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <Label htmlFor="taskDescription">Descrição</Label>
              <Textarea
                id="taskDescription"
                value={taskForm.description}
                onChange={(e) => setTaskForm(prev => ({ ...prev, description: e.target.value }))}
                placeholder={isCreatingSubtask ? "Descreva a subtarefa..." : "Descreva a tarefa..."}
                rows={3}
              />
            </div>
          </div>
            <DialogFooter>
            <Button variant="outline" onClick={() => setIsTaskModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSaveTask} disabled={taskForm.status === 'blocked' && !(taskForm.blockedReason && taskForm.blockedReason.trim())}>
              {editingTask ? 'Salvar' : (isCreatingSubtask ? 'Criar Subtarefa' : 'Criar Tarefa')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal para visualizar justificativa de bloqueio */}
      <Dialog open={isViewBlockModalOpen} onOpenChange={setIsViewBlockModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Justificativa do Bloqueio</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-sm text-muted-foreground">Motivo</Label>
              <div className="p-3 bg-gray-50 rounded border text-sm">
                {viewBlockReason || 'Nenhuma justificativa registrada.'}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewBlockModalOpen(false)}>Fechar</Button>
            <Button className="text-destructive" onClick={() => viewingTaskId && handleUnblockTask(viewingTaskId)}>Desbloquear</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};