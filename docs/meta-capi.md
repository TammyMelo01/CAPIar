# Meta CAPI

## Eventos sugeridos

| Momento na Suri | Evento Meta | Observacao |
| --- | --- | --- |
| Primeira conversa rastreada | `Lead` | Use quando existe intencao clara ou inicio de contato. |
| Lead respondeu ou iniciou atendimento | `Contact` | Bom para campanhas de mensagem/WhatsApp. |
| Suri classificou como qualificado | `QualifiedLead` | Pode ser custom event. |
| Venda detectada | `Purchase` | Enviar `value`, `currency` e `order_id`. |

## Dados recomendados em `user_data`

- `ph`: telefone normalizado e com SHA-256.
- `em`: e-mail normalizado e com SHA-256, se houver.
- `external_id`: id interno do lead com SHA-256.
- `fbc`: click id do Facebook, sem hash.
- `fbp`: browser id do Facebook, sem hash.
- `client_ip_address`: IP do usuario, sem hash.
- `client_user_agent`: user agent, sem hash.

## Deduplicacao

Use um `event_id` estavel por evento de negocio. Exemplos:

- `lead:<leadId>:first-contact`
- `conversation:<conversationId>:qualified`
- `sale:<orderId>`

Se no futuro houver Meta Pixel no site, envie o mesmo `event_id` no Pixel e na CAPI.

## Modo de teste

Defina no `.env`:

```bash
META_CAPI_ENABLED=true
META_PIXEL_ID=seu_pixel_id
META_ACCESS_TOKEN=seu_token
META_TEST_EVENT_CODE=TEST12345
```

Depois chame:

```bash
curl -X POST http://localhost:3000/api/meta/test-event
```

Confirme no Events Manager da Meta se o evento chegou na aba de eventos de teste.