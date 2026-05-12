# Suri CAPI SV Eletrica

Estrutura inicial para um aplicativo no estilo Tintim, com identidade visual da SV Eletrica, voltado para conectar a Suri ao Meta Conversions API.

## O que esta incluido

- Front operacional em Next.js com paleta da SV Eletrica: vermelho `#FF1800`, amarelo `#FFD500`, branco e texto escuro.
- Painel com conversas, receita atribuida, qualidade dos eventos CAPI, origem de leads e status das integracoes.
- Webhook de entrada para a Suri em `POST /api/webhooks/suri`.
- Redirect rastreavel para WhatsApp em `/r/[slug]`, preservando UTMs, `fbclid`, `fbc` e `fbp`.
- Cliente Meta CAPI com SHA-256 de dados pessoais, `event_id` para deduplicacao e modo de teste.
- Schema Prisma para tenants, links, cliques, leads, conversas, mensagens, eventos CAPI e webhooks de saida.
- Documentacao tecnica em `docs/`.

## Como rodar

```bash
npm install
cp .env.example .env
npm run db:generate
npm run dev
```

Abra `http://localhost:3000`.

## Fluxo principal

1. O lead clica em um link rastreavel da SV.
2. O app registra origem, campanha, anuncio, `fbclid`, `fbc`, `fbp` e gera um `clickId`.
3. O lead abre o WhatsApp com uma mensagem contendo `ref:<clickId>`.
4. A Suri envia eventos de conversa para `/api/webhooks/suri`.
5. O app normaliza o lead, identifica etapa da jornada e cria eventos como `Lead`, `Contact`, `QualifiedLead` e `Purchase`.
6. Com `META_CAPI_ENABLED=true`, os eventos sao enviados para a Meta CAPI.
7. Webhooks de saida podem alimentar CRM, planilhas, BI ou automacoes.

## Proximos passos recomendados

1. Conectar a um Postgres real e trocar os mocks do painel por queries Prisma.
2. Confirmar o payload real da Suri e ajustar `src/lib/suri.ts`.
3. Validar os eventos no Events Manager da Meta usando `META_TEST_EVENT_CODE`.
4. Criar autenticacao e multi-tenant antes de operar clientes reais.
## Deploy na Vercel

Veja o passo a passo em `docs/vercel.md`.

Resumo rapido:

1. Suba este projeto para um repositorio GitHub.
2. Importe o repositorio na Vercel como projeto Next.js.
3. Configure as variaveis de ambiente do `.env.example`.
4. Use `META_CAPI_ENABLED=false` no primeiro deploy e habilite depois dos testes no Events Manager.