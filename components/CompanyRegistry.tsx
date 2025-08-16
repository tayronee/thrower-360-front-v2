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
  Building2, Plus, Search, Filter, Edit, Eye, MoreHorizontal,
  MapPin, Phone, Mail, Globe, Calendar, Users, DollarSign,
  FileText, CheckCircle, AlertCircle, Clock, Trash2, Save,
  UserPlus, Shield, UserX, User, Crown, Settings
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

// Mock data para empresas
const mockCompanies = [
  {
    id: 1,
    nome: 'Tech Solutions Ltda',
    razaoSocial: 'Tech Solutions Desenvolvimento de Software Ltda',
    cnpj: '12.345.678/0001-90',
    inscricaoEstadual: '123.456.789.123',
    email: 'contato@techsolutions.com.br',
    telefone: '(11) 3456-7890',
    website: 'www.techsolutions.com.br',
    endereco: {
      cep: '01234-567',
      logradouro: 'Rua das Tecnologias, 123',
      bairro: 'Centro',
      cidade: 'São Paulo',
      uf: 'SP'
    },
    segmento: 'Tecnologia',
    porte: 'Médio',
    status: 'Ativo',
    dataFundacao: '2015-03-15',
    numeroFuncionarios: 150,
    faturamentoAnual: 5000000,
    observacoes: 'Empresa especializada em desenvolvimento de software personalizado.',
    dataCadastro: '2024-01-15'
  },
  {
    id: 2,
    nome: 'Indústrias Metalúrgicas SA',
    razaoSocial: 'Indústrias Metalúrgicas do Brasil S.A.',
    cnpj: '98.765.432/0001-01',
    inscricaoEstadual: '987.654.321.987',
    email: 'comercial@metalurgicas.com.br',
    telefone: '(11) 2345-6789',
    website: 'www.metalurgicas.com.br',
    endereco: {
      cep: '09876-543',
      logradouro: 'Av. Industrial, 456',
      bairro: 'Distrito Industrial',
      cidade: 'São Bernardo do Campo',
      uf: 'SP'
    },
    segmento: 'Industrial',
    porte: 'Grande',
    status: 'Ativo',
    dataFundacao: '1987-11-20',
    numeroFuncionarios: 500,
    faturamentoAnual: 25000000,
    observacoes: 'Tradicional indústria metalúrgica com 35+ anos de experiência.',
    dataCadastro: '2024-02-03'
  },
  {
    id: 3,
    nome: 'Comércio Digital ME',
    razaoSocial: 'Comércio Digital Microempreendedor Individual',
    cnpj: '11.222.333/0001-44',
    inscricaoEstadual: 'Isento',
    email: 'vendas@comerciodigital.com',
    telefone: '(11) 9 8765-4321',
    website: 'www.comerciodigital.com',
    endereco: {
      cep: '12345-678',
      logradouro: 'Rua do Comércio, 789',
      bairro: 'Vila Comercial',
      cidade: 'São Paulo',
      uf: 'SP'
    },
    segmento: 'Comércio',
    porte: 'Pequeno',
    status: 'Em análise',
    dataFundacao: '2020-08-10',
    numeroFuncionarios: 12,
    faturamentoAnual: 800000,
    observacoes: 'E-commerce em crescimento com foco em produtos eletrônicos.',
    dataCadastro: '2024-03-12'
  }
];

