# Webhook da Suri

## Endpoint

```http
POST /api/webhooks/suri
content-type: application/json
x-suri-signature: sha256=<hmac>
```

O HMAC deve ser calculado com o corpo bruto da requisicao e o segredo `SURI_WEBHOOK_SECRET`.

## Payload esperado

```json
{
  "event": "sale.detected",
  "id": "evt_123",
  "createdAt": "2026-05-12T12:00:00.000Z",
  "conversation": { "id": "conv_123", "stage": "won" },
  "contact": {
    "id": "lead_123",
    "name": "Maria Silva",
    "phone": "+55 11 99999-9999",
    "email": "maria@example.com"
  },
  "message": {
    "id": "msg_123",
    "role": "assistant",
    "text": "Venda confirmada no valor de R$ 497,00."
  },
  "sale": { "orderId": "pedido_123", "value": 497, "currency": "BRL" },
  "attribution": {
    "clickId": "click_123",
    "utmSource": "facebook",
    "utmCampaign": "campanha_whatsapp",
    "utmContent": "criativo_01",
    "fbclid": "abc",
    "fbc": "fb.1.1710000000000.abc",
    "fbp": "fb.1.1710000000000.123"
  }
}
```

## Mapeamento padrao

- `conversation.started` -> `Lead`
- `message.created` -> `Contact`
- `lead.qualified` -> `QualifiedLead`
- `sale.detected` -> `Purchase`

O arquivo `src/lib/events.ts` concentra esse mapeamento.