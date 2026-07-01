export function ComoDenunciar() {
  return (
    <section id="orientacao" className="bg-background py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex flex-col gap-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Orientação
          </span>
          <h2 className="text-3xl font-bold text-foreground">Orientação aos moradores</h2>
          <div className="max-w-2xl text-pretty leading-relaxed text-muted-foreground mt-2">
            <strong>Observação — documentos e evidências:</strong>
            <ul className="list-disc pl-6 mt-2">
              <li>Separe documentos pessoais relevantes (CPF, identidade, comprovante de endereço).</li>
              <li>Guarde fotografias e vídeos que mostrem a condição da água.</li>
              <li>Separe a fatura da água de junho (ou do mês correspondente ao problema).</li>
            </ul>
            <p className="mt-2">Contrate um advogado profissional de sua confiança.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
