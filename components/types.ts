// Tipos compartilhados para todo o sistema
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: string;
  company: string;
  rememberMe?: boolean;
}

export type ModuleType = 'dashboard' | 'tasks' | 'function-points' | 'companies' | 'budgets' | 
                         'projects' | 'team' | 'analytics' | 'documentation' | 'settings';

export interface DashboardLayoutProps {
  activeModule: ModuleType;
  onModuleChange: (module: ModuleType) => void;
  currentUser: User | null;
  onLogout: () => void;
  children: React.ReactNode;
}

export interface LoginProps {
  onLogin: (userData: User) => void;
}

// Tipos para estatísticas do dashboard
export interface DashboardStat {
  label: string;
  value: string;
  icon: React.ComponentType<any>;
  color: string;
  change: string;
}

export interface QuickAction {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  action: string;
}

export interface RecentActivity {
  action: string;
  task: string;
  time: string;
  type: 'success' | 'info' | 'comment' | 'move';
}