import { MapPin } from "lucide-react"

const eventos = [
  {
    ano: "2026",
    title: "Primeiros relatos",
    text: "Moradores começam a relatar água com coloração escura e sedimentos.",
    status: "concluido",
  },
  {
    ano: "2026",
    title: "Reportagens",
    text: "A imprensa local repercute os relatos e amplia a visibilidade do caso.",
    status: "concluido",
  },
  {
    ano: "2026",
    title: "Nota da COSAMA",
    text: "A companhia responsável se manifesta sobre a situação do abastecimento.",
    status: "andamento",
  },
  {
    ano: "2026",
    title: "Próximas atualizações",
    text: "Acompanhamento das providências dos órgãos públicos e novas análises da água.",
    status: "pendente",
  },
]

function statusClasses(status: string) {
  if (status === "concluido")
    return "bg-success text-success-foreground border-success"
  if (status === "andamento")
    return "bg-primary text-primary-foreground border-primary"
  return "bg-muted text-muted-foreground border-border"
}

export function LinhaDoTempo() {
  return (
    <section id="linha-do-tempo" className="bg-background py-16">
      <div className="mx-auto max-w-3xl px-4">
        <div className="mb-8 flex flex-col gap-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            2026
          </span>
          <h2 className="text-3xl font-bold text-foreground">Linha do tempo</h2>
        </div>

        <ol className="relative flex flex-col gap-8 border-l-2 border-border pl-8">
          {eventos.map((evento, index) => (
            <li key={index} className="relative">
              <span
                className={`absolute -left-[43px] flex size-8 items-center justify-center rounded-full border-2 ${statusClasses(
                  evento.status,
                )}`}
              >
                <MapPin className="size-4" />
              </span>
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                  {evento.ano}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-card-foreground">
                  {evento.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {evento.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
