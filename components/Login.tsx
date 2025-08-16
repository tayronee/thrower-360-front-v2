import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Alert, AlertDescription } from './ui/alert';
import { Separator } from './ui/separator';
import { 
  Building2, Mail, Lock, Eye, EyeOff, AlertCircle, 
  Loader2, CheckCircle2, User, Shield
} from 'lucide-react';

interface LoginProps {
  onLogin: (userData: any) => void;
}

// Componente de ícone Microsoft
const MicrosoftIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24">
    <path fill="#F25022" d="M1 1h10v10H1z"/>
    <path fill="#00A4EF" d="M13 1h10v10H13z"/>
    <path fill="#7FBA00" d="M1 13h10v10H1z"/>
    <path fill="#FFB900" d="M13 13h10v10H13z"/>
  </svg>
);

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [ssoLoading, setSsoLoading] = useState(false);
  const [error, setError] = useState('');

  // Usuários mock para demonstração
  const mockUsers = [
    {
      email: 'admin@thrower.com',
      password: 'admin123',
      name: 'Administrador',
      role: 'Administrador',
      avatar: 'AD'
    },
    {
      email: 'joao@thrower.com', 
      password: 'joao123',
      name: 'João Silva',
      role: 'Gerente de Projetos',
      avatar: 'JS'
    },
    {
      email: 'maria@thrower.com',
      password: 'maria123', 
      name: 'Maria Santos',
      role: 'Desenvolvedora',
      avatar: 'MS'
    }
  ];

  // Usuário SSO Microsoft mock
  const mockMicrosoftUser = {
    name: 'Ana Microsoft',
    email: 'ana.silva@empresacorp.com',
    role: 'Arquiteta de Software',
    avatar: 'AS',
    provider: 'Microsoft',
    department: 'Tecnologia da Informação'
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validação básica
    if (!formData.email || !formData.password) {
      setError('Por favor, preencha todos os campos obrigatórios.');
      setIsLoading(false);
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Por favor, insira um email válido.');
      setIsLoading(false);
      return;
    }

    // Simular delay de autenticação
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Verificar credenciais
    const user = mockUsers.find(u => 
      u.email.toLowerCase() === formData.email.toLowerCase() && 
      u.password === formData.password
    );

    if (user) {
      // Login bem-sucedido
      const userData = {
        ...user,
        rememberMe: formData.rememberMe,
        loginTime: new Date().toISOString(),
        loginMethod: 'traditional'
      };
      onLogin(userData);
    } else {
      setError('Email ou senha incorretos. Tente novamente.');
    }

    setIsLoading(false);
  };

  const handleMicrosoftSSO = async () => {
    setSsoLoading(true);
    setError('');

    // Simular delay de autenticação Microsoft SSO
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simular login Microsoft SSO bem-sucedido
    const userData = {
      ...mockMicrosoftUser,
      rememberMe: true, // SSO geralmente mantém login
      loginTime: new Date().toISOString(),
      loginMethod: 'sso-microsoft'
    };
    onLogin(userData);

    setSsoLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo e Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Building2 className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-medium text-slate-800">Thrower</h1>
              <p className="text-sm text-slate-600">Sistema de Gestão Empresarial</p>
            </div>
          </div>
          <h2 className="text-xl text-slate-700 mb-2">Bem-vindo de volta</h2>
          <p className="text-sm text-slate-600">
            Faça login para acessar seu dashboard
          </p>
        </div>

        {/* Formulário de Login */}
        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-center text-lg">Entrar na conta</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Microsoft SSO Button - Destaque */}
            <div className="mb-6">
              <Button
                onClick={handleMicrosoftSSO}
                disabled={isLoading || ssoLoading}
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-0 shadow-md transition-all"
              >
                {ssoLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-3 animate-spin" />
                    Conectando com Microsoft...
                  </>
                ) : (
                  <>
                    <MicrosoftIcon />
                    <span className="ml-3 font-medium">Entrar com Microsoft</span>
                    <Shield className="ml-auto h-4 w-4 opacity-70" />
                  </>
                )}
              </Button>
              
              <p className="text-xs text-center text-slate-600 mt-2">
                <Shield className="inline h-3 w-3 mr-1" />
                Método preferencial de autenticação corporativa
              </p>
            </div>

            {/* Separador */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <Separator />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-slate-500">Ou acesso local</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="pl-10"
                    disabled={isLoading || ssoLoading}
                  />
                </div>
              </div>

              {/* Senha */}
              <div className="space-y-2">
                <Label htmlFor="password">Senha *</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Digite sua senha"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="pl-10 pr-10"
                    disabled={isLoading || ssoLoading}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading || ssoLoading}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-slate-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-slate-400" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Lembrar de mim */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="rememberMe"
                  checked={formData.rememberMe}
                  onCheckedChange={(checked) => handleInputChange('rememberMe', checked)}
                  disabled={isLoading || ssoLoading}
                />
                <Label htmlFor="rememberMe" className="text-sm text-slate-600">
                  Lembrar de mim
                </Label>
              </div>

              {/* Erro */}
              {error && (
                <Alert variant="destructive" className="py-2">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-sm">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              {/* Botão Login Tradicional */}
              <Button
                type="submit"
                variant="outline"
                className="w-full"
                disabled={isLoading || ssoLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Entrando...
                  </>
                ) : (
                  <>
                    <User className="h-4 w-4 mr-2" />
                    Entrar com Email/Senha
                  </>
                )}
              </Button>
            </form>

            {/* Esqueceu a senha */}
            <div className="text-center mt-6">
              <Button variant="link" className="text-sm text-slate-600 p-0 h-auto">
                Esqueceu a senha?
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Credenciais de teste */}
        <Card className="mt-6 bg-blue-50/50 border-blue-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-blue-800 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Credenciais de Teste
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3 text-xs">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <MicrosoftIcon />
                  <p className="font-medium text-blue-900">Microsoft SSO (Recomendado):</p>
                </div>
                <p className="text-blue-700 ml-6">• Clique no botão "Entrar com Microsoft" acima</p>
                <p className="text-blue-700 ml-6">• Simulação de login corporativo da Ana Silva</p>
              </div>
              
              <div className="pt-2 border-t border-blue-200">
                <p className="font-medium text-blue-900 mb-1">📧 Login Local (Alternativo):</p>
                <p className="text-blue-700">• admin@thrower.com / admin123</p>
                <p className="text-blue-700">• joao@thrower.com / joao123</p>
                <p className="text-blue-700">• maria@thrower.com / maria123</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-xs text-slate-500">
            © 2024 Thrower. Todos os direitos reservados.
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Autenticação segura via Microsoft Azure AD
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;