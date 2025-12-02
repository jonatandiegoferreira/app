# 🚀 Aurabela Delivery - Next.js 15

Aplicação migrada de **FastAPI + React** para **Next.js 15** com deploy otimizado para **Vercel**.

---

## 📋 Stack Tecnológica

- **Framework:** Next.js 15 (App Router)
- **Linguagem:** TypeScript
- **Banco de Dados:** MySQL (seu servidor)
- **ORM:** Prisma
- **Autenticação:** NextAuth.js v5
- **Estilização:** Tailwind CSS
- **Componentes UI:** Radix UI (shadcn/ui)
- **Forms:** React Hook Form + Zod
- **Ícones:** Lucide React

---

## ⚙️ Configuração Inicial

### 1. Instalar Dependências

```bash
yarn install
```

### 2. Configurar Variáveis de Ambiente

Crie o arquivo `.env.local` na raiz do projeto:

```bash
cp .env.local.example .env.local
```

Edite `.env.local` com suas credenciais:

```env
# Database - Seu MySQL
DATABASE_URL="mysql://usuario:senha@seu-servidor.com:3306/nome_database"

# NextAuth
NEXTAUTH_SECRET="sua-chave-secreta-aleatoria"
NEXTAUTH_URL="http://localhost:3000"
```

**Gerar NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### 3. Configurar Banco de Dados

#### 3.1. Criar Database no MySQL

Conecte-se ao seu servidor MySQL e crie o database:

```sql
CREATE DATABASE aurabeladelivery CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### 3.2. Executar Migrações do Prisma

```bash
# Gerar o Prisma Client
yarn prisma generate

# Criar as tabelas no banco de dados
yarn prisma db push

# OU usar migrations (recomendado para produção)
yarn prisma migrate dev --name init
```

#### 3.3. (Opcional) Visualizar o Banco de Dados

```bash
yarn prisma studio
```

Abre interface web em `http://localhost:5555` para gerenciar dados.

---

## 🚀 Executar em Desenvolvimento

```bash
yarn dev
```

Acesse: **http://localhost:3000**

---

## 🏗️ Estrutura do Projeto

```
/app/
├── app/                      # Next.js App Router
│   ├── api/                 # API Routes (Backend)
│   │   ├── route.ts        # GET /api (Hello World)
│   │   ├── status/
│   │   │   └── route.ts    # GET/POST /api/status
│   │   └── auth/
│   │       ├── [...nextauth]/route.ts  # NextAuth
│   │       └── register/route.ts       # Registro
│   ├── layout.tsx          # Layout raiz
│   ├── page.tsx            # Página home
│   └── globals.css         # Estilos globais
│
├── components/             # Componentes React
│   └── ui/                # Radix UI components
│
├── lib/
│   ├── prisma.ts          # Prisma Client
│   ├── auth.ts            # NextAuth config
│   └── utils.ts           # Utilitários
│
├── prisma/
│   └── schema.prisma      # Schema do banco
│
├── types/                 # TypeScript types
│
├── .env.local            # Variáveis de ambiente (local)
├── .env.local.example    # Template de variáveis
├── next.config.js        # Configuração Next.js
├── tailwind.config.ts    # Tailwind CSS
└── package.json          # Dependências
```

---

## 📡 API Routes (Backend)

### Endpoints Disponíveis:

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api` | Hello World |
| GET | `/api/status` | Lista todos status checks |
| POST | `/api/status` | Cria novo status check |
| POST | `/api/auth/register` | Registro de usuário |
| POST | `/api/auth/[...nextauth]` | Login (NextAuth) |

### Exemplo de Uso:

**Criar Status Check:**
```bash
curl -X POST http://localhost:3000/api/status \
  -H "Content-Type: application/json" \
  -d '{"clientName": "João Silva"}'
```

**Listar Status Checks:**
```bash
curl http://localhost:3000/api/status
```

---

## 🔐 Autenticação

### Registrar Usuário:

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

### Login:

Use NextAuth.js no frontend ou via API.

---

## 🗄️ Prisma Commands

```bash
# Gerar Prisma Client
yarn prisma generate

# Criar migration
yarn prisma migrate dev --name nome_da_migration

# Aplicar migrations em produção
yarn prisma migrate deploy

# Resetar banco de dados (CUIDADO!)
yarn prisma migrate reset

# Abrir Prisma Studio
yarn prisma studio

# Formatar schema
yarn prisma format
```

---

## 📦 Deploy no Vercel

### 1. Instalar Vercel CLI (opcional)

```bash
npm i -g vercel
```

### 2. Deploy via Git (Recomendado)

1. Commit seu código no GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Clique em "New Project"
4. Conecte seu repositório
5. Configure as variáveis de ambiente:

**Environment Variables no Vercel:**
```
DATABASE_URL=mysql://usuario:senha@seu-servidor.com:3306/database
NEXTAUTH_SECRET=sua-chave-secreta
NEXTAUTH_URL=https://seu-app.vercel.app
```

6. Deploy automático!

### 3. Deploy via CLI

```bash
vercel
```

---

## 🔧 Configuração MySQL no Servidor

Certifique-se de que seu MySQL aceita conexões remotas:

### 1. Criar usuário para acesso remoto:

```sql
CREATE USER 'vercel_user'@'%' IDENTIFIED BY 'senha_forte';
GRANT ALL PRIVILEGES ON aurabeladelivery.* TO 'vercel_user'@'%';
FLUSH PRIVILEGES;
```

### 2. Configurar `my.cnf` ou `my.ini`:

```ini
[mysqld]
bind-address = 0.0.0.0
```

### 3. Firewall:

Libere a porta 3306 para conexões externas (com cuidado!).

---

## 🔍 Troubleshooting

### Erro de conexão com MySQL:

```
Error: P1001: Can't reach database server
```

**Soluções:**
- Verifique se o MySQL está rodando
- Confirme host, porta, usuário e senha
- Verifique firewall do servidor
- Teste conexão com `mysql -h HOST -u USER -p`

### Prisma Client não encontrado:

```bash
yarn prisma generate
```

### Erro de NEXTAUTH_SECRET:

Gere uma nova secret:
```bash
openssl rand -base64 32
```

---

## 🎨 Componentes UI Disponíveis

Todos os componentes Radix UI foram migrados:

- Accordion
- Alert Dialog
- Avatar
- Button
- Card
- Checkbox
- Dialog
- Dropdown Menu
- Form
- Input
- Select
- Tabs
- Toast
- E muitos mais...

Localizados em: `/components/ui/`

---

## 📚 Documentação

- [Next.js 15](https://nextjs.org/docs)
- [Prisma](https://www.prisma.io/docs)
- [NextAuth.js](https://next-auth.js.org)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com)
- [Vercel](https://vercel.com/docs)

---

## 🆘 Suporte

Criado com 💙 usando **Emergent**

Para mais informações: [emergent.sh](https://emergent.sh)

---

## 📝 Diferenças da Versão Anterior

| Aspecto | Antes (FastAPI + React) | Agora (Next.js 15) |
|---------|------------------------|---------------------|
| Backend | FastAPI (Python) | Next.js API Routes (TypeScript) |
| Frontend | React 19 + CRA | Next.js 15 (React 19 integrado) |
| Database Driver | Motor (MongoDB) | Prisma (MySQL) |
| Roteamento | React Router | Next.js App Router |
| Deploy | Separado | Unificado no Vercel |
| Hot Reload | Sim | Sim (mais rápido) |
| SSR/SSG | Não | Sim (nativo) |

---

**Pronto para o deploy! 🚀**
