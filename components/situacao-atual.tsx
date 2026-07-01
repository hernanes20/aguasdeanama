import Image from "next/image"
import { AlertTriangle } from "lucide-react"

export function SituacaoAtual() {
  return (
    <section id="situacao" className="bg-background py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex flex-col gap-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Acompanhamento
          </span>
          <h2 className="text-3xl font-bold text-foreground">Situação Atual</h2>
        </div>

        <div className="grid items-stretch gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-center gap-4 rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-destructive/10 px-3 py-1 text-sm font-medium text-destructive">
              <AlertTriangle className="size-4" />
              Alerta em acompanhamento
            </span>
            <p className="text-pretty text-lg leading-relaxed text-card-foreground">
              Relatos de moradores indicam que a água distribuída no município
              apresenta aspecto barrento, coloração escura e sedimentos. A
              situação gerou preocupação entre a população. Após a repercussão,
              a COSAMA esclareceu que não é responsável pelo abastecimento de
              água da cidade, informando que o serviço é administrado pelo
              sistema municipal.
            </p>
          
          </div>

          <div className="relative overflow-hidden rounded-xl border border-border shadow-sm">
            <Image
              src="/agua-barrenta.png"
              alt="Copo com água de coloração escura e sedimentos relatada por moradores"
              width={720}
              height={520}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
