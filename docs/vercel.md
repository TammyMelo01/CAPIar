# Deploy na Vercel

## 1. Subir para o GitHub

```bash
git init
git add .
git commit -m "Initial Suri CAPI app"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
git push -u origin main
```

## 2. Importar na Vercel

- Framework: Next.js
- Build Command: `npm run build`
- Install Command: `npm install`
- Output Directory: deixar padrao

## 3. Variaveis de ambiente

Configure em Project Settings > Environment Variables:

```bash
NEXT_PUBLIC_APP_URL=https://seu-dominio.vercel.app
NEXT_PUBLIC_WHATSAPP_PHONE=5511999999999
DATABASE_URL=postgresql://usuario:senha@host:5432/suri_capi
META_CAPI_ENABLED=false
META_GRAPH_VERSION=v21.0
META_PIXEL_ID=
META_ACCESS_TOKEN=
META_TEST_EVENT_CODE=
DEFAULT_CURRENCY=BRL
SURI_WEBHOOK_SECRET=troque-este-segredo
OUTBOUND_WEBHOOK_SECRET=troque-este-segredo-tambem
```

Para o primeiro deploy visual, `META_CAPI_ENABLED=false` e suficiente. Para enviar eventos reais, preencha `META_PIXEL_ID`, `META_ACCESS_TOKEN` e troque `META_CAPI_ENABLED=true`.

## 4. Banco de dados

Use um Postgres gerenciado, como Vercel Postgres, Supabase, Neon ou Railway. Depois de configurar `DATABASE_URL`, rode localmente ou em uma etapa controlada:

```bash
npm run db:push
```

## 5. URLs importantes depois do deploy

- Painel: `https://seu-dominio.vercel.app`
- Webhook da Suri: `https://seu-dominio.vercel.app/api/webhooks/suri`
- Teste CAPI: `https://seu-dominio.vercel.app/api/meta/test-event`
- Redirect rastreavel: `https://seu-dominio.vercel.app/r/campanha-teste`