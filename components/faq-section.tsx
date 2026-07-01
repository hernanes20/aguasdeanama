"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    q: "Posso beber água barrenta?",
    a: "Não é recomendado. Água com coloração escura e sedimentos pode conter contaminantes. Evite o consumo direto e busque fontes seguras, como água mineral ou tratada, até que a qualidade seja confirmada.",
  },
  {
    q: "Ferver resolve?",
    a: "Ferver elimina microrganismos, mas não remove sedimentos, metais ou produtos químicos. Em casos de água muito suja, ferver isoladamente não garante a segurança do consumo.",
  },
  {
    q: "Quem é responsável?",
    a: "O abastecimento é responsabilidade da concessionária/companhia de água (como a COSAMA) e da Prefeitura. A fiscalização cabe à Vigilância Sanitária e ao Ministério Público.",
  },
  {
    q: "O que devo fazer?",
    a: "Separe a fatura de água e documentos relacionados; contrate um profissional qualificado para avaliar o problema e executar as providências necessárias.",
  },
  {
    q: "Onde acompanhar as notícias?",
    a: "Este portal reúne atualizações e informações públicas sobre o caso. Acompanhe também os canais oficiais da Prefeitura e as reportagens da imprensa local.",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-secondary py-16">
      <div className="mx-auto max-w-3xl px-4">
        <div className="mb-8 flex flex-col gap-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Perguntas frequentes
          </span>
          <h2 className="text-3xl font-bold text-foreground">Dúvidas comuns</h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-card-foreground">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`size-5 shrink-0 text-primary transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                    {faq.a}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