// Mock data para usuários
const mockUsers = [
  {
    id: 1,
    companyId: 1,
    nome: 'Carlos Oliveira',
    email: 'carlos.oliveira@techsolutions.com.br',
    telefone: '(11) 9 9876-5432',
    cpf: '123.456.789-00',
    cargo: 'Desenvolvedor Senior',
    departamento: 'Tecnologia',
    dataAdmissao: '2022-03-15',
    salario: 8500,
    role: 'Desenvolvedor',
    status: 'Ativo',
    permissoes: ['Projetos', 'Tarefas'],
    observacoes: 'Especialista em React e Node.js',
    dataCadastro: '2024-01-15'
  },
  {
    id: 2,
    companyId: 1,
    nome: 'Fernanda Silva',
    email: 'fernanda.silva@techsolutions.com.br',
    telefone: '(11) 9 8765-4321',
    cpf: '987.654.321-00',
    cargo: 'Gerente de Projetos',
    departamento: 'Gestão',
    dataAdmissao: '2021-01-10',
    salario: 12000,
    role: 'Gerente',
    status: 'Ativo',
    permissoes: ['Projetos', 'Tarefas', 'Equipe', 'Relatórios'],
    observacoes: 'Certificação PMP, 8 anos de experiência',
    dataCadastro: '2024-01-15'
  },
  {
    id: 3,
    companyId: 2,
    nome: 'Roberto Santos',
    email: 'roberto.santos@metalurgicas.com.br',
    telefone: '(11) 9 7654-3210',
    cpf: '456.789.123-00',
    cargo: 'Supervisor de Produção',
    departamento: 'Produção',
    dataAdmissao: '2019-05-20',
    salario: 6500,
    role: 'Supervisor',
    status: 'Ativo',
    permissões: ['Produção', 'Qualidade'],
    observacoes: 'Especialista em processos metalúrgicos',
    dataCadastro: '2024-02-03'
  }
];

