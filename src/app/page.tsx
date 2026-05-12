import { Activity, ArrowRight, Bot, CheckCircle2, CircleDollarSign, Link2, MessageCircle, PlugZap, Send, ShieldCheck, TrendingUp, Webhook, Zap } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { SvLogo } from "@/components/SvLogo";

const conversations = [
  ["Marcos Pereira", "+55 11 98888-2100", "Meta Ads / Disjuntores", "Qualificado", "R$ 1.280,00", "CAPI enviado"],
  ["Patricia Souza", "+55 19 97777-0148", "Google / Cabos", "Atendimento", "-", "Aguardando venda"],
  ["Eletrica Nova Luz", "+55 31 96666-7002", "Meta Ads / Quadros", "Venda detectada", "R$ 4.970,00", "Purchase enviado"]
];

const eventQueue = [
  ["Lead", "8.9/10", "142", "bg-svRed"],
  ["Contact", "8.4/10", "98", "bg-info"],
  ["QualifiedLead", "7.8/10", "36", "bg-success"],
  ["Purchase", "8.6/10", "12", "bg-svYellow"]
];

const pipeline = ["Clique rastreado", "WhatsApp aberto", "Suri conversa", "Venda identificada", "Meta CAPI otimiza"];

export default function Home() {
  return (
    <main className="min-h-screen bg-canvas">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-4">
            <SvLogo className="h-9 w-auto shrink-0" />
            <span className="hidden h-8 w-px bg-line sm:block" />
            <div className="min-w-0">
              <p className="text-sm font-black uppercase tracking-normal text-ink">Suri CAPI</p>
              <p className="truncate text-sm text-muted">Conversas conectadas ao Meta Ads</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="grid size-10 place-items-center rounded-md border border-line bg-white text-ink" title="Status das integracoes">
              <PlugZap size={20} />
            </button>
            <button className="inline-flex items-center gap-2 rounded-md bg-svRed px-4 py-2.5 text-sm font-black text-white shadow-sm">
              <Send size={17} />
              Novo link
            </button>
          </div>
        </div>
      </header>

      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-line bg-canvas px-3 py-2 text-sm font-bold text-ink">
              <Zap size={17} className="text-svRed" />
              Estrutura estilo Tintim para a SV Eletrica
            </div>
            <h1 className="max-w-4xl text-4xl font-black tracking-normal text-ink sm:text-5xl">
              A Suri entende a conversa, a SV rastreia a venda e a Meta recebe o evento certo.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Painel para conectar WhatsApp, Suri e Meta Conversions API com origem da campanha, etapa do lead, venda detectada e deduplicacao por evento.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button className="inline-flex items-center gap-2 rounded-md bg-svRed px-5 py-3 text-sm font-black text-white">
                Configurar CAPI
                <ArrowRight size={18} />
              </button>
              <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-5 py-3 text-sm font-black text-ink">
                Ver webhooks
                <Webhook size={18} />
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-panel p-5 shadow-panel">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase tracking-normal text-svRed">Esteira em tempo real</p>
                <h2 className="mt-1 text-xl font-black text-ink">Evento de venda</h2>
              </div>
              <span className="grid size-11 place-items-center rounded-md bg-svYellow text-ink">
                <Activity size={22} />
              </span>
            </div>
            <div className="space-y-3">
              {pipeline.map((step, index) => (
                <div key={step} className="flex items-center gap-3 rounded-md border border-line bg-white p-3">
                  <span className="grid size-8 place-items-center rounded-md bg-svRed text-sm font-black text-white">{index + 1}</span>
                  <span className="flex-1 text-sm font-bold text-ink">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard icon={MessageCircle} label="Conversas rastreadas" value="1.248" trend="+18% nos ultimos 7 dias" accent="red" />
          <MetricCard icon={TrendingUp} label="Leads qualificados" value="312" trend="Meta Ads e WhatsApp lideram origem" accent="yellow" />
          <MetricCard icon={CircleDollarSign} label="Receita atribuida" value="R$ 86,4k" trend="12 compras enviadas para CAPI" accent="green" />
          <MetricCard icon={ShieldCheck} label="Qualidade CAPI" value="8.7/10" trend="Telefone, fbc e fbp preservados" accent="blue" />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <section className="rounded-lg border border-line bg-panel shadow-panel">
            <div className="flex items-center justify-between gap-4 border-b border-line p-5">
              <div>
                <p className="text-sm font-black uppercase tracking-normal text-svRed">Conversas</p>
                <h2 className="mt-1 text-2xl font-black text-ink">Pipeline da Suri</h2>
              </div>
              <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2.5 text-sm font-black text-ink">
                <Link2 size={17} />
                Links
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-line bg-canvas text-xs font-black uppercase tracking-normal text-muted">
                    <th className="px-5 py-3">Contato</th><th className="px-5 py-3">Origem</th><th className="px-5 py-3">Etapa</th><th className="px-5 py-3">Valor</th><th className="px-5 py-3">Meta</th>
                  </tr>
                </thead>
                <tbody>
                  {conversations.map(([name, phone, source, stage, value, status]) => (
                    <tr key={phone} className="border-b border-line last:border-b-0">
                      <td className="px-5 py-4"><p className="font-black text-ink">{name}</p><p className="mt-1 text-sm text-muted">{phone}</p></td>
                      <td className="px-5 py-4 text-sm font-semibold text-ink">{source}</td>
                      <td className="px-5 py-4"><span className="rounded-md bg-svYellow px-2.5 py-1 text-xs font-black text-ink">{stage}</span></td>
                      <td className="px-5 py-4 text-sm font-black text-ink">{value}</td>
                      <td className="px-5 py-4"><span className="inline-flex items-center gap-1.5 text-sm font-bold text-success"><CheckCircle2 size={16} />{status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-lg border border-line bg-panel p-5 shadow-panel">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div><p className="text-sm font-black uppercase tracking-normal text-svRed">CAPI</p><h2 className="mt-1 text-xl font-black text-ink">Fila de eventos</h2></div>
                <Bot className="text-svRed" size={25} />
              </div>
              <div className="space-y-3">
                {eventQueue.map(([event, match, count, tone]) => (
                  <div key={event} className="rounded-md border border-line p-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3"><span className={`size-3 rounded-full ${tone}`} /><span className="font-black text-ink">{event}</span></div>
                      <span className="text-sm font-bold text-muted">{count}</span>
                    </div>
                    <p className="mt-2 text-sm text-muted">Qualidade estimada: {match}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-line bg-ink p-5 text-white shadow-panel">
              <p className="text-sm font-black uppercase tracking-normal text-svYellow">Integracoes</p>
              <h2 className="mt-1 text-xl font-black">Base preparada</h2>
              <div className="mt-4 space-y-3 text-sm font-semibold text-slate-200">
                <p>Webhook Suri: POST /api/webhooks/suri</p>
                <p>Meta teste: POST /api/meta/test-event</p>
                <p>Redirect rastreavel: /r/[slug]</p>
              </div>
            </section>
          </aside>
        </div>
      </section>
    </main>
  );
}