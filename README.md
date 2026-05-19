# 🚀 StatusFlow - Central Operacional em Tempo Real

Uma plataforma web moderna, rápida e responsiva focada em **acelerar atualização operacional** de status de equipes e veículos, substituindo controles manuais em Excel.

## 📋 Características Principais

### ⚡ Velocidade Extrema
- Atualização de status em **menos de 3 segundos**
- Interface otimizada para mobile-first
- Zero lag em operações críticas

### 📊 Dashboard Operacional
- Visualização em tempo real de todas as operações
- Cards com informações essenciais
- Filtros rápidos por líder, setor, status, viagem
- Timeline automática de mudanças

### 📥 Importação Excel
- Upload de arquivos .xlsx
- Interpretação automática de colunas
- Criação/atualização de operações
- Proteção contra duplicidades

### 🎯 Status Operacionais
- 🟡 COLETANDO
- 🔵 TRAJETO COLETA
- 🟠 DESCARREGANDO
- 🟣 TRAJETO DESCARGA
- ⚫ RECOLHENDO
- 🟢 FINALIZADO

### 🚗 Controle de Viagens
- 1ª Viagem
- 2ª Viagem
- 3ª Viagem
- Finalizado

### ⚠️ Alertas Inteligentes
- Operações sem atualização
- Status preso por muito tempo
- Excesso de tempo na mesma atividade

### 📱 Design Premium
- Dark mode operacional
- Cards modernos
- Animações suaves
- Interface touch-friendly
- Visual "command center"

## 🛠 Stack Tecnológico

### Frontend
- **React 18+** com TypeScript
- **Next.js 14** para performance e SSR
- **Tailwind CSS** para estilização rápida
- **Socket.io Client** para real-time
- **Zustand** para state management
- **React Query** para data fetching
- **XLSX** para importação de arquivos

### Backend
- **Node.js + Express**
- **PostgreSQL** para dados persistentes
- **Socket.io** para WebSockets
- **Multer** para upload de arquivos
- **JWT** para autenticação

## 📁 Estrutura do Projeto

```
statusflow/
├── frontend/              # Aplicação React/Next.js
├── backend/               # API Node.js/Express
├── docker-compose.yml
└── README.md
```

## 🚀 Quick Start

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
npm run dev
```

---

**StatusFlow** - Transformando operações em tempo real. ⚡