import React, { useState, useCallback, useEffect } from 'react';
import { DashboardLayout } from './components/DashboardLayout';
import { MondayTaskManager } from './components/MondayTaskManager';
import { ProjectsList } from './components/ProjectsList';
import { FunctionPointRegistry } from './components/FunctionPointRegistry';
import DocumentationWiki from './components/DocumentationWiki';
import CompanyRegistry from './components/CompanyRegistry';
import BudgetManager from './components/BudgetManager';
import Login from './components/Login';
import { 
  DashboardOverview, 
  ProjectsModule, 
  TeamModule, 
  AnalyticsModule, 
  SettingsModule 
} from './components/DashboardModules';
import { User, ModuleType } from './components/types';
import './styles/globals.css'


// Interface do projeto (importada dos componentes)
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

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleType>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Estados para o fluxo de projetos e tarefas
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showTaskManager, setShowTaskManager] = useState(false);

  const handleLogin = useCallback((userData: User) => {
    setCurrentUser(userData);
    setIsAuthenticated(true);
    
    // Salvar no localStorage se "lembrar de mim" estiver marcado
    if (userData.rememberMe) {
      try {
        localStorage.setItem('throwerUser', JSON.stringify(userData));
      } catch (error) {
        console.error('Erro ao salvar dados do usuário:', error);
      }
    }
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    
    try {
      localStorage.removeItem('throwerUser');
    } catch (error) {
      console.error('Erro ao remover dados do usuário:', error);
    }
    
    setActiveModule('dashboard'); // Reset para dashboard
    setSelectedProject(null);
    setShowTaskManager(false);
  }, []);

  const handleModuleChange = useCallback((module: ModuleType) => {
    setActiveModule(module);
    
    // Reset do estado de projetos/tarefas quando mudar de módulo
    if (module !== 'tasks') {
      setSelectedProject(null);
      setShowTaskManager(false);
    }
  }, []);

  // Handler para selecionar um projeto e ir para gestão de tarefas
  const handleSelectProject = useCallback((project: Project) => {
    setSelectedProject(project);
    setShowTaskManager(true);
  }, []);

  // Handler para voltar à lista de projetos
  const handleBackToProjects = useCallback(() => {
    setSelectedProject(null);
    setShowTaskManager(false);
  }, []);

  // Verificar se há usuário salvo no localStorage na inicialização
  useEffect(() => {
    const checkSavedUser = async () => {
      try {
        const savedUser = localStorage.getItem('throwerUser');
        if (savedUser) {
          const userData: User = JSON.parse(savedUser);
          
          // Validar se os dados são válidos
          if (userData.id && userData.email && userData.name) {
            setCurrentUser(userData);
            setIsAuthenticated(true);
          } else {
            // Dados corrompidos, remover
            localStorage.removeItem('throwerUser');
          }
        }
      } catch (error) {
        console.error('Erro ao carregar dados salvos:', error);
        try {
          localStorage.removeItem('throwerUser');
        } catch (removeError) {
          console.error('Erro ao remover dados corrompidos:', removeError);
        }
      } finally {
        setIsLoading(false);
      }
    };

    checkSavedUser();
  }, []);

  const renderModule = useCallback(() => {
    switch (activeModule) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'tasks':
        // Mostrar gestão de tarefas se um projeto estiver selecionado, senão mostrar lista de projetos
        if (showTaskManager && selectedProject) {
          return (
            <MondayTaskManager 
              project={selectedProject}
              onBackToProjects={handleBackToProjects}
            />
          );
        } else {
          return <ProjectsList onSelectProject={handleSelectProject} />;
        }
      case 'function-points':
        return <FunctionPointRegistry />;
      case 'companies':
        return <CompanyRegistry />;
      case 'budgets':
        return <BudgetManager />;
      case 'projects':
        return <ProjectsModule />;
      case 'team':
        return <TeamModule />;
      case 'analytics':
        return <AnalyticsModule />;
      case 'documentation':
        return <DocumentationWiki />;
      case 'settings':
        return <SettingsModule />;
      default:
        return <DashboardOverview />;
    }
  }, [activeModule, showTaskManager, selectedProject, handleSelectProject, handleBackToProjects]);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-muted-foreground">Carregando Thrower Dashboard...</p>
        </div>
      </div>
    );
  }

  // Se não autenticado, mostrar tela de login
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <DashboardLayout 
      activeModule={activeModule} 
      onModuleChange={handleModuleChange}
      currentUser={currentUser}
      onLogout={handleLogout}
    >
      {renderModule()}
    </DashboardLayout>
  );
}