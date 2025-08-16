# 🏢 Thrower Dashboard

> Sistema de gestão empresarial moderno inspirado no Monday.com

[![Deploy](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://seu-projeto.vercel.app)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61dafb?logo=react)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38b2ac?logo=tailwind-css)](https://tailwindcss.com/)

## ✨ Funcionalidades

- 🔐 **Sistema de Autenticação** - Login seguro com localStorage
- 📊 **Dashboard Multi-módulo** - Interface responsiva e intuitiva
- 📋 **Gestão de Tarefas** - Sistema completo estilo Monday.com
  - ✅ Subtarefas hierárquicas com indentação visual
  - 📅 Cronogramas com barras de progresso temporal
  - 🎯 Status (Todo/Doing/Done) e prioridades (Low/Medium/High)
  - 🔄 Drag & drop para reorganização
- 🏢 **Gestão de Empresas** - CRUD completo com validações
- 💰 **Gestão de Orçamentos** - Análise e aprovação de propostas
- 📏 **Pontos de Função** - Cadastro seguindo metodologia IFPUG
- 📚 **Sistema de Documentação** - Wiki interna colaborativa
- ⚙️ **Configurações** - Personalização completa do sistema

## 🚀 Demo

**[Ver Demo Online](https://seu-projeto.vercel.app)**

### credenciais de Teste:
- **Email:** admin@thrower.com
- **Senha:** admin123

## 🛠️ Tecnologias

### Frontend Stack:
- **Framework:** React 18 + TypeScript
- **Build:** Vite (desenvolvimento e produção)
- **Styling:** Tailwind CSS v4 com CSS Variables
- **Components:** shadcn/ui + Radix UI primitives
- **Icons:** Lucide React (800+ ícones)
- **Forms:** React Hook Form + validações
- **Notifications:** Sonner toast system
- **Drag & Drop:** React Beautiful DnD

### Backend & Infraestrutura:
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Storage:** Supabase Storage (arquivos)
- **Deploy:** Vercel (recomendado) ou GitHub Pages

## 🏃‍♂️ Executar Localmente

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/thrower-dashboard.git

# Entre na pasta
cd thrower-dashboard

# Instale as dependências
npm install

# Execute em modo desenvolvimento
npm run dev

# Acesse http://localhost:3000
```

## 📦 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Inicia servidor de desenvolvimento (porta 3000)

# Build & Deploy
npm run build           # Build de produção
npm run preview         # Preview da build local
npm run deploy          # Deploy para GitHub Pages
npm run deploy:vercel   # Deploy para Vercel

# Code Quality
npm run lint            # Verificar problemas de código
npm run lint:fix        # Corrigir problemas automaticamente
npm run type-check      # Verificar tipos TypeScript
npm run format          # Formatar código com Prettier

# Utilitários
npm run clean           # Limpar cache e build
```

## 📱 Módulos do Sistema

| Módulo | Descrição | Status |
|--------|-----------|--------|
| 🏠 **Dashboard** | Overview geral com métricas e KPIs | ✅ Completo |
| 📋 **Gestão de Tarefas** | Sistema completo estilo Monday.com | ✅ Completo |
| 🏢 **Empresas** | CRUD de empresas com validações | ✅ Completo |
| 💰 **Orçamentos** | Gestão de propostas e aprovações | ✅ Completo |
| 📏 **Pontos de Função** | Cadastro metodologia IFPUG | ✅ Completo |
| 📚 **Documentação** | Wiki colaborativa interna | ✅ Completo |
| 👥 **Equipe** | Gestão de usuários e permissões | ✅ Completo |
| 📊 **Analytics** | Relatórios e métricas avançadas | ✅ Completo |
| ⚙️ **Configurações** | Personalização do sistema | ✅ Completo |

## 🎨 Design System

- **Base Font Size:** 14px (definido em CSS variables)
- **Typography:** Hierarquia clara H1-H4 com line-height 1.5
- **Colors:** Sistema completo com dark/light mode
- **Radius:** Bordas consistentes com --radius variable
- **Spacing:** Grid system responsivo
- **Components:** Baseados em Radix UI com customizações

## 📊 Estrutura de Arquivos

```
thrower-dashboard/
├── components/           # Componentes React
│   ├── ui/              # Componentes shadcn/ui
│   ├── monday/          # Sistema de tarefas Monday.com
│   └── figma/           # Componentes específicos
├── styles/              # Estilos globais
├── utils/               # Utilitários e helpers
├── supabase/            # Configurações Supabase
└── public/              # Assets estáticos
```

## 🔧 Configuração do Ambiente

1. **Node.js**: Versão >= 18.0.0
2. **NPM**: Versão >= 9.0.0
3. **Supabase** (opcional): Para funcionalidades de backend

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch: `git checkout -b minha-feature`
3. Commit: `git commit -m 'feat: adiciona nova feature'`
4. Push: `git push origin minha-feature`
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja [LICENSE](LICENSE) para mais detalhes.

---

<p align="center">
  Desenvolvido com ❤️ para <strong>Thrower</strong>
  <br>
  Sistema de gestão empresarial moderno e profissional
</p>