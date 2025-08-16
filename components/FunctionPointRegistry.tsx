import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Checkbox } from './ui/checkbox';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { Separator } from './ui/separator';
import { 
  Plus, Database, FileText, Users, Calendar, Settings, 
  Edit, Trash2, Eye, MoreHorizontal, History, Download,
  Calculator, AlertTriangle, Clock, User, Building,
  Search, Filter, BookOpen, Archive, RotateCcw,
  CheckCircle, XCircle, AlertCircle, Info, Menu, X,
  Copy, Save, RefreshCw, FileDown, Upload, Target, BarChart3,
  ArrowRight, ArrowLeft, Edit2, Pencil
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from './ui/dropdown-menu';
import { toast } from 'sonner';

// IFPUG Types and Interfaces
export interface FunctionPointEntry {
  id: string;
  projectId: string;
  functionalityName: string;
  description: string;
  module: string;
  epic?: string;
  
  // Metadata
  countingDate: string;
  countedBy: string;
  reviewer?: string;
  reviewDate?: string;
  
  // Function Point Components
  functionComponents: FunctionComponent[];
  
  // Calculations
  totalUFP: number;
  totalEffort: number;
  totalCost: number;
  
  // Configuration
  hourlyRate: number;
  productivityRate: number; // horas/UFP
  workType: string;
  
  // Status and Control
  status: 'draft' | 'pending_review' | 'approved' | 'rejected';
  justification?: string;
  attachments?: string[];
  
  // Audit
  createdAt: string;
  updatedAt: string;
  version: number;
  history: AuditEntry[];
}

export interface FunctionComponent {
  id: string;
  type: 'ILF' | 'EIF' | 'EI' | 'EO' | 'EQ';
  name: string;
  description: string;
  dets: number; // Data Element Types
  ftrs: number; // File Type Referenced (EI/EO/EQ) ou RETs (Record Element Types para ILF/EIF)
  complexity: 'low' | 'medium' | 'high';
  ufp: number; // Unadjusted Function Points
  isDuplicate?: boolean; // Para controle de duplicação de ILF/EIF
  duplicateReference?: string; // Referência ao ILF/EIF original
  notes?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  client: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'paused';
  
  // Accumulated metrics
  totalFunctionalities: number;
  totalUFP: number;
  totalEffort: number;
  totalCost: number;
  
  // ILF/EIF registry for duplicate control
  registeredILF: string[];
  registeredEIF: string[];
}

export interface ProductivityConfig {
  id: string;
  workType: string;
  hoursPerUFP: number;
  description: string;
  isActive: boolean;
}

export interface AuditEntry {
  id: string;
  action: 'created' | 'updated' | 'approved' | 'rejected' | 'deleted' | 'component_added' | 'component_removed' | 'component_updated';
  description: string;
  author: string;
  timestamp: string;
  version: number;
  changes?: any;
}

// IFPUG Official Complexity Matrix
const IFPUG_MATRIX = {
  ILF: {
    low: { minRETs: 1, maxRETs: 1, minDETs: 1, maxDETs: 19, ufp: 7 },
    medium: { minRETs: 2, maxRETs: 5, minDETs: 1, maxDETs: 50, ufp: 10 },
    high: { minRETs: 6, maxRETs: 999, minDETs: 1, maxDETs: 999, ufp: 15 }
  },
  EIF: {
    low: { minRETs: 1, maxRETs: 1, minDETs: 1, maxDETs: 19, ufp: 5 },
    medium: { minRETs: 2, maxRETs: 5, minDETs: 1, maxDETs: 50, ufp: 7 },
    high: { minRETs: 6, maxRETs: 999, minDETs: 1, maxDETs: 999, ufp: 10 }
  },
  EI: {
    low: { minFTRs: 0, maxFTRs: 1, minDETs: 1, maxDETs: 4, ufp: 3 },
    medium: { minFTRs: 0, maxFTRs: 2, minDETs: 5, maxDETs: 15, ufp: 4 },
    high: { minFTRs: 3, maxFTRs: 999, minDETs: 16, maxDETs: 999, ufp: 6 }
  },
  EO: {
    low: { minFTRs: 0, maxFTRs: 1, minDETs: 1, maxDETs: 5, ufp: 4 },
    medium: { minFTRs: 2, maxFTRs: 3, minDETs: 6, maxDETs: 19, ufp: 5 },
    high: { minFTRs: 4, maxFTRs: 999, minDETs: 20, maxDETs: 999, ufp: 7 }
  },
  EQ: {
    low: { minFTRs: 0, maxFTRs: 1, minDETs: 1, maxDETs: 5, ufp: 3 },
    medium: { minFTRs: 2, maxFTRs: 3, minDETs: 6, maxDETs: 19, ufp: 4 },
    high: { minFTRs: 4, maxFTRs: 999, minDETs: 20, maxDETs: 999, ufp: 6 }
  }
};

const FUNCTION_TYPES = {
  ILF: { 
    label: 'ILF - Internal Logical File', 
    description: 'Arquivo lógico interno mantido pelo sistema',
    color: 'bg-blue-100 text-blue-800',
    icon: '🗃️'
  },
  EIF: { 
    label: 'EIF - External Interface File', 
    description: 'Arquivo de interface externa de outro sistema',
    color: 'bg-green-100 text-green-800',
    icon: '🔗'
  },
  EI: { 
    label: 'EI - External Input', 
    description: 'Entrada externa que mantém ou altera ILF/EIF',
    color: 'bg-purple-100 text-purple-800',
    icon: '📝'
  },
  EO: { 
    label: 'EO - External Output', 
    description: 'Saída externa com dados processados',
    color: 'bg-orange-100 text-orange-800',
    icon: '📊'
  },
  EQ: { 
    label: 'EQ - External Inquiry', 
    description: 'Consulta externa simples sem processamento',
    color: 'bg-cyan-100 text-cyan-800',
    icon: '🔍'
  }
};

const COMPLEXITY_LABELS = {
  low: { label: 'Baixa', color: 'bg-green-100 text-green-800' },
  medium: { label: 'Média', color: 'bg-yellow-100 text-yellow-800' },
  high: { label: 'Alta', color: 'bg-red-100 text-red-800' }
};

const STATUS_CONFIG = {
  draft: { label: 'Rascunho', color: 'bg-gray-100 text-gray-800', icon: Edit },
  pending_review: { label: 'Aguardando Revisão', color: 'bg-yellow-100 text-yellow-800', icon: Clock },
  approved: { label: 'Aprovado', color: 'bg-green-100 text-green-800', icon: CheckCircle },
  rejected: { label: 'Rejeitado', color: 'bg-red-100 text-red-800', icon: XCircle }
};

// Mock Data - Following IFPUG Standards
const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Sistema E-commerce Web',
    description: 'Plataforma completa de vendas online com gestão de produtos, pedidos e clientes',
    client: 'TechCorp Solutions',
    startDate: '2024-01-15',
    status: 'active',
    totalFunctionalities: 8,
    totalUFP: 145,
    totalEffort: 1160,
    totalCost: 92800,
    registeredILF: ['Produto', 'Cliente', 'Pedido'],
    registeredEIF: ['CEP_API', 'Pagamento_Gateway']
  },
  {
    id: '2',
    name: 'App Mobile Delivery',
    description: 'Aplicativo mobile para delivery de comida com geolocalização',
    client: 'FoodTech Startup',
    startDate: '2024-02-01',
    status: 'active',
    totalFunctionalities: 12,
    totalUFP: 203,
    totalEffort: 2030,
    totalCost: 162400,
    registeredILF: ['Restaurante', 'Cardapio', 'Entregador'],
    registeredEIF: ['Maps_API', 'Payment_API']
  }
];

const mockProductivityConfigs: ProductivityConfig[] = [
  { id: '1', workType: 'Web CRUD Simples', hoursPerUFP: 6, description: 'Desenvolvimento web básico com operações CRUD', isActive: true },
  { id: '2', workType: 'Web CRUD Complexo', hoursPerUFP: 8, description: 'Desenvolvimento web com regras de negócio complexas', isActive: true },
  { id: '3', workType: 'Mobile App Nativo', hoursPerUFP: 10, description: 'Desenvolvimento mobile nativo iOS/Android', isActive: true },
  { id: '4', workType: 'Sistema Enterprise', hoursPerUFP: 12, description: 'Sistema corporativo com alta complexidade', isActive: true },
  { id: '5', workType: 'API/Integração', hoursPerUFP: 5, description: 'Desenvolvimento de APIs e integrações', isActive: true },
  { id: '6', workType: 'Migração de Dados', hoursPerUFP: 4, description: 'Migração e transformação de dados', isActive: false }
];

