# Arquitetura do Suri CAPI

## Objetivo

Criar uma camada de inteligencia entre a Suri e a Meta CAPI para responder tres perguntas:

- De onde veio cada conversa?
- Em que etapa comercial o lead esta?
- Quais conversas viraram venda e devem otimizar campanhas?

## Modulos

### Tracking

Responsavel por gerar links rastreaveis e preservar origem.

- Rota publica: `/r/[slug]`
- Entrada: `utm_source`, `utm_campaign`, `utm_content`, `fbclid`, `gclid`, parametros internos.
- Saida: redirect para WhatsApp com `ref:<clickId>`.
- Persistencia: `TrackingLink`, `Click`, `Attribution`.

### Suri Ingest

Recebe eventos da Suri.

- Rota: `POST /api/webhooks/suri`
- Seguranca: HMAC em `x-suri-signature` ou `x-hub-signature-256`.
- Eventos esperados: `conversation.started`, `message.created`, `lead.qualified`, `sale.detected`.

### Conversation Intelligence

Normaliza mensagens e transforma sinais da conversa em eventos de negocio.

- Identifica lead novo.
- Classifica etapa da jornada.
- Detecta venda, valor, moeda e pedido.
- Mantem historico de mensagens e eventos.

### Meta CAPI

Envia eventos server-side para a Meta.

- Endpoint: `POST https://graph.facebook.com/{version}/{pixel_id}/events`
- Dados pessoais sao normalizados e enviados com SHA-256 quando exigido.
- `fbc` e `fbp` sao enviados sem hash.
- `event_id` e usado para deduplicacao.

### Webhooks de saida

Dispara eventos para CRMs, ferramentas de BI ou automacoes.

- Tabela: `WebhookEndpoint`
- Fila/log: `WebhookDelivery`
- Eventos: `lead.created`, `lead.qualified`, `sale.detected`, `meta.sent`, `meta.failed`.

## Primeiro MVP

1. Receber webhooks da Suri.
2. Registrar leads, conversas e eventos.
3. Enviar `Lead`, `QualifiedLead` e `Purchase` para a Meta.
4. Exibir dashboard com origem, taxa de conversao e receita.
5. Exportar CSV de conversas e vendas.