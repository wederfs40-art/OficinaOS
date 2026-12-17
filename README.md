# OficinaOS

ERP completo para oficinas mecânicas (Web + Android), estruturado em monorepo.

## Estrutura do Projeto

- `apps/web`: Aplicação Web (Next.js App Router, TypeScript, Tailwind CSS).
- `apps/android`: Futuro aplicativo Android para pátio, leitura de placa e checklist.
- `packages/database`: Schema Prisma e client PostgreSQL multi-empresa.
- `docs`: Documentação técnica e de arquitetura.

## Como rodar localmente

```bash
# Instalar dependências
npm install

# Rodar aplicação web em desenvolvimento
npm run dev
```

- `MensagensChatBackup.txt`: Histórico resumido de todo o diálogo e decisões do projeto.
- `PROMPT_CONTINUIDADE.txt`: Prompt pronto para continuar o projeto em outro PC/notebook.
- `.github/workflows/android-apk.yml`: Workflow de build automático do APK Android na nuvem.

## Progresso

- [x] Estrutura de monorepo e schema inicial Prisma (`Company`, `User`, `Customer`, `Vehicle`, `ServiceOrder`, `Product`, `Service`)
- [x] Layout base do ERP (`ErpShell`) e Dashboard (`/dashboard`)
- [x] Módulos operacionais: Clientes (`/clientes`), Veículos (`/veiculos`), Ordens de Serviço (`/os`) e Kanban OS (`/kanban`)
- [x] Catálogo e Financeiro: Produtos (`/produtos`), Serviços (`/servicos`), Financeiro (`/financeiro`), Caixa (`/caixa`) e PDV (`/pdv`)
- [x] Agenda (`/calendario`), DRE (`/relatorios/dre`), Configurações (`/configuracoes`) e API REST base (`/api/health`, `/api/service-orders`)
- [x] Documentação base do Módulo Android (`apps/android/README.md`)
- [x] Telas complementares: Orçamentos (`/orcamentos-simples`), Fiscal (`/fiscal`), Notas de Compra (`/notas-compra`), Fornecedores (`/fornecedores`), Cotações (`/fornecedores/cotacoes`), CRM (`/crm/*`), Relatórios (`/relatorios/*`), NPS (`/questionarios`), Contratos (`/contratos`) e Central de Comando (`/central-comando`)
- [ ] Próximos passos: Conectar PostgreSQL (`prisma db push`), CRUD completo com banco, autenticação e inicializar projeto Kotlin em `apps/android`
