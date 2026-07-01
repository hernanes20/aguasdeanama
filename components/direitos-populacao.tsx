import {
  Building2,
  Droplet,
  Landmark,
  Scale,
  ShieldAlert,
  Siren,
} from "lucide-react"

const direitos = [
  {
    icon: Droplet,
    title: "Direito à água potável",
    text: "Toda pessoa tem direito ao acesso a água tratada, própria para o consumo e dentro dos padrões de qualidade da legislação.",
  },
  {
    icon: Siren,
    title: "Orientação",
    text: "Separe fotos, vídeos e a cópia da fatura. Procure orientação técnica e administrativa junto a profissionais qualificados.",
  },
  {
    icon: Scale,
    title: "Ministério Público",
    text: "O MP pode investigar e cobrar providências quando cabível.",
  },
  {
    icon: ShieldAlert,
    title: "Vigilância Sanitária",
    text: "Responsável por monitorar a qualidade da água e a saúde pública, podendo autuar irregularidades.",
  },
  {
    icon: Landmark,
    title: "Defesa Civil",
    text: "Atua em situações de risco à população, incluindo problemas de abastecimento e emergências.",
  },
  {
    icon: Building2,
    title: "Prefeitura",
    text: "Responde pelo abastecimento municipal e deve prestar contas sobre a qualidade e o tratamento da água.",
  },
]

export function DireitosPopulacao() {
  return (
    <section id="direitos" className="bg-secondary py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex flex-col gap-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Você tem direitos
          </span>
          <h2 className="text-3xl font-bold text-foreground">
            Direitos da População
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {direitos.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="flex size-11 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <item.icon className="size-5" />
              </span>
              <h3 className="text-lg font-semibold text-card-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
