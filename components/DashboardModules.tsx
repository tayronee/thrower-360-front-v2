import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  BarChart3, CheckSquare, Clock, Users, TrendingUp, Activity, Target, 
  Calendar, Building2, UserCheck, Settings, Zap, 
  ArrowRight, Play, Plus, FileText, DollarSign
} from 'lucide-react';

// Dashboard Overview Component
export function DashboardOverview() {
  const stats = [
    { label: 'Tarefas Ativas', value: '24', icon: CheckSquare, color: 'text-blue-600', change: '+12%' },
    { label: 'Em Progresso', value: '8', icon: Clock, color: 'text-yellow-600', change: '+5%' },
    { label: 'Concluídas Hoje', value: '12', icon: TrendingUp, color: 'text-green-600', change: '+18%' },
    { label: 'Membros Ativos', value: '6', icon: Users, color: 'text-purple-600', change: '0%' }
  ];

  const recentActivity = [
    { action: 'João completou', task: 'Configurar banco de dados', time: '2 min atrás', type: 'success' },
    { action: 'Maria criou', task: 'Design da página inicial', time: '15 min atrás', type: 'info' },
    { action: 'Carlos comentou em', task: 'Implementar autenticação', time: '1h atrás', type: 'comment' },
    { action: 'Ana moveu', task: 'Teste de integração', time: '2h atrás', type: 'move' }
  ];

  const quickActions = [
    { 
      title: 'Nova Tarefa', 
      description: 'Criar uma nova tarefa no sistema', 
      icon: Plus, 
      color: 'bg-blue-500',
      action: 'tasks'
    },
    { 
      title: 'Novo Orçamento', 
      description: 'Criar proposta comercial para cliente', 
      icon: FileText, 
      color: 'bg-green-500',
      action: 'budgets'
    },
    { 
      title: 'Cadastrar Empresa', 
      description: 'Adicionar nova empresa ao sistema', 
      icon: Building2, 
      color: 'bg-purple-500',
      action: 'companies'
    }
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="px-1">
        <h1 className="text-xl sm:text-2xl">Dashboard</h1>
        <p className="text-muted-foreground text-sm sm:text-base mt-1">
          Visão geral das atividades e performance da empresa
        </p>
      </div>

      {/* Stats Cards - Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm text-muted-foreground truncate">{stat.label}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-xl sm:text-2xl font-medium">{stat.value}</p>
                    <Badge variant="outline" className="text-xs whitespace-nowrap">
                      {stat.change}
                    </Badge>
                  </div>
                </div>
                <stat.icon className={`h-6 w-6 sm:h-8 sm:w-8 ${stat.color} flex-shrink-0 ml-2`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content - Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Quick Actions */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <Zap className="h-4 w-4 sm:h-5 sm:w-5" />
              Ações Rápidas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 sm:space-y-3">
            {quickActions.map((action, index) => (
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 cursor-pointer transition-colors">
                <div className={`p-2 rounded-lg ${action.color} text-white flex-shrink-0`}>
                  <action.icon className="h-3 w-3 sm:h-4 sm:w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{action.title}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">{action.description}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <Activity className="h-4 w-4 sm:h-5 sm:w-5" />
              Atividade Recente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 sm:space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg border">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  activity.type === 'success' ? 'bg-green-500' :
                  activity.type === 'info' ? 'bg-blue-500' :
                  activity.type === 'comment' ? 'bg-yellow-500' :
                  'bg-purple-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">{activity.action}</span>{' '}
                    <span className="truncate inline-block max-w-full">{activity.task}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Commercial Overview */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <DollarSign className="h-4 w-4 sm:h-5 sm:w-5" />
              Resumo Comercial
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm truncate flex-1">Orçamentos Pendentes</span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="w-16 sm:w-20 h-2 bg-muted rounded-full">
                    <div className="w-1/4 h-full bg-yellow-500 rounded-full" />
                  </div>
                  <Badge variant="secondary" className="text-xs">2</Badge>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm truncate flex-1">Aprovados</span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="w-16 sm:w-20 h-2 bg-muted rounded-full">
                    <div className="w-1/3 h-full bg-green-500 rounded-full" />
                  </div>
                  <Badge className="bg-green-100 text-green-800 text-xs">3</Badge>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm truncate flex-1">Em Negociação</span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="w-16 sm:w-20 h-2 bg-muted rounded-full">
                    <div className="w-1/6 h-full bg-blue-500 rounded-full" />
                  </div>
                  <Badge className="bg-blue-100 text-blue-800 text-xs">1</Badge>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm truncate flex-1">Rejeitados</span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="w-16 sm:w-20 h-2 bg-muted rounded-full">
                    <div className="w-1/8 h-full bg-red-500 rounded-full" />
                  </div>
                  <Badge className="bg-red-100 text-red-800 text-xs">1</Badge>
                </div>
              </div>
            </div>
            
            <div className="pt-4 border-t">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Taxa de aprovação</span>
                <span className="font-medium text-green-600">75%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Overview - Full Width */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">Performance da Equipe</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="text-center p-3 sm:p-4">
              <div className="text-2xl sm:text-3xl font-medium text-blue-600 mb-2">R$ 505k</div>
              <div className="text-sm text-muted-foreground">Valor em Orçamentos</div>
              <div className="text-xs text-green-600 mt-1">↑ R$ 150k este mês</div>
            </div>
            <div className="text-center p-3 sm:p-4">
              <div className="text-2xl sm:text-3xl font-medium text-green-600 mb-2">75%</div>
              <div className="text-sm text-muted-foreground">Taxa de Aprovação</div>
              <div className="text-xs text-green-600 mt-1">↑ 5% vs mês passado</div>
            </div>
            <div className="text-center p-3 sm:p-4">
              <div className="text-2xl sm:text-3xl font-medium text-purple-600 mb-2">18 dias</div>
              <div className="text-sm text-muted-foreground">Tempo Médio de Resposta</div>
              <div className="text-xs text-red-600 mt-1">↑ 3 dias vs meta</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Enhanced placeholder components for other modules
export function ProjectsModule() {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="px-1">
        <h1 className="text-xl sm:text-2xl">Projetos</h1>
        <p className="text-muted-foreground text-sm sm:text-base mt-1">
          Gestão completa do ciclo de vida dos projetos
        </p>
      </div>
      
      {/* Cards Grid - Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="border-dashed hover:border-solid hover:shadow-md transition-all">
          <CardContent className="p-4 sm:p-6 text-center">
            <Calendar className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2 text-sm sm:text-base">Planejamento</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4 line-clamp-2">
              Cronogramas, marcos e dependências
            </p>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              Em Breve
            </Button>
          </CardContent>
        </Card>

        <Card className="border-dashed hover:border-solid hover:shadow-md transition-all">
          <CardContent className="p-4 sm:p-6 text-center">
            <Target className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2 text-sm sm:text-base">Acompanhamento</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4 line-clamp-2">
              KPIs, riscos e progresso em tempo real
            </p>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              Em Breve
            </Button>
          </CardContent>
        </Card>

        <Card className="border-dashed hover:border-solid hover:shadow-md transition-all sm:col-span-2 lg:col-span-1">
          <CardContent className="p-4 sm:p-6 text-center">
            <Users className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2 text-sm sm:text-base">Recursos</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4 line-clamp-2">
              Alocação de equipe e capacidade
            </p>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              Em Breve
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function TeamModule() {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="px-1">
        <h1 className="text-xl sm:text-2xl">Gestão de Equipe</h1>
        <p className="text-muted-foreground text-sm sm:text-base mt-1">
          Administração de pessoas, permissões e departamentos
        </p>
      </div>
      
      {/* Cards Grid - Responsive */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <Card className="border-dashed hover:border-solid hover:shadow-md transition-all">
          <CardContent className="p-4 sm:p-6 text-center">
            <UserCheck className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2 text-sm sm:text-base">Gestão de Usuários</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4 line-clamp-3">
              Cadastro, perfis e controle de acesso
            </p>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              Em Desenvolvimento
            </Button>
          </CardContent>
        </Card>

        <Card className="border-dashed hover:border-solid hover:shadow-md transition-all">
          <CardContent className="p-4 sm:p-6 text-center">
            <Building2 className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2 text-sm sm:text-base">Departamentos</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4 line-clamp-3">
              Organização hierárquica e responsabilidades
            </p>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              Em Desenvolvimento
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function AnalyticsModule() {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="px-1">
        <h1 className="text-xl sm:text-2xl">Business Intelligence</h1>
        <p className="text-muted-foreground text-sm sm:text-base mt-1">
          Relatórios avançados e análise de dados
        </p>
      </div>
      
      {/* Cards Grid - Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="border-dashed hover:border-solid hover:shadow-md transition-all">
          <CardContent className="p-4 sm:p-6 text-center">
            <BarChart3 className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2 text-sm sm:text-base">Dashboards</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4 line-clamp-2">
              Visualizações interativas e KPIs
            </p>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              Em Breve
            </Button>
          </CardContent>
        </Card>

        <Card className="border-dashed hover:border-solid hover:shadow-md transition-all">
          <CardContent className="p-4 sm:p-6 text-center">
            <TrendingUp className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2 text-sm sm:text-base">Relatórios</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4 line-clamp-2">
              Exportação e agendamento automático
            </p>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              Em Breve
            </Button>
          </CardContent>
        </Card>

        <Card className="border-dashed hover:border-solid hover:shadow-md transition-all sm:col-span-2 lg:col-span-1">
          <CardContent className="p-4 sm:p-6 text-center">
            <Target className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2 text-sm sm:text-base">Métricas</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4 line-clamp-2">
              Performance e indicadores customizados
            </p>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              Em Breve
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function SettingsModule() {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="px-1">
        <h1 className="text-xl sm:text-2xl">Configurações do Sistema</h1>
        <p className="text-muted-foreground text-sm sm:text-base mt-1">
          Administração e personalização da plataforma
        </p>
      </div>
      
      {/* Cards Grid - Responsive */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <Card className="border-dashed hover:border-solid hover:shadow-md transition-all">
          <CardContent className="p-4 sm:p-6 text-center">
            <Settings className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2 text-sm sm:text-base">Configurações Gerais</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4 line-clamp-3">
              Preferências, temas e personalização
            </p>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              Em Desenvolvimento
            </Button>
          </CardContent>
        </Card>

        <Card className="border-dashed hover:border-solid hover:shadow-md transition-all">
          <CardContent className="p-4 sm:p-6 text-center">
            <Zap className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2 text-sm sm:text-base">Integrações</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4 line-clamp-3">
              APIs, webhooks e automações
            </p>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              Em Desenvolvimento
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}