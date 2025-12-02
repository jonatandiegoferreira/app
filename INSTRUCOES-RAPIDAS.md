# 🚀 INSTRUÇÕES RÁPIDAS - Next.js 15

## ✅ O QUE JÁ ESTÁ PRONTO:

- ✅ Next.js 15 instalado e configurado
- ✅ TypeScript configurado
- ✅ Prisma ORM configurado
- ✅ NextAuth.js configurado
- ✅ Tailwind CSS + Radix UI
- ✅ API Routes migradas
- ✅ Componentes UI migrados
- ✅ Build testado e funcionando

---

## ⚠️ O QUE VOCÊ PRECISA FAZER:

### 1. Configurar Variáveis de Ambiente

Edite o arquivo `.env.local` na raiz do projeto:

```bash
# Suas credenciais MySQL
DATABASE_URL="mysql://usuario:senha@seu-servidor.com:3306/aurabeladelivery"

# Gere uma chave secreta:
# openssl rand -base64 32
NEXTAUTH_SECRET="sua-chave-aleatoria-aqui"

NEXTAUTH_URL="http://localhost:3000"
```

### 2. Criar Database no MySQL

Conecte-se ao seu MySQL e execute:

```sql
CREATE DATABASE aurabeladelivery CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Executar Migrações

```bash
cd /app
yarn prisma db push
```

### 4. Iniciar Aplicação

```bash
yarn dev
```

Acesse: **http://localhost:3000**

---

## 🚀 DEPLOY NO VERCEL:

### Opção 1: Via Interface Web (Mais Fácil)

1. Acesse: https://vercel.com
2. Clique em "New Project"
3. Conecte seu repositório GitHub
4. Configure as variáveis de ambiente:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` (use a URL do Vercel)
5. Deploy!

### Opção 2: Via CLI

```bash
npm i -g vercel
vercel
```

---

## 🗄️ COMANDOS ÚTEIS:

```bash
# Desenvolvimento
yarn dev

# Build
yarn build

# Produção
yarn start

# Prisma Studio (visualizar dados)
yarn prisma studio

# Gerar Prisma Client
yarn prisma generate

# Criar migration
yarn prisma migrate dev --name nome
```

---

## 📁 ARQUIVOS IMPORTANTES:

- `/app/.env.local` - Variáveis de ambiente (CONFIGURAR!)
- `/app/prisma/schema.prisma` - Schema do banco
- `/app/app/api/` - Backend (API Routes)
- `/app/app/page.tsx` - Página inicial
- `/app/components/ui/` - Componentes UI

---

## 📚 DOCUMENTAÇÃO COMPLETA:

Veja: `/app/README-NEXTJS.md`

---

## ✅ CHECKLIST:

- [ ] Configurei `.env.local` com minhas credenciais MySQL
- [ ] Criei o database no MySQL
- [ ] Executei `yarn prisma db push`
- [ ] Executei `yarn dev`
- [ ] Acessei http://localhost:3000
- [ ] Testei criar um status check
- [ ] Configurei deploy no Vercel

---

**Pronto! Sua aplicação está migrada para Next.js 15! 🎉**
