# Arquitetura — OficinaOS

## Multi-tenancy
Todas as entidades principais (`User`, `Customer`, `Vehicle`, `ServiceOrder`, `Product`, `Service`) possuem `companyId` para isolamento por empresa.

## Módulos da Fase 1
- **Dashboard (`/dashboard`)**: Visão geral operacional e financeira.
- **Clientes (`/clientes`)**: Cadastro, filtros (`Ativos`, `Inativos`, `Todos`) e busca.
- **Veículos (`/veiculos`)**: Cadastro vinculado ao cliente, busca por placa/modelo.
- **Ordens de Serviço (`/os`)**: Gestão de O.S. com status (`WAITING`, `APPROVED`, `DENIED`, `DELIVERED`).
- **Kanban OS (`/kanban`)**: Quadro visual por etapa/localização na oficina.
