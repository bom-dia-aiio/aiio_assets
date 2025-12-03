# AIIO Assets

Plataforma web para controle de ativos imobilizados com tema escuro e design moderno.

## 🚀 Tecnologias

- **Backend**: Node.js + Express + TypeScript + Supabase
- **Frontend**: Vite + React + TypeScript + TailwindCSS
- **Banco de Dados**: Supabase (PostgreSQL)

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Conta no Supabase (gratuita)
- npm ou yarn

## 🔧 Configuração

### 1. Criar Projeto no Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Crie uma nova conta ou faça login
3. Crie um novo projeto
4. Anote as credenciais:
   - Project URL
   - anon/public key
   - service_role key (opcional, para admin)

### 2. Configurar Banco de Dados

1. No dashboard do Supabase, vá em **SQL Editor**
2. Copie o conteúdo do arquivo `supabase/schema.sql`
3. Cole e execute o SQL no editor
4. Verifique se as tabelas foram criadas em **Table Editor**

### 3. Configurar Variáveis de Ambiente

#### Backend

1. Copie `.env.example` para `.env` na pasta `backend/`:
```bash
cd backend
cp .env.example .env
```

2. Edite `.env` e preencha:
```
SUPABASE_URL=sua_url_do_supabase
SUPABASE_ANON_KEY=sua_chave_anon_publica
PORT=3001
```

#### Frontend

1. Copie `.env.example` para `.env` na pasta `frontend/`:
```bash
cd frontend
cp .env.example .env
```

2. Edite `.env` e preencha:
```
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anon_publica
VITE_API_URL=http://localhost:3001/api
```

### 4. Instalar Dependências

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

## 🏃 Executar

### Backend

```bash
cd backend
npm run dev
```

O backend estará rodando em `http://localhost:3001`

### Frontend

```bash
cd frontend
npm run dev
```

O frontend estará rodando em `http://localhost:5173`

## 📁 Estrutura do Projeto

```
/
├── backend/          # API Express + TypeScript
├── frontend/         # App React + Vite
├── supabase/         # Schema SQL
├── preview.html      # Preview standalone
└── README.md
```

## 🔐 Autenticação

- Login via Supabase Auth (email/senha)
- Token JWT enviado automaticamente nas requisições
- RLS (Row Level Security) garante isolamento de dados por usuário

## 📊 Funcionalidades

- ✅ Autenticação completa
- ✅ CRUD de Ativos
- ✅ CRUD de Categorias
- ✅ Dashboard com KPIs
- ✅ Cálculo de depreciação linear
- ✅ Relatórios e exportação CSV
- ✅ Busca e filtros
- ✅ Interface responsiva e moderna

## 🎨 Design

- Tema escuro com paleta roxa/violeta
- Microinterações suaves
- Bordas arredondadas (12-20px)
- Tipografia: Sora (headings) + Nunito Sans (texto)

## 📝 Licença

MIT

