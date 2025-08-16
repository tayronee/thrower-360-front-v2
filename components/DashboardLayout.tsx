import React, { useState } from 'react';
import {
  BarChart3, CheckSquare, Settings, Users, 
  Calendar, Target, Database, BookOpen, Building2,
  ChevronLeft, Menu, Bell, Search, User, LogOut,
  Home, TrendingUp, Power, FileText
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarFooter,
} from './ui/sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from './ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';

const menuItems = [
  {
    title: 'Visão Geral',
    items: [
      { title: 'Dashboard', icon: Home, id: 'dashboard' },
    ]
  },
  {
    title: 'Operações',
    items: [
      { title: 'Gestão de Tarefas', icon: CheckSquare, id: 'tasks' },
      { title: 'Pontos de Função', icon: Database, id: 'function-points' },
    ]
  },
  {
    title: 'Comercial',
    items: [
      { title: 'Projetos', icon: Calendar, id: 'projects' },
      { title: 'Orçamentos', icon: FileText, id: 'budgets' },
    ]
  },
  {
    title: 'Recursos',
    items: [
      { title: 'Cadastro de Empresas', icon: Building2, id: 'companies' },
      { title: 'Gestão de Equipe', icon: Users, id: 'team' },
    ]
  },
  {
    title: 'Análise',
    items: [
      { title: 'Business Intelligence', icon: BarChart3, id: 'analytics' },
    ]
  },
  {
    title: 'Sistema',
    items: [
      { title: 'Documentação', icon: BookOpen, id: 'documentation' },
      { title: 'Configurações', icon: Settings, id: 'settings' },
    ]
  }
];

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeModule: string;
  onModuleChange: (module: string) => void;
  currentUser?: any;
  onLogout?: () => void;
}

export function DashboardLayout({ 
  children, 
  activeModule, 
  onModuleChange, 
  currentUser,
  onLogout 
}: DashboardLayoutProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const handleLogoutClick = () => {
    setShowLogoutDialog(true);
  };

  const handleConfirmLogout = () => {
    setShowLogoutDialog(false);
    onLogout?.();
  };

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <Sidebar collapsible="icon" className="border-r">
          <SidebarHeader className="border-b p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Building2 className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Thrower</span>
                <span className="text-xs text-muted-foreground">Gestão Empresarial v2.1</span>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="px-2 py-2">
            {menuItems.map((group, index) => (
              <SidebarGroup key={index}>
                <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {group.items.map((item) => {
                      const isActive = activeModule === item.id;
                      return (
                        <SidebarMenuItem key={item.id}>
                          <SidebarMenuButton
                            onClick={() => onModuleChange(item.id)}
                            isActive={isActive}
                            className="w-full"
                          >
                            <item.icon className="h-4 w-4" />
                            <span>{item.title}</span>
                            {item.id === 'tasks' && (
                              <Badge variant="secondary" className="ml-auto text-xs">
                                12
                              </Badge>
                            )}
                            {item.id === 'function-points' && (
                              <Badge variant="secondary" className="ml-auto text-xs">
                                3
                              </Badge>
                            )}
                            {item.id === 'companies' && (
                              <Badge variant="secondary" className="ml-auto text-xs">
                                3
                              </Badge>
                            )}
                            {item.id === 'budgets' && (
                              <Badge variant="secondary" className="ml-auto text-xs">
                                8
                              </Badge>
                            )}
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}
          </SidebarContent>

          <SidebarFooter className="border-t p-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="w-full justify-start gap-2 p-2">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="text-xs">
                      {currentUser?.avatar || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start text-left">
                    <span className="text-xs font-medium">
                      {currentUser?.name || 'Usuário'}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {currentUser?.role || 'Colaborador'}
                    </span>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  Meu Perfil
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Configurações
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={handleLogoutClick}
                  className="text-red-600 focus:text-red-600 focus:bg-red-50"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sair da Conta
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>
        </Sidebar>

        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Header */}
          <header className="flex h-14 items-center gap-4 border-b bg-background px-6">
            <SidebarTrigger className="-ml-1" />
            
            <div className="flex flex-1 items-center gap-4">
              <div className="relative max-w-sm flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-4 w-4" />
                <Badge variant="destructive" className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs">
                  3
                </Badge>
              </Button>

              {/* Botão de Logout Destacado */}
              <Button 
                variant="ghost"
                size="sm"
                onClick={handleLogoutClick}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors"
                title="Sair do sistema"
              >
                <Power className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Sair</span>
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs">
                        {currentUser?.avatar || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:inline-block">
                      {currentUser?.name || 'Usuário'}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <div className="px-2 py-1.5 text-sm">
                    <div className="font-medium">{currentUser?.name || 'Usuário'}</div>
                    <div className="text-xs text-muted-foreground">{currentUser?.email}</div>
                    <div className="text-xs text-muted-foreground">{currentUser?.role}</div>
                    {currentUser?.loginMethod && (
                      <div className="text-xs text-blue-600 mt-1">
                        {currentUser.loginMethod === 'sso-microsoft' ? '🔐 Microsoft SSO' : '📧 Login Local'}
                      </div>
                    )}
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    Meu Perfil
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    Configurações
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={handleLogoutClick}
                    className="text-red-600 focus:text-red-600 focus:bg-red-50"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sair da Conta
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-auto bg-muted/30 p-6">
            {children}
          </main>
        </div>
      </div>

      {/* Logout Confirmation Dialog */}
      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Power className="h-5 w-5 text-red-600" />
              Confirmar Logout
            </AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja sair do sistema? Você precisará fazer login novamente para acessar sua conta.
              {currentUser?.rememberMe && (
                <div className="mt-2 text-sm text-blue-600">
                  💡 Sua sessão foi salva e você poderá fazer login automaticamente na próxima vez.
                </div>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleConfirmLogout}
              className="bg-red-600 hover:bg-red-700 focus:ring-red-600"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sair da Conta
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SidebarProvider>
  );
}