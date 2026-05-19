# 📡 API Documentation - StatusFlow

## Base URL
```
http://localhost:3000/api
```

## Endpoints

### Authentication

#### POST /auth/login
Faz login no sistema.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "User Name",
    "role": "operator"
  }
}
```

### Operations

#### GET /operations
Lista todas as operações ativas.

**Query Parameters:**
- `leader_id` - Filtrar por líder
- `sector` - Filtrar por setor
- `status` - Filtrar por status
- `trip` - Filtrar por viagem
- `active_only` - Apenas operações ativas (true/false)

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "sector": "Setor A",
      "vehicle": "VEI-001",
      "driver_name": "João Silva",
      "current_status": "COLETANDO",
      "current_trip": 1,
      "operational_time": 125,
      "last_update": "2024-01-15T10:30:00Z",
      "occurrence": "Normal"
    }
  ],
  "total": 5
}
```

#### PATCH /operations/:id/status
Atualiza o status de uma operação.

**Request:**
```json
{
  "status": "DESCARREGANDO",
  "trip": 1,
  "occurrence": "sem problemas"
}
```

**Response:**
```json
{
  "id": "uuid",
  "current_status": "DESCARREGANDO",
  "last_update": "2024-01-15T10:35:00Z"
}
```

#### PATCH /operations/:id/trip
Atualiza a viagem atual.

**Request:**
```json
{
  "trip": 2
}
```

### Import

#### POST /import/excel
Importa dados de um arquivo Excel.

**Form Data:**
- `file` - Arquivo .xlsx

**Response:**
```json
{
  "success": true,
  "import_id": "uuid",
  "total": 50,
  "imported": 48,
  "errors": 2,
  "message": "Import completed"
}
```

#### GET /import/status/:importId
Verifica o status de uma importação.

### Dashboard

#### GET /dashboard/stats
Obtém estatísticas do dashboard.

**Response:**
```json
{
  "total_active": 15,
  "completed": 8,
  "collecting": 5,
  "unloading": 2,
  "picking": 3,
  "average_time": 245,
  "delayed_operations": 2
}
```

## WebSocket Events

### Client to Server

```javascript
socket.emit('operation:status-update', {
  operationId: 'uuid',
  status: 'DESCARREGANDO',
  trip: 1
});
```

### Server to Client

```javascript
socket.on('operation:updated', (data) => {
  // Handle operation update
});

socket.on('dashboard:refresh', (data) => {
  // Refresh dashboard
});
```

## Error Handling

**Standard Error Response:**
```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "status": 400
}
```

## Rate Limiting
- 100 requests per minute per IP
- WebSocket connections: 5 per user