const mockFunctionPoints: FunctionPointEntry[] = [
  {
    id: '1',
    projectId: '1',
    functionalityName: 'Cadastro de Produtos',
    description: 'Tela completa para cadastrar, editar, consultar e excluir produtos do catálogo, incluindo upload de imagens, categorização e controle de estoque.',
    module: 'Catálogo',
    epic: 'Gestão de Produtos',
    countingDate: '2024-12-01',
    countedBy: 'João Silva - Analista de PF',
    reviewer: 'Maria Santos - Coordenadora Técnica',
    reviewDate: '2024-12-03',
    functionComponents: [
      {
        id: '1',
        type: 'ILF',
        name: 'Arquivo de Produtos',
        description: 'Tabela principal com dados dos produtos (código, nome, descrição, preço, categoria, estoque, imagens)',
        dets: 15,
        ftrs: 2,
        complexity: 'medium',
        ufp: 10,
        isDuplicate: false,
        notes: 'Considera campos: código, nome, descrição, preço, categoria, subcategoria, marca, peso, dimensões, estoque_atual, estoque_minimo, data_cadastro, ativo, observações, url_imagem'
      },
      {
        id: '2',
        type: 'EI',
        name: 'Incluir Produto',
        description: 'Funcionalidade para cadastrar novo produto com validações de negócio',
        dets: 12,
        ftrs: 2,
        complexity: 'medium',
        ufp: 4,
        notes: 'Valida campos obrigatórios, duplicidade de código, categoria válida'
      },
      {
        id: '3',
        type: 'EI',
        name: 'Alterar Produto',
        description: 'Funcionalidade para editar dados do produto existente',
        dets: 12,
        ftrs: 2,
        complexity: 'medium',
        ufp: 4,
        notes: 'Mesmos campos do incluir, com validações de integridade'
      },
      {
        id: '4',
        type: 'EO',
        name: 'Relatório de Produtos',
        description: 'Listagem de produtos com filtros e totalização por categoria',
        dets: 8,
        ftrs: 2,
        complexity: 'medium',
        ufp: 5,
        notes: 'Exibe dados formatados com totalizações'
      },
      {
        id: '5',
        type: 'EQ',
        name: 'Consultar Produto',
        description: 'Busca e exibição de dados do produto por código ou nome',
        dets: 6,
        ftrs: 1,
        complexity: 'medium',
        ufp: 4,
        notes: 'Consulta simples sem processamento adicional'
      }
    ],
    totalUFP: 27,
    totalEffort: 216,
    totalCost: 17280,
    hourlyRate: 80,
    productivityRate: 8,
    workType: 'Web CRUD Complexo',
    status: 'approved',
    justification: 'Funcionalidade essencial para o sistema de e-commerce. Complexidade média devido às validações de negócio e controle de estoque.',
    createdAt: '2024-12-01T09:00:00Z',
    updatedAt: '2024-12-03T14:30:00Z',
    version: 2,
    history: [
      {
        id: '1',
        action: 'created',
        description: 'Cadastro inicial da funcionalidade de produtos',
        author: 'João Silva',
        timestamp: '2024-12-01T09:00:00Z',
        version: 1
      },
      {
        id: '2',
        action: 'component_added',
        description: 'Adicionado EO - Relatório de Produtos',
        author: 'João Silva',
        timestamp: '2024-12-01T11:30:00Z',
        version: 1
      },
      {
        id: '3',
        action: 'approved',
        description: 'Aprovado após revisão técnica - ajustados DETs do ILF',
        author: 'Maria Santos',
        timestamp: '2024-12-03T14:30:00Z',
        version: 2
      }
    ]
  }
];

// Helper Functions
const calculateComplexity = (type: FunctionComponent['type'], dets: number, ftrs: number): 'low' | 'medium' | 'high' => {
  const matrix = IFPUG_MATRIX[type];
  
  if (type === 'ILF' || type === 'EIF') {
    // Para ILF/EIF, ftrs representa RETs
    if (ftrs >= matrix.low.minRETs && ftrs <= matrix.low.maxRETs && dets >= matrix.low.minDETs && dets <= matrix.low.maxDETs) {
      return 'low';
    } else if (ftrs >= matrix.medium.minRETs && ftrs <= matrix.medium.maxRETs && dets >= matrix.medium.minDETs && dets <= matrix.medium.maxDETs) {
      return 'medium';
    } else {
      return 'high';
    }
  } else {
    // Para EI/EO/EQ, ftrs representa FTRs
    if (ftrs >= matrix.low.minFTRs && ftrs <= matrix.low.maxFTRs && dets >= matrix.low.minDETs && dets <= matrix.low.maxDETs) {
      return 'low';
    } else if (ftrs >= matrix.medium.minFTRs && ftrs <= matrix.medium.maxFTRs && dets >= matrix.medium.minDETs && dets <= matrix.medium.maxDETs) {
      return 'medium';
    } else {
      return 'high';
    }
  }
};

const getUFPByTypeAndComplexity = (type: FunctionComponent['type'], complexity: 'low' | 'medium' | 'high'): number => {
  return IFPUG_MATRIX[type][complexity].ufp;
};

const checkForDuplicateILF_EIF = (project: Project, type: 'ILF' | 'EIF', name: string): boolean => {
  if (type === 'ILF') {
    return project.registeredILF.includes(name);
  } else if (type === 'EIF') {
    return project.registeredEIF.includes(name);
  }
  return false;
};

