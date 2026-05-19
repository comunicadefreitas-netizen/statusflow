# 📊 Banco de Dados - StatusFlow

## Schema Principal

### Tabela: operations
Armazena todas as operações (viagens) do sistema.

```sql
CREATE TABLE operations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  leader_id UUID NOT NULL REFERENCES users(id),
  sector VARCHAR(255) NOT NULL,
  vehicle VARCHAR(50) NOT NULL,
  driver_name VARCHAR(255) NOT NULL,
  driver_registration VARCHAR(50),
  current_status VARCHAR(50) NOT NULL,
  current_trip INT DEFAULT 1,
  trip_type VARCHAR(50),
  operational_time INT DEFAULT 0,
  last_update TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  occurrence TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true
);
```

### Tabela: status_history
Registra o histórico de mudanças de status.

```sql
CREATE TABLE status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  operation_id UUID NOT NULL REFERENCES operations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id),
  previous_status VARCHAR(50),
  new_status VARCHAR(50) NOT NULL,
  trip_number INT,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tabela: users
Armazena usuários do sistema.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'operator',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true
);
```

### Tabela: import_logs
Registra importações de arquivos Excel.

```sql
CREATE TABLE import_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  filename VARCHAR(255) NOT NULL,
  total_records INT,
  imported_records INT,
  errors INT,
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Índices

```sql
CREATE INDEX idx_operations_leader ON operations(leader_id);
CREATE INDEX idx_operations_sector ON operations(sector);
CREATE INDEX idx_operations_status ON operations(current_status);
CREATE INDEX idx_operations_vehicle ON operations(vehicle);
CREATE INDEX idx_operations_active ON operations(is_active);
CREATE INDEX idx_status_history_operation ON status_history(operation_id);
CREATE INDEX idx_status_history_timestamp ON status_history(timestamp);
```

## Enums

```sql
CREATE TYPE operation_status AS ENUM (
  'COLETANDO',
  'TRAJETO_COLETA',
  'DESCARREGANDO',
  'TRAJETO_DESCARGA',
  'RECOLHENDO',
  'FINALIZADO'
);

CREATE TYPE trip_type AS ENUM (
  '1ª_VIAGEM',
  '2ª_VIAGEM',
  '3ª_VIAGEM',
  'FINALIZADO'
);
```
