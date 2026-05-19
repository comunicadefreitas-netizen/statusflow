# 🛠 Development Guide - StatusFlow

## Setup Inicial

### Pré-requisitos
- Node.js 18+
- PostgreSQL 14+
- Redis 7+

### Instalação Local

```bash
# Clone o repositório
git clone https://github.com/comunicadefreitas-netizen/statusflow.git
cd statusflow

# Instale as dependências
cd frontend && npm install
cd ../backend && npm install
cd ..
```

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```bash
cp .env.example .env
```

Edite com suas configurações locais.

## Desenvolvimento com Docker

```bash
# Build e inicie todos os serviços
docker-compose up -d

# Verifique os logs
docker-compose logs -f

# Pare os serviços
docker-compose down
```

## Estrutura de Pastas

### Frontend (`/frontend/src`)
```
src/
├── app/           # Next.js app directory
├── components/    # React components
├── hooks/         # Custom hooks
├── store/         # Zustand stores
├── types/         # TypeScript types
├── utils/         # Helper functions
└── styles/        # Global styles
```

### Backend (`/backend/src`)
```
src/
├── routes/        # API routes
├── controllers/   # Request handlers
├── models/        # Database models
├── middleware/    # Express middleware
├── services/      # Business logic
├── socket/        # WebSocket handlers
├── utils/         # Helper functions
└── config/        # Configuration
```

## Convenções de Código

### Naming
- **Files**: kebab-case (ex: `status-card.tsx`)
- **Functions**: camelCase
- **Components**: PascalCase
- **Constants**: UPPER_SNAKE_CASE

### TypeScript
- Sempre use types explícitos
- Evite `any`
- Use interfaces para estruturas complexas

### Git Workflow

1. Crie uma branch com um prefixo:
   - `feat/` para features
   - `fix/` para bugfixes
   - `docs/` para documentação
   - `chore/` para tarefas

```bash
git checkout -b feat/add-status-update
```

2. Faça commits descritivos:
```bash
git commit -m "feat: add real-time status update via WebSocket"
```

3. Push e abra um Pull Request

## Testing

```bash
# Frontend
cd frontend
npm run test

# Backend
cd backend
npm run test
```

## Database Migrations

```bash
# Criar nova migration
npm run migrate:create -- add_new_column

# Executar migrations
npm run migrate:up

# Reverter última migration
npm run migrate:down
```

## Performance Tips

### Frontend
- Use React Query para caching
- Lazy load components
- Optimize images
- Use `useCallback` para memoization

### Backend
- Cache com Redis
- Use connection pooling
- Index nas colunas frequentes
- Pagine grandes resultados

## Debugging

### Frontend
```bash
# Dev tools estão ativadas automaticamente
# Abra Chrome DevTools (F12)
```

### Backend
```bash
# Use nodemon para auto-reload
# Logs disponíveis em stdout
```

## Troubleshooting

**Problema**: `Cannot find module 'next'`
**Solução**: `cd frontend && npm install`

**Problema**: PostgreSQL connection failed
**Solução**: Verifique `.env` DATABASE_URL

**Problema**: WebSocket não conecta
**Solução**: Verifique se backend está rodando e NEXT_PUBLIC_WS_URL está correto