export function FunctionPointRegistry() {
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [functionPoints, setFunctionPoints] = useState<FunctionPointEntry[]>(mockFunctionPoints);
  const [productivityConfigs, setProductivityConfigs] = useState<ProductivityConfig[]>(mockProductivityConfigs);
  
  // State
  const [selectedProject, setSelectedProject] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [workTypeFilter, setWorkTypeFilter] = useState<string>('all');
  const [isCreating, setIsCreating] = useState(false);
  const [selectedFunctionPoint, setSelectedFunctionPoint] = useState<FunctionPointEntry | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [showReports, setShowReports] = useState(false);

  // Filtered data
  const filteredFunctionPoints = useMemo(() => {
    return functionPoints.filter(fp => {
      const matchesProject = selectedProject === 'all' || fp.projectId === selectedProject;
      const matchesSearch = fp.functionalityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           fp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           fp.module.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || fp.status === statusFilter;
      const matchesWorkType = workTypeFilter === 'all' || fp.workType === workTypeFilter;
      
      return matchesProject && matchesSearch && matchesStatus && matchesWorkType;
    });
  }, [functionPoints, selectedProject, searchTerm, statusFilter, workTypeFilter]);

  // Statistics
  const stats = useMemo(() => {
    const total = functionPoints.length;
    const approved = functionPoints.filter(fp => fp.status === 'approved').length;
    const pending = functionPoints.filter(fp => fp.status === 'pending_review').length;
    const totalUFP = functionPoints.filter(fp => fp.status === 'approved').reduce((sum, fp) => sum + fp.totalUFP, 0);
    const totalEffort = functionPoints.filter(fp => fp.status === 'approved').reduce((sum, fp) => sum + fp.totalEffort, 0);
    const totalCost = functionPoints.filter(fp => fp.status === 'approved').reduce((sum, fp) => sum + fp.totalCost, 0);
    
    return { total, approved, pending, totalUFP, totalEffort, totalCost };
  }, [functionPoints]);

  // Helper function to recalculate totals
  const recalculateTotals = (components: FunctionComponent[], productivityRate: number, hourlyRate: number) => {
    const totalUFP = components.reduce((sum, fc) => sum + fc.ufp, 0);
    const totalEffort = totalUFP * productivityRate;
    const totalCost = totalEffort * hourlyRate;
    return { totalUFP, totalEffort, totalCost };
  };

  // Handlers
  const handleCreateFunctionPoint = (fpData: Partial<FunctionPointEntry>) => {
    const newId = Date.now().toString();
    const now = new Date().toISOString();
    
    const newFP: FunctionPointEntry = {
      id: newId,
      projectId: fpData.projectId || '',
      functionalityName: fpData.functionalityName || '',
      description: fpData.description || '',
      module: fpData.module || '',
      epic: fpData.epic,
      countingDate: fpData.countingDate || new Date().toISOString().split('T')[0],
      countedBy: fpData.countedBy || 'Usuário Atual',
      functionComponents: fpData.functionComponents || [],
      totalUFP: 0,
      totalEffort: 0,
      totalCost: 0,
      hourlyRate: fpData.hourlyRate || 80,
      productivityRate: fpData.productivityRate || 8,
      workType: fpData.workType || 'Web CRUD Simples',
      status: 'draft',
      justification: fpData.justification,
      createdAt: now,
      updatedAt: now,
      version: 1,
      history: [{
        id: '1',
        action: 'created',
        description: 'Cadastro inicial da funcionalidade',
        author: fpData.countedBy || 'Usuário Atual',
        timestamp: now,
        version: 1
      }]
    };

    // Calculate totals
    const totals = recalculateTotals(
      fpData.functionComponents || [], 
      newFP.productivityRate, 
      newFP.hourlyRate
    );
    newFP.totalUFP = totals.totalUFP;
    newFP.totalEffort = totals.totalEffort;
    newFP.totalCost = totals.totalCost;

    setFunctionPoints([...functionPoints, newFP]);
    setIsCreating(false);
    toast.success('Funcionalidade cadastrada com sucesso!');
  };

  const handleUpdateFunctionPoint = (fpId: string, updates: Partial<FunctionPointEntry>) => {
    const now = new Date().toISOString();
    
    setFunctionPoints(functionPoints.map(fp => {
      if (fp.id === fpId) {
        const updated = { 
          ...fp, 
          ...updates, 
          updatedAt: now,
          version: fp.version + 1
        };

        // Recalculate totals if components, productivity or hourly rate changed
        if (updates.functionComponents || updates.productivityRate || updates.hourlyRate) {
          const components = updates.functionComponents || fp.functionComponents;
          const productivityRate = updates.productivityRate !== undefined ? updates.productivityRate : fp.productivityRate;
          const hourlyRate = updates.hourlyRate !== undefined ? updates.hourlyRate : fp.hourlyRate;
          
          const totals = recalculateTotals(components, productivityRate, hourlyRate);
          updated.totalUFP = totals.totalUFP;
          updated.totalEffort = totals.totalEffort;
          updated.totalCost = totals.totalCost;
        }

        // Add history entry
        const changeDescription = Object.keys(updates).map(key => {
          switch(key) {
            case 'functionalityName': return 'Nome da funcionalidade alterado';
            case 'description': return 'Descrição alterada';
            case 'functionComponents': return 'Componentes de função atualizados';
            case 'status': return `Status alterado para ${STATUS_CONFIG[updates.status as keyof typeof STATUS_CONFIG]?.label}`;
            case 'productivityRate': return 'Produtividade alterada';
            case 'hourlyRate': return 'Valor da hora alterado';
            case 'workType': return 'Tipo de trabalho alterado';
            default: return `${key} alterado`;
          }
        }).join(', ');

        updated.history = [...fp.history, {
          id: Date.now().toString(),
          action: 'updated',
          description: changeDescription,
          author: 'Usuário Atual',
          timestamp: now,
          version: updated.version
        }];

        return updated;
      }
      return fp;
    }));

    if (selectedFunctionPoint && selectedFunctionPoint.id === fpId) {
      const updatedFp = functionPoints.find(fp => fp.id === fpId);
      if (updatedFp) {
        setSelectedFunctionPoint(prev => prev ? { ...prev, ...updates } : null);
      }
    }

    toast.success('Funcionalidade atualizada com sucesso!');
  };

  const handleDeleteFunctionPoint = (fpId: string) => {
    setFunctionPoints(functionPoints.filter(fp => fp.id !== fpId));
    if (selectedFunctionPoint?.id === fpId) {
      setSelectedFunctionPoint(null);
    }
    toast.success('Funcionalidade excluída com sucesso!');
  };

  const handleApprove = (fpId: string, reviewer: string) => {
    handleUpdateFunctionPoint(fpId, {
      status: 'approved',
      reviewer,
      reviewDate: new Date().toISOString().split('T')[0]
    });
    toast.success('Funcionalidade aprovada!');
  };

  const handleReject = (fpId: string, reviewer: string, reason: string) => {
    handleUpdateFunctionPoint(fpId, {
      status: 'rejected',
      reviewer,
      reviewDate: new Date().toISOString().split('T')[0],
      justification: reason
    });
    toast.success('Funcionalidade rejeitada!');
  };

  const exportToCSV = () => {
    const csvData = filteredFunctionPoints.map(fp => ({
      'Nome da Funcionalidade': fp.functionalityName,
      'Projeto': projects.find(p => p.id === fp.projectId)?.name || 'N/A',
      'Módulo': fp.module,
      'Épico': fp.epic || 'N/A',
      'Componentes': fp.functionComponents.length,
      'UFP Total': fp.totalUFP,
      'Esforço (h)': fp.totalEffort,
      'Custo (R$)': fp.totalCost.toFixed(2),
      'Status': STATUS_CONFIG[fp.status].label,
      'Responsável': fp.countedBy,
      'Revisor': fp.reviewer || 'N/A',
      'Data Contagem': fp.countingDate,
      'Tipo de Trabalho': fp.workType,
      'Produtividade (h/UFP)': fp.productivityRate
    }));

    const csvContent = [
      Object.keys(csvData[0] || {}).join(','),
      ...csvData.map(row => Object.values(row).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `pontos-funcao-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success('Relatório exportado com sucesso!');
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:items-center md:justify-between">
        <div className="min-w-0">
          <h1 className="text-xl md:text-2xl">Sistema de Pontos de Função IFPUG</h1>
          <p className="text-muted-foreground text-sm">
            Registro técnico de funcionalidades seguindo metodologia oficial IFPUG
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={exportToCSV} size="sm" className="w-full sm:w-auto">
            <Download className="h-4 w-4 mr-2" />
            Exportar CSV
          </Button>
          <Button variant="outline" onClick={() => setShowReports(true)} size="sm" className="w-full sm:w-auto">
            <BarChart3 className="h-4 w-4 mr-2" />
            Relatórios
          </Button>
          <Button variant="outline" onClick={() => setShowConfig(true)} size="sm" className="w-full sm:w-auto">
            <Settings className="h-4 w-4 mr-2" />
            Configurações
          </Button>
          <Button onClick={() => setIsCreating(true)} size="sm" className="w-full sm:w-auto">
            <Plus className="h-4 w-4 mr-2" />
            Nova Funcionalidade
          </Button>
        </div>
      </div>

      {/* Statistics Dashboard */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-medium text-blue-600">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Total de Funcionalidades</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-medium text-green-600">{stats.approved}</div>
            <div className="text-sm text-muted-foreground">Aprovadas</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-medium text-yellow-600">{stats.pending}</div>
            <div className="text-sm text-muted-foreground">Pendentes</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-medium text-purple-600">{stats.totalUFP}</div>
            <div className="text-sm text-muted-foreground">UFP Total</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-medium text-indigo-600">{stats.totalEffort}h</div>
            <div className="text-sm text-muted-foreground">Esforço Total</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-medium text-emerald-600">
              R$ {stats.totalCost.toLocaleString('pt-BR')}
            </div>
            <div className="text-sm text-muted-foreground">Custo Total</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar funcionalidades, descrições ou módulos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <Select value={selectedProject} onValueChange={setSelectedProject}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos os Projetos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os Projetos</SelectItem>
                  {projects.map(project => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos os Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os Status</SelectItem>
                  {Object.entries(STATUS_CONFIG).map(([key, config]) => (
                    <SelectItem key={key} value={key}>{config.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={workTypeFilter} onValueChange={setWorkTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Tipo de Trabalho" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os Tipos</SelectItem>
                  {productivityConfigs.filter(pc => pc.isActive).map(config => (
                    <SelectItem key={config.id} value={config.workType}>
                      {config.workType}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedProject('all');
                  setStatusFilter('all');
                  setWorkTypeFilter('all');
                }}
                className="w-full lg:col-span-2"
              >
                <X className="h-4 w-4 mr-2" />
                Limpar Filtros
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content */}
      {selectedFunctionPoint ? (
        <FunctionPointDetails
          functionPoint={selectedFunctionPoint}
          projects={projects}
          productivityConfigs={productivityConfigs}
          onUpdate={handleUpdateFunctionPoint}
          onApprove={handleApprove}
          onReject={handleReject}
          onBack={() => setSelectedFunctionPoint(null)}
        />
      ) : (
        <FunctionPointList
          functionPoints={filteredFunctionPoints}
          projects={projects}
          onSelect={setSelectedFunctionPoint}
          onDelete={handleDeleteFunctionPoint}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      )}

      {/* Dialogs */}
      <Dialog open={isCreating} onOpenChange={setIsCreating}>
        <DialogContent className="w-[95vw] max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Cadastrar Nova Funcionalidade</DialogTitle>
          </DialogHeader>
          <CompleteFunctionPointForm 
            projects={projects}
            productivityConfigs={productivityConfigs}
            onSubmit={handleCreateFunctionPoint}
            onCancel={() => setIsCreating(false)}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showConfig} onOpenChange={setShowConfig}>
        <DialogContent className="w-[95vw] max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Configurações de Produtividade</DialogTitle>
          </DialogHeader>
          <ProductivityConfigPanel 
            configs={productivityConfigs}
            onUpdate={setProductivityConfigs}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showReports} onOpenChange={setShowReports}>
        <DialogContent className="w-[95vw] max-w-5xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Relatórios e Análises</DialogTitle>
          </DialogHeader>
          <ReportsPanel 
            functionPoints={filteredFunctionPoints}
            projects={projects}
            stats={stats}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Complete Function Point Form - NEW IMPLEMENTATION
function CompleteFunctionPointForm({
  projects,
  productivityConfigs,
  onSubmit,
  onCancel
}: {
  projects: Project[];
  productivityConfigs: ProductivityConfig[];
  onSubmit: (fpData: Partial<FunctionPointEntry>) => void;
  onCancel: () => void;
}) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    projectId: '',
    functionalityName: '',
    description: '',
    module: '',
    epic: '',
    countedBy: 'Analista de Pontos de Função',
    workType: 'Web CRUD Simples',
    hourlyRate: 80,
    productivityRate: 8,
    justification: ''
  });

  const [functionComponents, setFunctionComponents] = useState<FunctionComponent[]>([]);
  const [showComponentDialog, setShowComponentDialog] = useState(false);

  // Calculate totals
  const totals = useMemo(() => {
    const totalUFP = functionComponents.reduce((sum, fc) => sum + fc.ufp, 0);
    const totalEffort = totalUFP * formData.productivityRate;
    const totalCost = totalEffort * formData.hourlyRate;
    return { totalUFP, totalEffort, totalCost };
  }, [functionComponents, formData.productivityRate, formData.hourlyRate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.functionalityName.trim()) {
      toast.error('Nome da funcionalidade é obrigatório');
      return;
    }
    
    if (!formData.projectId) {
      toast.error('Projeto é obrigatório');
      return;
    }
    
    if (!formData.description.trim()) {
      toast.error('Descrição é obrigatória');
      return;
    }
    
    if (!formData.module.trim()) {
      toast.error('Módulo é obrigatório');
      return;
    }

    if (functionComponents.length === 0) {
      toast.error('Pelo menos um componente de função deve ser adicionado');
      return;
    }

    onSubmit({
      ...formData,
      functionComponents,
      totalUFP: totals.totalUFP,
      totalEffort: totals.totalEffort,
      totalCost: totals.totalCost
    });
  };

  const addComponent = (component: Omit<FunctionComponent, 'id'>) => {
    const newComponent: FunctionComponent = {
      ...component,
      id: Date.now().toString()
    };
    setFunctionComponents([...functionComponents, newComponent]);
    setShowComponentDialog(false);
    toast.success('Componente adicionado com sucesso!');
  };

  const removeComponent = (componentId: string) => {
    setFunctionComponents(functionComponents.filter(fc => fc.id !== componentId));
    toast.success('Componente removido!');
  };

  const updateProductivity = (workType: string) => {
    const config = productivityConfigs.find(pc => pc.workType === workType);
    if (config) {
      setFormData({
        ...formData,
        workType,
        productivityRate: config.hoursPerUFP
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                currentStep >= step 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted text-muted-foreground'
              }`}>
                {step}
              </div>
              {step < 3 && (
                <div className={`w-12 h-0.5 ml-2 ${
                  currentStep > step ? 'bg-primary' : 'bg-muted'
                }`} />
              )}
            </div>
          ))}
        </div>
        <Badge variant="outline">
          {currentStep === 1 ? 'Informações Básicas' :
           currentStep === 2 ? 'Componentes de Função' :
           'Revisão e Finalização'}
        </Badge>
      </div>

      <Separator />

      <form onSubmit={handleSubmit}>
        {/* Step 1: Basic Information */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-4">Informações Básicas da Funcionalidade</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Projeto *</Label>
                  <Select value={formData.projectId} onValueChange={(value) => setFormData({...formData, projectId: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o projeto" />
                    </SelectTrigger>
                    <SelectContent>
                      {projects.map(project => (
                        <SelectItem key={project.id} value={project.id}>
                          <div>
                            <div className="font-medium">{project.name}</div>
                            <div className="text-xs text-muted-foreground">{project.client}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Responsável pela Contagem *</Label>
                  <Input 
                    value={formData.countedBy}
                    onChange={(e) => setFormData({...formData, countedBy: e.target.value})}
                    placeholder="Nome do analista responsável"
                  />
                </div>

                <div className="md:col-span-2">
                  <Label>Nome da Funcionalidade/Tela *</Label>
                  <Input 
                    value={formData.functionalityName}
                    onChange={(e) => setFormData({...formData, functionalityName: e.target.value})}
                    placeholder="Ex: Cadastro de Produtos, Relatório de Vendas..."
                  />
                </div>

                <div className="md:col-span-2">
                  <Label>Descrição Detalhada *</Label>
                  <Textarea 
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Descreva em detalhes a funcionalidade, suas regras de negócio, validações e comportamentos esperados..."
                    rows={4}
                  />
                </div>

                <div>
                  <Label>Módulo/Sistema *</Label>
                  <Input 
                    value={formData.module}
                    onChange={(e) => setFormData({...formData, module: e.target.value})}
                    placeholder="Ex: Cadastros, Vendas, Financeiro, Relatórios"
                  />
                </div>

                <div>
                  <Label>Épico (opcional)</Label>
                  <Input 
                    value={formData.epic}
                    onChange={(e) => setFormData({...formData, epic: e.target.value})}
                    placeholder="Ex: Gestão de Produtos, Processo de Vendas"
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-4">Configurações de Produtividade</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label>Tipo de Trabalho</Label>
                  <Select value={formData.workType} onValueChange={updateProductivity}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {productivityConfigs.filter(pc => pc.isActive).map(config => (
                        <SelectItem key={config.id} value={config.workType}>
                          <div>
                            <div className="font-medium">{config.workType}</div>
                            <div className="text-xs text-muted-foreground">{config.description}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Produtividade (h/UFP)</Label>
                  <Input 
                    type="number"
                    step="0.5"
                    value={formData.productivityRate}
                    onChange={(e) => setFormData({...formData, productivityRate: Number(e.target.value)})}
                  />
                </div>

                <div>
                  <Label>Valor da Hora (R$)</Label>
                  <Input 
                    type="number"
                    value={formData.hourlyRate}
                    onChange={(e) => setFormData({...formData, hourlyRate: Number(e.target.value)})}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <Button 
                type="button" 
                onClick={() => setCurrentStep(2)}
                disabled={!formData.functionalityName || !formData.projectId || !formData.description || !formData.module}
              >
                Próximo: Componentes de Função
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Function Components */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Componentes de Função IFPUG</h3>
              <Button 
                type="button" 
                onClick={() => setShowComponentDialog(true)}
                variant="outline"
              >
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Componente
              </Button>
            </div>

            {functionComponents.length > 0 ? (
              <div className="space-y-4">
                {functionComponents.map((component) => {
                  const typeConfig = FUNCTION_TYPES[component.type];
                  const complexityConfig = COMPLEXITY_LABELS[component.complexity];
                  
                  return (
                    <Card key={component.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-lg">{typeConfig.icon}</span>
                              <Badge className={typeConfig.color}>{component.type}</Badge>
                              <h4 className="font-medium">{component.name}</h4>
                              <Badge className={complexityConfig.color}>{complexityConfig.label}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{component.description}</p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">DETs:</span>
                                <span className="ml-2 font-medium">{component.dets}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">
                                  {component.type === 'ILF' || component.type === 'EIF' ? 'RETs:' : 'FTRs:'}
                                </span>
                                <span className="ml-2 font-medium">{component.ftrs}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">UFP:</span>
                                <span className="ml-2 font-medium text-blue-600">{component.ufp}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Status:</span>
                                <span className="ml-2">
                                  {component.isDuplicate ? (
                                    <Badge variant="outline" className="text-xs">Duplicata</Badge>
                                  ) : (
                                    <Badge variant="outline" className="text-xs text-green-600">Original</Badge>
                                  )}
                                </span>
                              </div>
                            </div>
                            {component.notes && (
                              <div className="mt-3 p-2 bg-muted rounded text-xs">
                                <strong>Observações:</strong> {component.notes}
                              </div>
                            )}
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeComponent(component.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Database className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-medium mb-2">Nenhum componente adicionado</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Adicione pelo menos um componente de função (ILF, EIF, EI, EO, EQ) para calcular os UFP.
                  </p>
                  <Button 
                    type="button" 
                    onClick={() => setShowComponentDialog(true)}
                    variant="outline"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Adicionar Primeiro Componente
                  </Button>
                </CardContent>
              </Card>
            )}

            <div className="flex justify-between">
              <Button 
                type="button" 
                variant="outline"
                onClick={() => setCurrentStep(1)}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar
              </Button>
              <Button 
                type="button" 
                onClick={() => setCurrentStep(3)}
                disabled={functionComponents.length === 0}
              >
                Próximo: Revisão
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Review and Submit */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <h3 className="text-lg font-medium">Revisão e Finalização</h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Resumo da Funcionalidade</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Projeto:</span>
                      <div className="font-medium">{projects.find(p => p.id === formData.projectId)?.name}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Módulo:</span>
                      <div className="font-medium">{formData.module}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Nome:</span>
                      <div className="font-medium">{formData.functionalityName}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Épico:</span>
                      <div className="font-medium">{formData.epic || 'N/A'}</div>
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground text-sm">Descrição:</span>
                    <p className="text-sm mt-1">{formData.description}</p>
                  </div>

                  <Separator />

                  <div>
                    <span className="text-muted-foreground text-sm">Componentes ({functionComponents.length}):</span>
                    <div className="mt-2 space-y-2">
                      {functionComponents.map((component) => (
                        <div key={component.id} className="flex items-center justify-between p-2 bg-muted rounded text-sm">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={FUNCTION_TYPES[component.type].color}>
                              {component.type}
                            </Badge>
                            <span>{component.name}</span>
                          </div>
                          <span className="font-medium">{component.ufp} UFP</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Cálculos Finais</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Componentes:</span>
                      <span className="font-medium">{functionComponents.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">UFP Total:</span>
                      <span className="font-medium text-blue-600">{totals.totalUFP}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Produtividade:</span>
                      <span className="font-medium">{formData.productivityRate}h/UFP</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Esforço:</span>
                      <span className="font-medium">{totals.totalEffort}h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Valor/Hora:</span>
                      <span className="font-medium">R$ {formData.hourlyRate}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg">
                      <span className="font-medium">Custo Total:</span>
                      <span className="font-medium text-green-600">
                        R$ {totals.totalCost.toLocaleString('pt-BR')}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Label>Justificativa (opcional)</Label>
              <Textarea 
                value={formData.justification}
                onChange={(e) => setFormData({...formData, justification: e.target.value})}
                placeholder="Justifique as decisões de contagem, complexidades atribuídas, considerações especiais..."
                rows={3}
              />
            </div>

            <div className="flex justify-between">
              <Button 
                type="button" 
                variant="outline"
                onClick={() => setCurrentStep(2)}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar
              </Button>
              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={onCancel}>
                  Cancelar
                </Button>
                <Button type="submit">
                  <Save className="h-4 w-4 mr-2" />
                  Criar Funcionalidade
                </Button>
              </div>
            </div>
          </div>
        )}
      </form>

      {/* Component Dialog */}
      <Dialog open={showComponentDialog} onOpenChange={setShowComponentDialog}>
        <DialogContent className="w-[95vw] max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Adicionar Componente de Função</DialogTitle>
          </DialogHeader>
          <FunctionComponentForm 
            projects={projects}
            selectedProjectId={formData.projectId}
            onSubmit={addComponent}
            onCancel={() => setShowComponentDialog(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Function Component Form
function FunctionComponentForm({
  projects,
  selectedProjectId,
  onSubmit,
  onCancel
}: {
  projects: Project[];
  selectedProjectId: string;
  onSubmit: (component: Omit<FunctionComponent, 'id'>) => void;
  onCancel: () => void;
}) {
  const [componentData, setComponentData] = useState({
    type: 'EI' as FunctionComponent['type'],
    name: '',
    description: '',
    dets: 1,
    ftrs: 1,
    notes: ''
  });

  const project = projects.find(p => p.id === selectedProjectId);

  // Calculate complexity and UFP automatically
  const complexity = useMemo(() => {
    return calculateComplexity(componentData.type, componentData.dets, componentData.ftrs);
  }, [componentData.type, componentData.dets, componentData.ftrs]);

  const ufp = useMemo(() => {
    return getUFPByTypeAndComplexity(componentData.type, complexity);
  }, [componentData.type, complexity]);

  // Check for duplicates
  const isDuplicate = useMemo(() => {
    if (!project || (componentData.type !== 'ILF' && componentData.type !== 'EIF')) {
      return false;
    }
    return checkForDuplicateILF_EIF(project, componentData.type, componentData.name);
  }, [project, componentData.type, componentData.name]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!componentData.name.trim()) {
      toast.error('Nome do componente é obrigatório');
      return;
    }
    
    if (!componentData.description.trim()) {
      toast.error('Descrição é obrigatória');
      return;
    }

    if (componentData.dets < 1) {
      toast.error('DETs deve ser maior que 0');
      return;
    }

    if (componentData.ftrs < 0) {
      toast.error('FTRs/RETs deve ser maior ou igual a 0');
      return;
    }

    onSubmit({
      ...componentData,
      complexity,
      ufp,
      isDuplicate
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Tipo de Função *</Label>
          <Select value={componentData.type} onValueChange={(value) => setComponentData({...componentData, type: value as FunctionComponent['type']})}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(FUNCTION_TYPES).map(([key, config]) => (
                <SelectItem key={key} value={key}>
                  <div className="flex items-center gap-2">
                    <span>{config.icon}</span>
                    <div>
                      <div className="font-medium">{key}</div>
                      <div className="text-xs text-muted-foreground">{config.description}</div>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>Nome do Componente *</Label>
          <Input 
            value={componentData.name}
            onChange={(e) => setComponentData({...componentData, name: e.target.value})}
            placeholder="Ex: Arquivo de Produtos, Incluir Cliente..."
          />
          {isDuplicate && (
            <p className="text-xs text-yellow-600 mt-1">
              ⚠️ Este {componentData.type} já foi registrado neste projeto
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <Label>Descrição *</Label>
          <Textarea 
            value={componentData.description}
            onChange={(e) => setComponentData({...componentData, description: e.target.value})}
            placeholder="Descreva detalhadamente o componente, seus campos/dados e funcionalidades..."
            rows={3}
          />
        </div>

        <div>
          <Label>DETs (Data Element Types) *</Label>
          <Input 
            type="number"
            min="1"
            value={componentData.dets}
            onChange={(e) => setComponentData({...componentData, dets: Number(e.target.value)})}
          />
          <p className="text-xs text-muted-foreground mt-1">
            Número de campos de dados únicos e não repetitivos
          </p>
        </div>

        <div>
          <Label>
            {componentData.type === 'ILF' || componentData.type === 'EIF' ? 'RETs (Record Element Types)' : 'FTRs (File Type Referenced)'} *
          </Label>
          <Input 
            type="number"
            min="0"
            value={componentData.ftrs}
            onChange={(e) => setComponentData({...componentData, ftrs: Number(e.target.value)})}
          />
          <p className="text-xs text-muted-foreground mt-1">
            {componentData.type === 'ILF' || componentData.type === 'EIF' 
              ? 'Número de subgrupos de dados dentro do arquivo lógico'
              : 'Número de arquivos lógicos referenciados'
            }
          </p>
        </div>
      </div>

      {/* Calculation Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Cálculo Automático IFPUG</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-lg font-medium text-blue-600">{componentData.dets}</div>
              <div className="text-xs text-muted-foreground">DETs</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-medium text-green-600">{componentData.ftrs}</div>
              <div className="text-xs text-muted-foreground">
                {componentData.type === 'ILF' || componentData.type === 'EIF' ? 'RETs' : 'FTRs'}
              </div>
            </div>
            <div className="text-center">
              <Badge className={COMPLEXITY_LABELS[complexity].color}>
                {COMPLEXITY_LABELS[complexity].label}
              </Badge>
              <div className="text-xs text-muted-foreground mt-1">Complexidade</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-medium text-purple-600">{ufp}</div>
              <div className="text-xs text-muted-foreground">UFP</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <Label>Observações (opcional)</Label>
        <Textarea 
          value={componentData.notes}
          onChange={(e) => setComponentData({...componentData, notes: e.target.value})}
          placeholder="Considerações especiais sobre a contagem, justificativas para DETs/FTRs..."
          rows={2}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Componente
        </Button>
      </div>
    </form>
  );
}

// Function Point List Component (keeping the same implementation)
function FunctionPointList({
  functionPoints,
  projects,
  onSelect,
  onDelete,
  onApprove,
  onReject
}: {
  functionPoints: FunctionPointEntry[];
  projects: Project[];
  onSelect: (fp: FunctionPointEntry) => void;
  onDelete: (fpId: string) => void;
  onApprove: (fpId: string, reviewer: string) => void;
  onReject: (fpId: string, reviewer: string, reason: string) => void;
}) {
  if (functionPoints.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3>Nenhuma funcionalidade encontrada</h3>
          <p className="text-sm text-muted-foreground mt-2">
            Cadastre a primeira funcionalidade para começar a contagem de pontos de função.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Mobile View */}
      <div className="block lg:hidden space-y-4">
        {functionPoints.map((fp) => {
          const project = projects.find(p => p.id === fp.projectId);
          const statusConfig = STATUS_CONFIG[fp.status];
          
          return (
            <Card key={fp.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onSelect(fp)}>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">{fp.functionalityName}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{fp.description}</p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 flex-shrink-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onSelect(fp); }}>
                          <Eye className="h-4 w-4 mr-2" />Ver Detalhes
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDelete(fp.id); }} className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" />Excluir
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium truncate">{project?.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{fp.module} • {fp.epic}</div>
                    </div>
                    <Badge className={statusConfig.color}>
                      {statusConfig.label}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {fp.functionComponents.slice(0, 5).map((fc, index) => (
                      <Badge key={index} variant="outline" className={FUNCTION_TYPES[fc.type].color}>
                        {fc.type}
                      </Badge>
                    ))}
                    {fp.functionComponents.length > 5 && (
                      <Badge variant="outline">+{fp.functionComponents.length - 5}</Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="font-medium text-sm">{fp.totalUFP}</div>
                      <div className="text-xs text-muted-foreground">UFP</div>
                    </div>
                    <div>
                      <div className="font-medium text-sm">{fp.totalEffort}h</div>
                      <div className="text-xs text-muted-foreground">Esforço</div>
                    </div>
                    <div>
                      <div className="font-medium text-sm text-green-600">
                        R$ {fp.totalCost.toLocaleString('pt-BR')}
                      </div>
                      <div className="text-xs text-muted-foreground">Custo</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground border-t pt-2">
                    <div className="truncate">Por: {fp.countedBy}</div>
                    <div>v{fp.version}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Desktop View */}
      <div className="hidden lg:block">
        <Card>
          <CardContent className="p-0">
            <div className="w-full overflow-x-auto">
              <div className="min-w-[1400px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[250px] sticky left-0 bg-background z-10">Funcionalidade</TableHead>
                      <TableHead className="w-[150px]">Projeto</TableHead>
                      <TableHead className="w-[120px]">Módulo</TableHead>
                      <TableHead className="w-[180px]">Componentes</TableHead>
                      <TableHead className="w-[100px] text-center">UFP</TableHead>
                      <TableHead className="w-[100px] text-center">Esforço</TableHead>
                      <TableHead className="w-[120px] text-right">Custo</TableHead>
                      <TableHead className="w-[120px]">Status</TableHead>
                      <TableHead className="w-[150px]">Responsável</TableHead>
                      <TableHead className="w-[100px]">Tipo Trabalho</TableHead>
                      <TableHead className="w-[80px] text-center sticky right-0 bg-background z-10">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {functionPoints.map((fp) => {
                      const project = projects.find(p => p.id === fp.projectId);
                      const statusConfig = STATUS_CONFIG[fp.status];
                      const StatusIcon = statusConfig.icon;

                      return (
                        <TableRow 
                          key={fp.id} 
                          className="hover:bg-muted/50 cursor-pointer"
                          onClick={() => onSelect(fp)}
                        >
                          <TableCell className="sticky left-0 bg-background z-10">
                            <div className="max-w-[230px]">
                              <div className="font-medium text-sm truncate">{fp.functionalityName}</div>
                              <div className="text-xs text-muted-foreground line-clamp-2">
                                {fp.description}
                              </div>
                            </div>
                          </TableCell>

                          <TableCell>
                            <div className="max-w-[130px]">
                              <div className="font-medium text-sm truncate">{project?.name}</div>
                              <div className="text-xs text-muted-foreground truncate">{project?.client}</div>
                            </div>
                          </TableCell>

                          <TableCell>
                            <div className="max-w-[100px]">
                              <div className="font-medium text-sm truncate">{fp.module}</div>
                              {fp.epic && <div className="text-xs text-muted-foreground truncate">{fp.epic}</div>}
                            </div>
                          </TableCell>

                          <TableCell>
                            <div className="flex flex-wrap gap-1 max-w-[160px]">
                              {fp.functionComponents.slice(0, 4).map((fc, index) => (
                                <Badge key={index} variant="outline" className={`text-xs ${FUNCTION_TYPES[fc.type].color}`}>
                                  {fc.type}
                                </Badge>
                              ))}
                              {fp.functionComponents.length > 4 && (
                                <Badge variant="outline" className="text-xs">+{fp.functionComponents.length - 4}</Badge>
                              )}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {fp.functionComponents.length} componente(s)
                            </div>
                          </TableCell>

                          <TableCell className="text-center">
                            <div className="font-medium text-sm">{fp.totalUFP}</div>
                            <div className="text-xs text-muted-foreground">v{fp.version}</div>
                          </TableCell>

                          <TableCell className="text-center">
                            <div className="font-medium text-sm">{fp.totalEffort}h</div>
                            <div className="text-xs text-muted-foreground">{fp.productivityRate}h/UFP</div>
                          </TableCell>

                          <TableCell className="text-right">
                            <div className="font-medium text-green-600 text-sm">
                              R$ {fp.totalCost.toLocaleString('pt-BR')}
                            </div>
                            <div className="text-xs text-muted-foreground">R$ {fp.hourlyRate}/h</div>
                          </TableCell>

                          <TableCell>
                            <div className="flex items-center gap-2">
                              <StatusIcon className="h-4 w-4" />
                              <Badge className={statusConfig.color}>
                                {statusConfig.label}
                              </Badge>
                            </div>
                          </TableCell>

                          <TableCell>
                            <div className="text-xs max-w-[130px]">
                              <div className="truncate">Por: {fp.countedBy.split(' - ')[0]}</div>
                              {fp.reviewer && (
                                <div className="text-muted-foreground truncate">
                                  Rev: {fp.reviewer.split(' - ')[0]}
                                </div>
                              )}
                            </div>
                          </TableCell>

                          <TableCell>
                            <div className="text-xs max-w-[80px] truncate">{fp.workType}</div>
                          </TableCell>

                          <TableCell className="text-center sticky right-0 bg-background z-10">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onSelect(fp); }}>
                                  <Edit2 className="h-4 w-4 mr-2" />Editar
                                </DropdownMenuItem>
                                
                                {fp.status === 'pending_review' && (
                                  <>
                                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onApprove(fp.id, 'Revisor Atual'); }}>
                                      <CheckCircle className="h-4 w-4 mr-2 text-green-600" />Aprovar
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onReject(fp.id, 'Revisor Atual', 'Necessita ajustes'); }}>
                                      <XCircle className="h-4 w-4 mr-2 text-red-600" />Rejeitar
                                    </DropdownMenuItem>
                                  </>
                                )}

                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDelete(fp.id); }} className="text-destructive">
                                  <Trash2 className="h-4 w-4 mr-2" />Excluir
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Enhanced Function Point Details Component with FULL EDITING CAPABILITIES
function FunctionPointDetails({ 
  functionPoint, 
  projects, 
  productivityConfigs, 
  onUpdate, 
  onApprove, 
  onReject, 
  onBack 
}: {
  functionPoint: FunctionPointEntry;
  projects: Project[];
  productivityConfigs: ProductivityConfig[];
  onUpdate: (fpId: string, updates: Partial<FunctionPointEntry>) => void;
  onApprove: (fpId: string, reviewer: string) => void;
  onReject: (fpId: string, reviewer: string, reason: string) => void;
  onBack: () => void;
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [showComponentDialog, setShowComponentDialog] = useState(false);
  const [editingComponent, setEditingComponent] = useState<FunctionComponent | null>(null);
  
  const project = projects.find((p: Project) => p.id === functionPoint.projectId);
  const statusConfig = STATUS_CONFIG[functionPoint.status];

  // Update productivity rate when work type changes
  const handleWorkTypeChange = (workType: string) => {
    const config = productivityConfigs.find(pc => pc.workType === workType);
    const updates: Partial<FunctionPointEntry> = { workType };
    
    if (config) {
      updates.productivityRate = config.hoursPerUFP;
    }
    
    onUpdate(functionPoint.id, updates);
  };

  // Add new component
  const handleAddComponent = (component: Omit<FunctionComponent, 'id'>) => {
    const newComponent: FunctionComponent = {
      ...component,
      id: Date.now().toString()
    };
    
    const updatedComponents = [...functionPoint.functionComponents, newComponent];
    onUpdate(functionPoint.id, { functionComponents: updatedComponents });
    setShowComponentDialog(false);
    toast.success('Componente adicionado com sucesso!');
  };

  // Edit existing component
  const handleEditComponent = (component: FunctionComponent) => {
    const updatedComponents = functionPoint.functionComponents.map(fc =>
      fc.id === component.id ? component : fc
    );
    
    onUpdate(functionPoint.id, { functionComponents: updatedComponents });
    setEditingComponent(null);
    toast.success('Componente atualizado com sucesso!');
  };

  // Delete component
  const handleDeleteComponent = (componentId: string) => {
    const updatedComponents = functionPoint.functionComponents.filter(fc => fc.id !== componentId);
    onUpdate(functionPoint.id, { functionComponents: updatedComponents });
    toast.success('Componente removido com sucesso!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <Button variant="outline" onClick={onBack} size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
          <div className="min-w-0 flex-1">
            <h2 className="font-medium text-lg truncate">{functionPoint.functionalityName}</h2>
            <p className="text-sm text-muted-foreground truncate">{project?.name} • {functionPoint.module}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Badge className={statusConfig.color}>{statusConfig.label}</Badge>
          <div className="text-sm text-muted-foreground">v{functionPoint.version}</div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="components">Componentes</TabsTrigger>
          <TabsTrigger value="calculation">Cálculos</TabsTrigger>
          <TabsTrigger value="history">Histórico</TabsTrigger>
        </TabsList>

        <div className="mt-6">
          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader><CardTitle>Informações Básicas</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Nome da Funcionalidade</Label>
                    <Input 
                      value={functionPoint.functionalityName} 
                      onChange={(e) => onUpdate(functionPoint.id, { functionalityName: e.target.value })} 
                    />
                  </div>
                  <div>
                    <Label>Descrição</Label>
                    <Textarea 
                      value={functionPoint.description} 
                      rows={4}
                      onChange={(e) => onUpdate(functionPoint.id, { description: e.target.value })} 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Módulo</Label>
                      <Input 
                        value={functionPoint.module} 
                        onChange={(e) => onUpdate(functionPoint.id, { module: e.target.value })} 
                      />
                    </div>
                    <div>
                      <Label>Épico</Label>
                      <Input 
                        value={functionPoint.epic || ''} 
                        onChange={(e) => onUpdate(functionPoint.id, { epic: e.target.value })} 
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Responsável</Label>
                      <Input 
                        value={functionPoint.countedBy} 
                        onChange={(e) => onUpdate(functionPoint.id, { countedBy: e.target.value })} 
                      />
                    </div>
                    <div>
                      <Label>Data da Contagem</Label>
                      <Input 
                        type="date"
                        value={functionPoint.countingDate} 
                        onChange={(e) => onUpdate(functionPoint.id, { countingDate: e.target.value })} 
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Justificativa</Label>
                    <Textarea 
                      value={functionPoint.justification || ''} 
                      rows={3}
                      placeholder="Justifique as decisões de contagem, complexidades atribuídas..."
                      onChange={(e) => onUpdate(functionPoint.id, { justification: e.target.value })} 
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Resumo Executivo</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Componentes:</span>
                      <span className="font-medium">{functionPoint.functionComponents.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">UFP Total:</span>
                      <span className="font-medium text-blue-600">{functionPoint.totalUFP}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Esforço:</span>
                      <span className="font-medium">{functionPoint.totalEffort}h</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg">
                      <span className="font-medium">Custo Total:</span>
                      <span className="font-medium text-green-600">
                        R$ {functionPoint.totalCost.toLocaleString('pt-BR')}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-4">
                    <div className="text-xs text-muted-foreground">
                      <div>Responsável: {functionPoint.countedBy}</div>
                      <div>Data: {functionPoint.countingDate}</div>
                      {functionPoint.reviewer && <div>Revisor: {functionPoint.reviewer}</div>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="components">
            <EditableFunctionComponentsList 
              components={functionPoint.functionComponents}
              functionPointId={functionPoint.id}
              projects={projects}
              selectedProjectId={functionPoint.projectId}
              onAdd={handleAddComponent}
              onEdit={handleEditComponent}
              onDelete={handleDeleteComponent}
            />
          </TabsContent>

          <TabsContent value="calculation">
            <CalculationDetailsView 
              functionPoint={functionPoint}
              productivityConfigs={productivityConfigs}
              onUpdate={onUpdate}
              onWorkTypeChange={handleWorkTypeChange}
            />
          </TabsContent>

          <TabsContent value="history">
            <HistoryView history={functionPoint.history} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

// NEW: Editable Function Components List
function EditableFunctionComponentsList({
  components,
  functionPointId,
  projects,
  selectedProjectId,
  onAdd,
  onEdit,
  onDelete
}: {
  components: FunctionComponent[];
  functionPointId: string;
  projects: Project[];
  selectedProjectId: string;
  onAdd: (component: Omit<FunctionComponent, 'id'>) => void;
  onEdit: (component: FunctionComponent) => void;
  onDelete: (componentId: string) => void;
}) {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingComponent, setEditingComponent] = useState<FunctionComponent | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Componentes de Função IFPUG</h3>
        <Button onClick={() => setShowAddDialog(true)} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Componente
        </Button>
      </div>

      {components.length > 0 ? (
        <div className="space-y-4">
          {components.map((component) => {
            const typeConfig = FUNCTION_TYPES[component.type];
            const complexityConfig = COMPLEXITY_LABELS[component.complexity];
            
            return (
              <Card key={component.id}>
                <CardContent className="p-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">{typeConfig.icon}</span>
                        <Badge className={typeConfig.color}>{component.type}</Badge>
                        <h4 className="font-medium">{component.name}</h4>
                        <Badge className={complexityConfig.color}>{complexityConfig.label}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{component.description}</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">DETs:</span>
                          <span className="ml-2 font-medium">{component.dets}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">
                            {component.type === 'ILF' || component.type === 'EIF' ? 'RETs:' : 'FTRs:'}
                          </span>
                          <span className="ml-2 font-medium">{component.ftrs}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">UFP:</span>
                          <span className="ml-2 font-medium text-blue-600">{component.ufp}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Status:</span>
                          <span className="ml-2">
                            {component.isDuplicate ? (
                              <Badge variant="outline" className="text-xs">Duplicata</Badge>
                            ) : (
                              <Badge variant="outline" className="text-xs text-green-600">Original</Badge>
                            )}
                          </span>
                        </div>
                      </div>
                      {component.notes && (
                        <div className="mt-3 p-2 bg-muted rounded text-xs">
                          <strong>Observações:</strong> {component.notes}
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditingComponent(component)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Confirmar Exclusão</AlertDialogTitle>
                            <AlertDialogDescription>
                              Tem certeza que deseja excluir o componente "{component.name}"? 
                              Esta ação não pode ser desfeita e afetará os cálculos de UFP.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction 
                              onClick={() => onDelete(component.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Excluir
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="p-8 text-center">
            <Database className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2">Nenhum componente cadastrado</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Adicione componentes de função (ILF, EIF, EI, EO, EQ) para calcular os UFP desta funcionalidade.
            </p>
            <Button onClick={() => setShowAddDialog(true)} variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Primeiro Componente
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Add Component Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="w-[95vw] max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Adicionar Componente de Função</DialogTitle>
          </DialogHeader>
          <FunctionComponentForm 
            projects={projects}
            selectedProjectId={selectedProjectId}
            onSubmit={(component) => {
              onAdd(component);
              setShowAddDialog(false);
            }}
            onCancel={() => setShowAddDialog(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Component Dialog */}
      <Dialog open={!!editingComponent} onOpenChange={(open) => !open && setEditingComponent(null)}>
        <DialogContent className="w-[95vw] max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Editar Componente de Função</DialogTitle>
          </DialogHeader>
          {editingComponent && (
            <EditFunctionComponentForm 
              component={editingComponent}
              projects={projects}
              selectedProjectId={selectedProjectId}
              onSubmit={(updatedComponent) => {
                onEdit(updatedComponent);
                setEditingComponent(null);
              }}
              onCancel={() => setEditingComponent(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// NEW: Edit Function Component Form
function EditFunctionComponentForm({
  component,
  projects,
  selectedProjectId,
  onSubmit,
  onCancel
}: {
  component: FunctionComponent;
  projects: Project[];
  selectedProjectId: string;
  onSubmit: (component: FunctionComponent) => void;
  onCancel: () => void;
}) {
  const [componentData, setComponentData] = useState({
    type: component.type,
    name: component.name,
    description: component.description,
    dets: component.dets,
    ftrs: component.ftrs,
    notes: component.notes || ''
  });

  const project = projects.find(p => p.id === selectedProjectId);

  // Calculate complexity and UFP automatically
  const complexity = useMemo(() => {
    return calculateComplexity(componentData.type, componentData.dets, componentData.ftrs);
  }, [componentData.type, componentData.dets, componentData.ftrs]);

  const ufp = useMemo(() => {
    return getUFPByTypeAndComplexity(componentData.type, complexity);
  }, [componentData.type, complexity]);

  // Check for duplicates (excluding current component)
  const isDuplicate = useMemo(() => {
    if (!project || (componentData.type !== 'ILF' && componentData.type !== 'EIF')) {
      return false;
    }
    // Only check for duplicates if the name changed
    if (componentData.name === component.name) {
      return component.isDuplicate || false;
    }
    return checkForDuplicateILF_EIF(project, componentData.type, componentData.name);
  }, [project, componentData.type, componentData.name, component]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!componentData.name.trim()) {
      toast.error('Nome do componente é obrigatório');
      return;
    }
    
    if (!componentData.description.trim()) {
      toast.error('Descrição é obrigatória');
      return;
    }

    if (componentData.dets < 1) {
      toast.error('DETs deve ser maior que 0');
      return;
    }

    if (componentData.ftrs < 0) {
      toast.error('FTRs/RETs deve ser maior ou igual a 0');
      return;
    }

    onSubmit({
      ...component,
      ...componentData,
      complexity,
      ufp,
      isDuplicate
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Tipo de Função *</Label>
          <Select value={componentData.type} onValueChange={(value) => setComponentData({...componentData, type: value as FunctionComponent['type']})}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(FUNCTION_TYPES).map(([key, config]) => (
                <SelectItem key={key} value={key}>
                  <div className="flex items-center gap-2">
                    <span>{config.icon}</span>
                    <div>
                      <div className="font-medium">{key}</div>
                      <div className="text-xs text-muted-foreground">{config.description}</div>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>Nome do Componente *</Label>
          <Input 
            value={componentData.name}
            onChange={(e) => setComponentData({...componentData, name: e.target.value})}
            placeholder="Ex: Arquivo de Produtos, Incluir Cliente..."
          />
          {isDuplicate && (
            <p className="text-xs text-yellow-600 mt-1">
              ⚠️ Este {componentData.type} já foi registrado neste projeto
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <Label>Descrição *</Label>
          <Textarea 
            value={componentData.description}
            onChange={(e) => setComponentData({...componentData, description: e.target.value})}
            placeholder="Descreva detalhadamente o componente, seus campos/dados e funcionalidades..."
            rows={3}
          />
        </div>

        <div>
          <Label>DETs (Data Element Types) *</Label>
          <Input 
            type="number"
            min="1"
            value={componentData.dets}
            onChange={(e) => setComponentData({...componentData, dets: Number(e.target.value)})}
          />
          <p className="text-xs text-muted-foreground mt-1">
            Número de campos de dados únicos e não repetitivos
          </p>
        </div>

        <div>
          <Label>
            {componentData.type === 'ILF' || componentData.type === 'EIF' ? 'RETs (Record Element Types)' : 'FTRs (File Type Referenced)'} *
          </Label>
          <Input 
            type="number"
            min="0"
            value={componentData.ftrs}
            onChange={(e) => setComponentData({...componentData, ftrs: Number(e.target.value)})}
          />
          <p className="text-xs text-muted-foreground mt-1">
            {componentData.type === 'ILF' || componentData.type === 'EIF' 
              ? 'Número de subgrupos de dados dentro do arquivo lógico'
              : 'Número de arquivos lógicos referenciados'
            }
          </p>
        </div>
      </div>

      {/* Calculation Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Cálculo Automático IFPUG</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-lg font-medium text-blue-600">{componentData.dets}</div>
              <div className="text-xs text-muted-foreground">DETs</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-medium text-green-600">{componentData.ftrs}</div>
              <div className="text-xs text-muted-foreground">
                {componentData.type === 'ILF' || componentData.type === 'EIF' ? 'RETs' : 'FTRs'}
              </div>
            </div>
            <div className="text-center">
              <Badge className={COMPLEXITY_LABELS[complexity].color}>
                {COMPLEXITY_LABELS[complexity].label}
              </Badge>
              <div className="text-xs text-muted-foreground mt-1">Complexidade</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-medium text-purple-600">{ufp}</div>
              <div className="text-xs text-muted-foreground">UFP</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <Label>Observações (opcional)</Label>
        <Textarea 
          value={componentData.notes}
          onChange={(e) => setComponentData({...componentData, notes: e.target.value})}
          placeholder="Considerações especiais sobre a contagem, justificativas para DETs/FTRs..."
          rows={2}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">
          <Save className="h-4 w-4 mr-2" />
          Salvar Alterações
        </Button>
      </div>
    </form>
  );
}

// Enhanced Calculation Details View with editing capabilities
function CalculationDetailsView({ 
  functionPoint, 
  productivityConfigs, 
  onUpdate, 
  onWorkTypeChange 
}: {
  functionPoint: FunctionPointEntry;
  productivityConfigs: ProductivityConfig[];
  onUpdate: (fpId: string, updates: Partial<FunctionPointEntry>) => void;
  onWorkTypeChange?: (workType: string) => void;
}) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle>Parâmetros de Cálculo</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label>Tipo de Trabalho</Label>
            <Select 
              value={functionPoint.workType} 
              onValueChange={onWorkTypeChange || ((value) => onUpdate(functionPoint.id, { workType: value }))}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {productivityConfigs.filter((pc: ProductivityConfig) => pc.isActive).map((config: ProductivityConfig) => (
                  <SelectItem key={config.id} value={config.workType}>
                    <div>
                      <div className="font-medium">{config.workType}</div>
                      <div className="text-xs text-muted-foreground">{config.hoursPerUFP}h/UFP</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Produtividade (h/UFP)</Label>
            <Input 
              type="number" 
              step="0.5" 
              value={functionPoint.productivityRate}
              onChange={(e) => onUpdate(functionPoint.id, { productivityRate: Number(e.target.value) })} 
            />
          </div>
          <div>
            <Label>Valor da Hora (R$)</Label>
            <Input 
              type="number" 
              value={functionPoint.hourlyRate}
              onChange={(e) => onUpdate(functionPoint.id, { hourlyRate: Number(e.target.value) })} 
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Resumo dos Cálculos por Tipo IFPUG</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tipo</TableHead>
                <TableHead>Quantidade</TableHead>
                <TableHead>UFP Subtotal</TableHead>
                <TableHead>% do Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Object.keys(FUNCTION_TYPES).map(type => {
                const components = functionPoint.functionComponents.filter((fc: FunctionComponent) => fc.type === type);
                const subtotal = components.reduce((sum: number, fc: FunctionComponent) => sum + fc.ufp, 0);
                const percentage = functionPoint.totalUFP > 0 ? (subtotal / functionPoint.totalUFP * 100).toFixed(1) : '0.0';
                
                if (components.length === 0) return null;
                
                return (
                  <TableRow key={type}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge className={FUNCTION_TYPES[type as keyof typeof FUNCTION_TYPES].color}>
                          {type}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>{components.length}</TableCell>
                    <TableCell className="font-medium">{subtotal}</TableCell>
                    <TableCell>{percentage}%</TableCell>
                  </TableRow>
                );
              })}
              <TableRow className="font-medium border-t">
                <TableCell>Total</TableCell>
                <TableCell>{functionPoint.functionComponents.length}</TableCell>
                <TableCell>{functionPoint.totalUFP}</TableCell>
                <TableCell>100%</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function HistoryView({ history }: { history: AuditEntry[] }) {
  return (
    <div className="space-y-4">
      {history.map((entry) => {
        const actionIcons = {
          created: Plus,
          updated: Edit,
          approved: CheckCircle,
          rejected: XCircle,
          deleted: Trash2,
          component_added: Database,
          component_removed: X,
          component_updated: Edit2
        };
        
        const ActionIcon = actionIcons[entry.action as keyof typeof actionIcons] || Info;
        
        return (
          <div key={entry.id} className="flex gap-3 p-4 border rounded-lg">
            <div className={`p-2 rounded-full flex-shrink-0 ${
              entry.action === 'created' ? 'bg-blue-100 text-blue-600' :
              entry.action === 'approved' ? 'bg-green-100 text-green-600' :
              entry.action === 'rejected' ? 'bg-red-100 text-red-600' :
              entry.action === 'component_added' ? 'bg-green-100 text-green-600' :
              entry.action === 'component_removed' ? 'bg-red-100 text-red-600' :
              entry.action === 'component_updated' ? 'bg-blue-100 text-blue-600' :
              'bg-gray-100 text-gray-600'
            }`}>
              <ActionIcon className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                <span className="font-medium text-sm">{entry.author}</span>
                <span className="text-xs text-muted-foreground">
                  {new Date(entry.timestamp).toLocaleString('pt-BR')}
                </span>
                <Badge variant="outline" className="text-xs w-fit">v{entry.version}</Badge>
              </div>
              <p className="text-sm mt-1">{entry.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ProductivityConfigPanel({ configs, onUpdate }: any) {
  return (
    <div className="space-y-4">
      <div className="text-center py-6">
        <Settings className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
        <p className="text-sm text-muted-foreground">
          Configurações de produtividade por tipo de trabalho (h/UFP)
        </p>
      </div>
      
      {configs.map((config: ProductivityConfig) => (
        <Card key={config.id}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{config.workType}</div>
                <div className="text-sm text-muted-foreground">{config.description}</div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={config.isActive ? "default" : "secondary"}>
                  {config.hoursPerUFP}h/UFP
                </Badge>
                <Badge variant={config.isActive ? "default" : "secondary"}>
                  {config.isActive ? 'Ativo' : 'Inativo'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function ReportsPanel({ functionPoints, projects, stats }: any) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <BarChart3 className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-medium">{stats.totalUFP}</div>
            <div className="text-sm text-muted-foreground">UFP Total Aprovados</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-medium">{stats.totalEffort}h</div>
            <div className="text-sm text-muted-foreground">Esforço Total</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-medium">R$ {stats.totalCost.toLocaleString('pt-BR')}</div>
            <div className="text-sm text-muted-foreground">Custo Total</div>
          </CardContent>
        </Card>
      </div>
      
      <div className="text-center py-8">
        <FileDown className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="font-medium mb-2">Relatórios Avançados</h3>
        <p className="text-sm text-muted-foreground">
          Dashboards interativos, análises de produtividade por tipo de trabalho,
          comparativo de projetos e métricas IFPUG detalhadas seriam implementados aqui.
        </p>
      </div>
    </div>
  );
}