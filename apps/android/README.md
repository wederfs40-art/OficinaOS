# OficinaOS — Módulo Android (`apps/android`)

Aplicativo mobile nativo (Kotlin + Jetpack Compose) para uso no pátio da oficina por mecânicos e recepção.

## Funcionalidades Planejadas
- **Login & Troca de Empresa** via API do `OficinaOS` (`apps/web`).
- **Leitura de Placa (OCR)** pela câmera do celular para abertura rápida de O.S.
- **Checklist Fotográfico** de entrada e saída do veículo.
- **Kanban / Minhas O.S.** para acompanhamento em tempo real pelos mecânicos.

## Integração com a API
Base URL padrão em desenvolvimento local (emulador Android):
`http://10.0.2.2:3000/api/`

Endpoints iniciais disponíveis:
- `GET /api/health`
- `GET /api/service-orders`