const CompanyRegistry = () => {
  const [companies, setCompanies] = useState(mockCompanies);
  const [users, setUsers] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [activeUserTab, setActiveUserTab] = useState('list');
  const [formData, setFormData] = useState({
    nome: '',
    razaoSocial: '',
    cnpj: '',
    inscricaoEstadual: '',
    email: '',
    telefone: '',
    website: '',
    cep: '',
    logradouro: '',
    bairro: '',
    cidade: '',
    uf: '',
    segmento: '',
    porte: '',
    status: 'Ativo',
    dataFundacao: '',
    numeroFuncionarios: '',
    faturamentoAnual: '',
    observacoes: ''
  });

  const [userFormData, setUserFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    cpf: '',
    cargo: '',
    departamento: '',
    dataAdmissao: '',
    salario: '',
    role: '',
    status: 'Ativo',
    permissoes: [],
    observacoes: ''
  });

  // Filtros
  const filteredCompanies = companies.filter(company => {
    const matchSearch = company.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       company.cnpj.includes(searchTerm) ||
                       company.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchSegment = selectedSegment === 'all' || company.segmento === selectedSegment;
    const matchStatus = selectedStatus === 'all' || company.status === selectedStatus;
    
    return matchSearch && matchSegment && matchStatus;
  });

  // Usuários da empresa selecionada
  const companyUsers = selectedCompany ? users.filter(user => user.companyId === selectedCompany.id) : [];

  // Stats para dashboard
  const stats = [
    {
      label: 'Total de Empresas',
      value: companies.length.toString(),
      icon: Building2,
      color: 'text-blue-600'
    },
    {
      label: 'Empresas Ativas',
      value: companies.filter(c => c.status === 'Ativo').length.toString(),
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      label: 'Em Análise',
      value: companies.filter(c => c.status === 'Em análise').length.toString(),
      icon: Clock,
      color: 'text-yellow-600'
    },
    {
      label: 'Total Usuários',
      value: users.length.toString(),
      icon: Users,
      color: 'text-purple-600'
    }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleUserInputChange = (field, value) => {
    setUserFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setFormData({
      nome: '',
      razaoSocial: '',
      cnpj: '',
      inscricaoEstadual: '',
      email: '',
      telefone: '',
      website: '',
      cep: '',
      logradouro: '',
      bairro: '',
      cidade: '',
      uf: '',
      segmento: '',
      porte: '',
      status: 'Ativo',
      dataFundacao: '',
      numeroFuncionarios: '',
      faturamentoAnual: '',
      observacoes: ''
    });
  };

  const resetUserForm = () => {
    setUserFormData({
      nome: '',
      email: '',
      telefone: '',
      cpf: '',
      cargo: '',
      departamento: '',
      dataAdmissao: '',
      salario: '',
      role: '',
      status: 'Ativo',
      permissoes: [],
      observacoes: ''
    });
  };

  const handleAdd = () => {
    const newCompany = {
      id: Date.now(),
      ...formData,
      endereco: {
        cep: formData.cep,
        logradouro: formData.logradouro,
        bairro: formData.bairro,
        cidade: formData.cidade,
        uf: formData.uf
      },
      numeroFuncionarios: parseInt(formData.numeroFuncionarios) || 0,
      faturamentoAnual: parseFloat(formData.faturamentoAnual) || 0,
      dataCadastro: new Date().toISOString().split('T')[0]
    };
    
    setCompanies([...companies, newCompany]);
    setIsAddModalOpen(false);
    resetForm();
  };

  const handleEdit = () => {
    if (!selectedCompany) return;
    
    const updatedCompanies = companies.map(company => {
      if (company.id === selectedCompany.id) {
        return {
          ...company,
          ...formData,
          endereco: {
            cep: formData.cep,
            logradouro: formData.logradouro,
            bairro: formData.bairro,
            cidade: formData.cidade,
            uf: formData.uf
          },
          numeroFuncionarios: parseInt(formData.numeroFuncionarios) || 0,
          faturamentoAnual: parseFloat(formData.faturamentoAnual) || 0
        };
      }
      return company;
    });
    
    setCompanies(updatedCompanies);
    setIsEditModalOpen(false);
    resetForm();
    setSelectedCompany(null);
  };

  const handleAddUser = () => {
    if (!selectedCompany) return;

    const newUser = {
      id: Date.now(),
      companyId: selectedCompany.id,
      ...userFormData,
      salario: parseFloat(userFormData.salario) || 0,
      permissoes: userFormData.permissoes || [],
      dataCadastro: new Date().toISOString().split('T')[0]
    };

    setUsers([...users, newUser]);
    setIsUserModalOpen(false);
    resetUserForm();
    setSelectedUser(null);
  };

  const handleEditUser = () => {
    if (!selectedUser) return;

    const updatedUsers = users.map(user => {
      if (user.id === selectedUser.id) {
        return {
          ...user,
          ...userFormData,
          salario: parseFloat(userFormData.salario) || 0,
          permissoes: userFormData.permissoes || []
        };
      }
      return user;
    });

    setUsers(updatedUsers);
    setIsUserModalOpen(false);
    resetUserForm();
    setSelectedUser(null);
  };

  const handleView = (company) => {
    setSelectedCompany(company);
    setIsViewModalOpen(true);
  };

  const handleEditClick = (company) => {
    setSelectedCompany(company);
    setFormData({
      nome: company.nome,
      razaoSocial: company.razaoSocial,
      cnpj: company.cnpj,
      inscricaoEstadual: company.inscricaoEstadual,
      email: company.email,
      telefone: company.telefone,
      website: company.website,
      cep: company.endereco.cep,
      logradouro: company.endereco.logradouro,
      bairro: company.endereco.bairro,
      cidade: company.endereco.cidade,
      uf: company.endereco.uf,
      segmento: company.segmento,
      porte: company.porte,
      status: company.status,
      dataFundacao: company.dataFundacao,
      numeroFuncionarios: company.numeroFuncionarios.toString(),
      faturamentoAnual: company.faturamentoAnual.toString(),
      observacoes: company.observacoes || ''
    });
    setIsEditModalOpen(true);
  };

  const handleUserEditClick = (user) => {
    setSelectedUser(user);
    setUserFormData({
      nome: user.nome,
      email: user.email,
      telefone: user.telefone,
      cpf: user.cpf,
      cargo: user.cargo,
      departamento: user.departamento,
      dataAdmissao: user.dataAdmissao,
      salario: user.salario.toString(),
      role: user.role,
      status: user.status,
      permissoes: user.permissoes || [],
      observacoes: user.observacoes || ''
    });
    setIsUserModalOpen(true);
  };

  const handleRowClick = (company, event) => {
    if (event.target.closest('button')) {
      return;
    }
    handleEditClick(company);
  };

  const handleDelete = (companyId) => {
    if (window.confirm('Tem certeza que deseja excluir esta empresa? Esta ação não pode ser desfeita.')) {
      setCompanies(companies.filter(company => company.id !== companyId));
      // Remove usuários da empresa
      setUsers(users.filter(user => user.companyId !== companyId));
      if (selectedCompany && selectedCompany.id === companyId) {
        setIsViewModalOpen(false);
        setIsEditModalOpen(false);
        setSelectedCompany(null);
      }
    }
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Tem certeza que deseja excluir este usuário? Esta ação não pode ser desfeita.')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      'Ativo': 'default',
      'Em análise': 'secondary',
      'Inativo': 'destructive'
    };
    return <Badge variant={variants[status] || 'outline'}>{status}</Badge>;
  };

  const getPorteBadge = (porte) => {
    const colors = {
      'Pequeno': 'bg-blue-100 text-blue-800',
      'Médio': 'bg-green-100 text-green-800',
      'Grande': 'bg-purple-100 text-purple-800'
    };
    return <Badge className={colors[porte] || ''}>{porte}</Badge>;
  };

  const getRoleBadge = (role) => {
    const colors = {
      'Administrador': 'bg-red-100 text-red-800',
      'Gerente': 'bg-purple-100 text-purple-800',
      'Supervisor': 'bg-blue-100 text-blue-800',
      'Desenvolvedor': 'bg-green-100 text-green-800',
      'Analista': 'bg-yellow-100 text-yellow-800'
    };
    const icons = {
      'Administrador': Crown,
      'Gerente': Settings,
      'Supervisor': Shield,
      'Desenvolvedor': User,
      'Analista': User
    };
    const Icon = icons[role] || User;
    return (
      <Badge className={`${colors[role] || ''} flex items-center gap-1`}>
        <Icon className="h-3 w-3" />
        {role}
      </Badge>
    );
  };

  const CompanyForm = ({ isEdit = false }) => (
    <Tabs defaultValue="basic" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="basic">Dados Básicos</TabsTrigger>
        <TabsTrigger value="address">Endereço</TabsTrigger>
        <TabsTrigger value="details">Detalhes</TabsTrigger>
      </TabsList>

      <TabsContent value="basic" className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="nome">Nome Fantasia *</Label>
            <Input
              id="nome"
              value={formData.nome}
              onChange={(e) => handleInputChange('nome', e.target.value)}
              placeholder="Ex: Tech Solutions"
            />
          </div>
          <div>
            <Label htmlFor="razaoSocial">Razão Social *</Label>
            <Input
              id="razaoSocial"
              value={formData.razaoSocial}
              onChange={(e) => handleInputChange('razaoSocial', e.target.value)}
              placeholder="Ex: Tech Solutions Ltda"
            />
          </div>
          <div>
            <Label htmlFor="cnpj">CNPJ *</Label>
            <Input
              id="cnpj"
              value={formData.cnpj}
              onChange={(e) => handleInputChange('cnpj', e.target.value)}
              placeholder="00.000.000/0000-00"
            />
          </div>
          <div>
            <Label htmlFor="inscricaoEstadual">Inscrição Estadual</Label>
            <Input
              id="inscricaoEstadual"
              value={formData.inscricaoEstadual}
              onChange={(e) => handleInputChange('inscricaoEstadual', e.target.value)}
              placeholder="Ex: 123.456.789.123"
            />
          </div>
          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="contato@empresa.com"
            />
          </div>
          <div>
            <Label htmlFor="telefone">Telefone *</Label>
            <Input
              id="telefone"
              value={formData.telefone}
              onChange={(e) => handleInputChange('telefone', e.target.value)}
              placeholder="(11) 3456-7890"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="website">Website</Label>
            <Input
              id="website"
              value={formData.website}
              onChange={(e) => handleInputChange('website', e.target.value)}
              placeholder="www.empresa.com"
            />
          </div>
        </div>
      </TabsContent>

      <TabsContent value="address" className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="cep">CEP *</Label>
            <Input
              id="cep"
              value={formData.cep}
              onChange={(e) => handleInputChange('cep', e.target.value)}
              placeholder="00000-000"
            />
          </div>
          <div>
            <Label htmlFor="uf">UF *</Label>
            <Select value={formData.uf} onValueChange={(value) => handleInputChange('uf', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="SP">São Paulo</SelectItem>
                <SelectItem value="RJ">Rio de Janeiro</SelectItem>
                <SelectItem value="MG">Minas Gerais</SelectItem>
                <SelectItem value="RS">Rio Grande do Sul</SelectItem>
                <SelectItem value="PR">Paraná</SelectItem>
                <SelectItem value="SC">Santa Catarina</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="logradouro">Logradouro *</Label>
            <Input
              id="logradouro"
              value={formData.logradouro}
              onChange={(e) => handleInputChange('logradouro', e.target.value)}
              placeholder="Rua, Av, etc."
            />
          </div>
          <div>
            <Label htmlFor="bairro">Bairro *</Label>
            <Input
              id="bairro"
              value={formData.bairro}
              onChange={(e) => handleInputChange('bairro', e.target.value)}
              placeholder="Nome do bairro"
            />
          </div>
          <div>
            <Label htmlFor="cidade">Cidade *</Label>
            <Input
              id="cidade"
              value={formData.cidade}
              onChange={(e) => handleInputChange('cidade', e.target.value)}
              placeholder="Nome da cidade"
            />
          </div>
        </div>
      </TabsContent>

      <TabsContent value="details" className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="segmento">Segmento *</Label>
            <Select value={formData.segmento} onValueChange={(value) => handleInputChange('segmento', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Tecnologia">Tecnologia</SelectItem>
                <SelectItem value="Industrial">Industrial</SelectItem>
                <SelectItem value="Comércio">Comércio</SelectItem>
                <SelectItem value="Serviços">Serviços</SelectItem>
                <SelectItem value="Saúde">Saúde</SelectItem>
                <SelectItem value="Educação">Educação</SelectItem>
                <SelectItem value="Financeiro">Financeiro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="porte">Porte *</Label>
            <Select value={formData.porte} onValueChange={(value) => handleInputChange('porte', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pequeno">Pequeno</SelectItem>
                <SelectItem value="Médio">Médio</SelectItem>
                <SelectItem value="Grande">Grande</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="status">Status *</Label>
            <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Ativo">Ativo</SelectItem>
                <SelectItem value="Em análise">Em análise</SelectItem>
                <SelectItem value="Inativo">Inativo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="dataFundacao">Data de Fundação</Label>
            <Input
              id="dataFundacao"
              type="date"
              value={formData.dataFundacao}
              onChange={(e) => handleInputChange('dataFundacao', e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="numeroFuncionarios">Número de Funcionários</Label>
            <Input
              id="numeroFuncionarios"
              type="number"
              value={formData.numeroFuncionarios}
              onChange={(e) => handleInputChange('numeroFuncionarios', e.target.value)}
              placeholder="0"
            />
          </div>
          <div>
            <Label htmlFor="faturamentoAnual">Faturamento Anual (R$)</Label>
            <Input
              id="faturamentoAnual"
              type="number"
              value={formData.faturamentoAnual}
              onChange={(e) => handleInputChange('faturamentoAnual', e.target.value)}
              placeholder="0"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="observacoes">Observações</Label>
            <Textarea
              id="observacoes"
              value={formData.observacoes}
              onChange={(e) => handleInputChange('observacoes', e.target.value)}
              placeholder="Informações adicionais sobre a empresa..."
              rows={3}
            />
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );

  const UserForm = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="userNome">Nome Completo *</Label>
          <Input
            id="userNome"
            value={userFormData.nome}
            onChange={(e) => handleUserInputChange('nome', e.target.value)}
            placeholder="Ex: João Silva"
          />
        </div>
        <div>
          <Label htmlFor="userEmail">Email *</Label>
          <Input
            id="userEmail"
            type="email"
            value={userFormData.email}
            onChange={(e) => handleUserInputChange('email', e.target.value)}
            placeholder="joao@empresa.com"
          />
        </div>
        <div>
          <Label htmlFor="userTelefone">Telefone</Label>
          <Input
            id="userTelefone"
            value={userFormData.telefone}
            onChange={(e) => handleUserInputChange('telefone', e.target.value)}
            placeholder="(11) 9 9999-9999"
          />
        </div>
        <div>
          <Label htmlFor="userCpf">CPF</Label>
          <Input
            id="userCpf"
            value={userFormData.cpf}
            onChange={(e) => handleUserInputChange('cpf', e.target.value)}
            placeholder="000.000.000-00"
          />
        </div>
        <div>
          <Label htmlFor="userCargo">Cargo *</Label>
          <Input
            id="userCargo"
            value={userFormData.cargo}
            onChange={(e) => handleUserInputChange('cargo', e.target.value)}
            placeholder="Ex: Desenvolvedor Senior"
          />
        </div>
        <div>
          <Label htmlFor="userDepartamento">Departamento</Label>
          <Select value={userFormData.departamento} onValueChange={(value) => handleUserInputChange('departamento', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Tecnologia">Tecnologia</SelectItem>
              <SelectItem value="Gestão">Gestão</SelectItem>
              <SelectItem value="Produção">Produção</SelectItem>
              <SelectItem value="Vendas">Vendas</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="Financeiro">Financeiro</SelectItem>
              <SelectItem value="RH">Recursos Humanos</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="userDataAdmissao">Data de Admissão</Label>
          <Input
            id="userDataAdmissao"
            type="date"
            value={userFormData.dataAdmissao}
            onChange={(e) => handleUserInputChange('dataAdmissao', e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="userSalario">Salário (R$)</Label>
          <Input
            id="userSalario"
            type="number"
            value={userFormData.salario}
            onChange={(e) => handleUserInputChange('salario', e.target.value)}
            placeholder="0"
          />
        </div>
        <div>
          <Label htmlFor="userRole">Perfil/Role *</Label>
          <Select value={userFormData.role} onValueChange={(value) => handleUserInputChange('role', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Administrador">Administrador</SelectItem>
              <SelectItem value="Gerente">Gerente</SelectItem>
              <SelectItem value="Supervisor">Supervisor</SelectItem>
              <SelectItem value="Desenvolvedor">Desenvolvedor</SelectItem>
              <SelectItem value="Analista">Analista</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="userStatus">Status *</Label>
          <Select value={userFormData.status} onValueChange={(value) => handleUserInputChange('status', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Ativo">Ativo</SelectItem>
              <SelectItem value="Inativo">Inativo</SelectItem>
              <SelectItem value="Licença">Em Licença</SelectItem>
              <SelectItem value="Férias">Em Férias</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="userObservacoes">Observações</Label>
          <Textarea
            id="userObservacoes"
            value={userFormData.observacoes}
            onChange={(e) => handleUserInputChange('observacoes', e.target.value)}
            placeholder="Informações adicionais sobre o usuário..."
            rows={3}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:items-center md:justify-between">
        <div>
          <h1 className="flex items-center gap-3">
            <Building2 className="h-6 w-6" />
            Cadastro de Empresas
          </h1>
          <p className="text-muted-foreground text-sm">
            Gestão completa do cadastro de empresas e usuários vinculados
          </p>
        </div>
        <Button onClick={() => {
          resetForm();
          setIsAddModalOpen(true);
        }}>
          <Plus className="h-4 w-4 mr-2" />
          Nova Empresa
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
              <Label htmlFor="search">Buscar Empresa</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Nome, CNPJ ou email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Label htmlFor="segment-filter">Segmento</Label>
              <Select value={selectedSegment} onValueChange={setSelectedSegment}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="Tecnologia">Tecnologia</SelectItem>
                  <SelectItem value="Industrial">Industrial</SelectItem>
                  <SelectItem value="Comércio">Comércio</SelectItem>
                  <SelectItem value="Serviços">Serviços</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Label htmlFor="status-filter">Status</Label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="Ativo">Ativo</SelectItem>
                  <SelectItem value="Em análise">Em análise</SelectItem>
                  <SelectItem value="Inativo">Inativo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Companies Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            Empresas Cadastradas ({filteredCompanies.length})
            <span className="text-sm text-muted-foreground font-normal ml-2">
              • Clique em uma linha para editar
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Empresa</TableHead>
                  <TableHead>CNPJ</TableHead>
                  <TableHead>Segmento</TableHead>
                  <TableHead>Porte</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Usuários</TableHead>
                  <TableHead>Funcionários</TableHead>
                  <TableHead className="w-[140px]">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCompanies.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                      Nenhuma empresa encontrada
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredCompanies.map((company) => {
                    const userCount = users.filter(u => u.companyId === company.id).length;
                    return (
                      <TableRow 
                        key={company.id}
                        className="cursor-pointer hover:bg-muted/50 transition-colors"
                        onClick={(e) => handleRowClick(company, e)}
                        title="Clique para editar esta empresa"
                      >
                        <TableCell>
                          <div>
                            <div className="font-medium">{company.nome}</div>
                            <div className="text-sm text-muted-foreground">{company.razaoSocial}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-mono text-sm">{company.cnpj}</div>
                        </TableCell>
                        <TableCell>{company.segmento}</TableCell>
                        <TableCell>{getPorteBadge(company.porte)}</TableCell>
                        <TableCell>{getStatusBadge(company.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span>{userCount}</span>
                          </div>
                        </TableCell>
                        <TableCell>{company.numeroFuncionarios.toLocaleString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleView(company);
                              }}
                              className="h-8 w-8 p-0"
                              title="Visualizar detalhes"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditClick(company);
                              }}
                              className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700"
                              title="Editar empresa"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(company.id);
                              }}
                              className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                              title="Excluir empresa"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add Company Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Cadastrar Nova Empresa
            </DialogTitle>
          </DialogHeader>
          <CompanyForm />
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleAdd}>
              <Plus className="h-4 w-4 mr-2" />
              Cadastrar Empresa
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Company Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit className="h-5 w-5" />
              Editar Empresa: {selectedCompany?.nome}
            </DialogTitle>
          </DialogHeader>
          <CompanyForm isEdit={true} />
          <DialogFooter>
            <Button 
              variant="destructive" 
              onClick={() => {
                setIsEditModalOpen(false);
                handleDelete(selectedCompany.id);
              }}
              className="mr-auto"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Excluir Empresa
            </Button>
            <Button variant="outline" onClick={() => {
              setIsEditModalOpen(false);
              resetForm();
              setSelectedCompany(null);
            }}>
              Cancelar
            </Button>
            <Button onClick={handleEdit} className="bg-blue-600 hover:bg-blue-700">
              <Save className="h-4 w-4 mr-2" />
              Salvar Alterações
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Company Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              {selectedCompany?.nome}
            </DialogTitle>
          </DialogHeader>
          
          {selectedCompany && (
            <Tabs defaultValue="company" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="company">Dados da Empresa</TabsTrigger>
                <TabsTrigger value="users" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Usuários ({companyUsers.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="company" className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-medium">{selectedCompany.nome}</h3>
                    <p className="text-muted-foreground">{selectedCompany.razaoSocial}</p>
                  </div>
                  <div className="flex gap-2">
                    {getStatusBadge(selectedCompany.status)}
                    {getPorteBadge(selectedCompany.porte)}
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Informações Legais
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <Label>CNPJ</Label>
                        <p className="font-mono">{selectedCompany.cnpj}</p>
                      </div>
                      <div>
                        <Label>Inscrição Estadual</Label>
                        <p>{selectedCompany.inscricaoEstadual}</p>
                      </div>
                      <div>
                        <Label>Data de Fundação</Label>
                        <p>{new Date(selectedCompany.dataFundacao).toLocaleDateString('pt-BR')}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        Contato
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <Label>Telefone</Label>
                        <p>{selectedCompany.telefone}</p>
                      </div>
                      <div>
                        <Label>Email</Label>
                        <p>{selectedCompany.email}</p>
                      </div>
                      <div>
                        <Label>Website</Label>
                        <p>{selectedCompany.website}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Endereço
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <Label>CEP</Label>
                        <p>{selectedCompany.endereco.cep}</p>
                      </div>
                      <div>
                        <Label>Endereço</Label>
                        <p>{selectedCompany.endereco.logradouro}</p>
                        <p>{selectedCompany.endereco.bairro}</p>
                        <p>{selectedCompany.endereco.cidade} - {selectedCompany.endereco.uf}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Building2 className="h-4 w-4" />
                        Informações Empresariais
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <Label>Segmento</Label>
                        <p>{selectedCompany.segmento}</p>
                      </div>
                      <div>
                        <Label>Número de Funcionários</Label>
                        <p>{selectedCompany.numeroFuncionarios.toLocaleString()}</p>
                      </div>
                      <div>
                        <Label>Faturamento Anual</Label>
                        <p>R$ {selectedCompany.faturamentoAnual.toLocaleString()}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {selectedCompany.observacoes && (
                  <>
                    <Separator />
                    <div>
                      <Label>Observações</Label>
                      <p className="text-sm mt-1">{selectedCompany.observacoes}</p>
                    </div>
                  </>
                )}
              </TabsContent>

              <TabsContent value="users" className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium">Usuários da Empresa</h3>
                    <p className="text-sm text-muted-foreground">
                      Gerencie os usuários vinculados a {selectedCompany.nome}
                    </p>
                  </div>
                  <Button 
                    onClick={() => {
                      resetUserForm();
                      setSelectedUser(null);
                      setIsUserModalOpen(true);
                    }}
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    Novo Usuário
                  </Button>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Usuário</TableHead>
                        <TableHead>Cargo</TableHead>
                        <TableHead>Departamento</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Salário</TableHead>
                        <TableHead className="w-[120px]">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {companyUsers.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                            <div className="flex flex-col items-center gap-2">
                              <UserX className="h-8 w-8 text-muted-foreground" />
                              <p>Nenhum usuário cadastrado para esta empresa</p>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => {
                                  resetUserForm();
                                  setSelectedUser(null);
                                  setIsUserModalOpen(true);
                                }}
                              >
                                <UserPlus className="h-4 w-4 mr-2" />
                                Cadastrar Primeiro Usuário
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ) : (
                        companyUsers.map((user) => (
                          <TableRow key={user.id} className="hover:bg-muted/50">
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarFallback>{user.nome.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="font-medium">{user.nome}</div>
                                  <div className="text-sm text-muted-foreground">{user.email}</div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>{user.cargo}</TableCell>
                            <TableCell>{user.departamento}</TableCell>
                            <TableCell>{getRoleBadge(user.role)}</TableCell>
                            <TableCell>{getStatusBadge(user.status)}</TableCell>
                            <TableCell>R$ {user.salario.toLocaleString()}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleUserEditClick(user)}
                                  className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700"
                                  title="Editar usuário"
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleDeleteUser(user.id)}
                                  className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                                  title="Excluir usuário"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            </Tabs>
          )}

          <DialogFooter className="flex justify-between">
            <Button 
              variant="destructive" 
              onClick={() => {
                setIsViewModalOpen(false);
                handleDelete(selectedCompany.id);
              }}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Excluir Empresa
            </Button>
            <Button 
              onClick={() => {
                setIsViewModalOpen(false);
                handleEditClick(selectedCompany);
              }}
            >
              <Edit className="h-4 w-4 mr-2" />
              Editar Empresa
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* User Modal */}
      <Dialog open={isUserModalOpen} onOpenChange={setIsUserModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedUser ? <Edit className="h-5 w-5" /> : <UserPlus className="h-5 w-5" />}
              {selectedUser ? `Editar Usuário: ${selectedUser.nome}` : `Novo Usuário - ${selectedCompany?.nome}`}
            </DialogTitle>
          </DialogHeader>
          <UserForm />
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setIsUserModalOpen(false);
              resetUserForm();
              setSelectedUser(null);
            }}>
              Cancelar
            </Button>
            <Button onClick={selectedUser ? handleEditUser : handleAddUser}>
              {selectedUser ? <Save className="h-4 w-4 mr-2" /> : <UserPlus className="h-4 w-4 mr-2" />}
              {selectedUser ? 'Salvar Alterações' : 'Cadastrar Usuário'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CompanyRegistry;