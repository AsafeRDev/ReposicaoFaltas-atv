**Base URL:** `http://localhost:3000/api`

#### **Listar Todos os Produtos**
- **Método:** `GET`
- **URL:** `/products`
- **Status de Resposta:**
  - `200 OK` - Sucesso

**Exemplo de Resposta:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nome": "Notebook Dell",
      "descricao": "Notebook Dell Inspiron 15",
      "preco": 2499.99,
      "quantidade": 10,
      "categoria": "Informática",
      "sku": "NOTE-DELL-001",
      "createdAt": "2024-01-01T10:00:00.000Z",
      "updatedAt": "2024-01-01T10:00:00.000Z"
    }
  ],
  "count": 1
}
```

---

#### **Buscar Produto por ID**
- **Método:** `GET`
- **URL:** `/products/:id`
- **Parâmetros:**
  - `id` (number) - ID do produto

**Status de Resposta:**
- `200 OK` - Produto encontrado
- `404 Not Found` - Produto não encontrado

**Exemplo de Requisição:**
```
GET http://localhost:3000/api/products/1
```

**Exemplo de Resposta:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nome": "Notebook Dell",
    "descricao": "Notebook Dell Inspiron 15",
    "preco": 2499.99,
    "quantidade": 10,
    "categoria": "Informática",
    "sku": "NOTE-DELL-001",
    "createdAt": "2024-01-01T10:00:00.000Z",
    "updatedAt": "2024-01-01T10:00:00.000Z"
  }
}
```

---

#### **Criar Novo Produto**
- **Método:** `POST`
- **URL:** `/products`
- **Headers:**
  - `Content-Type: application/json`

**Corpo da Requisição:**
```json
{
  "nome": "Notebook Dell",
  "descricao": "Notebook Dell Inspiron 15, 8GB RAM, 256GB SSD",
  "preco": 2499.99,
  "quantidade": 10,
  "categoria": "Informática",
  "sku": "NOTE-DELL-001"
}
```

**Campos Obrigatórios:**
- `nome` (string) - Nome do produto
- `preco` (number) - Preço unitário (≥ 0)
- `quantidade` (number) - Quantidade em estoque (≥ 0)
- `sku` (string) - Código único do produto

**Campos Opcionais:**
- `descricao` (string) - Descrição detalhada
- `categoria` (string) - Categoria do produto

**Status de Resposta:**
- `201 Created` - Produto criado com sucesso
- `400 Bad Request` - Dados inválidos ou campos obrigatórios faltando
- `409 Conflict` - SKU já existe

**Exemplo de Resposta (201):**
```json
{
  "success": true,
  "message": "Produto criado com sucesso",
  "data": {
    "id": 1,
    "nome": "Notebook Dell",
    "descricao": "Notebook Dell Inspiron 15, 8GB RAM, 256GB SSD",
    "preco": 2499.99,
    "quantidade": 10,
    "categoria": "Informática",
    "sku": "NOTE-DELL-001",
    "updatedAt": "2024-01-01T10:00:00.000Z",
    "createdAt": "2024-01-01T10:00:00.000Z"
  }
}
```

---

#### **Atualização Total do Produto (PUT)**
- **Método:** `PUT`
- **URL:** `/products/:id`
- **Parâmetros:**
  - `id` (number) - ID do produto

**Corpo da Requisição:**
```json
{
  "nome": "Notebook Dell Atualizado",
  "descricao": "Notebook Dell Inspiron 15, 16GB RAM, 512GB SSD",
  "preco": 2999.99,
  "quantidade": 15,
  "categoria": "Informática Premium",
  "sku": "NOTE-DELL-001"
}
```

**Status de Resposta:**
- `200 OK` - Produto atualizado com sucesso
- `400 Bad Request` - Dados inválidos
- `404 Not Found` - Produto não encontrado
- `409 Conflict` - SKU já existe em outro produto

---

#### **Atualização Parcial do Produto (PATCH)**
- **Método:** `PATCH`
- **URL:** `/products/:id`
- **Parâmetros:**
  - `id` (number) - ID do produto

**Corpo da Requisição:**
```json
{
  "preco": 2799.99,
  "quantidade": 8
}
```

**Status de Resposta:**
- `200 OK` - Produto atualizado parcialmente
- `400 Bad Request` - Dados inválidos
- `404 Not Found` - Produto não encontrado
- `409 Conflict` - SKU já existe em outro produto

---

#### **Excluir Produto**
- **Método:** `DELETE`
- **URL:** `/products/:id`
- **Parâmetros:**
  - `id` (number) - ID do produto

**Status de Resposta:**
- `204 No Content` - Produto excluído com sucesso
- `404 Not Found` - Produto não encontrado
- `500 Internal Server Error` - Erro ao excluir

---

## Boas Práticas de Segurança Implementadas

### 1. **Validação de Dados**
- Validação de tipos de dados nos campos
- Verificação de campos obrigatórios
- Validação de valores mínimos (preço ≥ 0, quantidade ≥ 0)

### 2. **Controle de Integridade**
- Validação de SKU único para evitar duplicatas
- Verificação de existência de recursos antes de operações
- Transações seguras com o banco de dados

### 3. **Tratamento de Erros**
- Respostas padronizadas para erros
- Mensagens de erro descritivas sem expor detalhes internos
- Logs de erro no servidor para monitoramento

### 4. **Proteção Básica**
- CORS configurado para permitir requisições cross-origin
- Parsing seguro de JSON
- Headers apropriados nas respostas

### 5. **Estrutura Segura**
- Separação de concerns (Model, Controller, Routes)
- Validações no modelo de dados
- Queries parametrizadas com Sequelize ORM