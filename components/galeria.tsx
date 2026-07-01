import Image from "next/image"

const fotos = [
  {
    src: "/agua-barrenta.png",
    alt: "Copo com água escura e sedimentos",
    legenda: "Água com coloração escura relatada por moradores",
  },
  {
    src: "/torneira-agua.png",
    alt: "Água barrenta saindo da torneira",
    legenda: "Água saindo da torneira em residência",
  },
  {
    src: "/fotoreal.png",
    alt: "Foto enviada por morador",
    legenda: "Registro enviado por morador",
  },
]

export function Galeria() {
  return (
    <section id="galeria" className="bg-secondary py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-6 flex flex-col gap-2 items-center text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Registros
          </span>
          <h2 className="text-3xl font-bold text-foreground">Galeria</h2>
          
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 justify-items-center mx-auto max-w-4xl">
          {fotos.map((foto) => (
            <figure
              key={foto.src}
              className={`overflow-hidden rounded-xl border border-border bg-card w-full max-w-[420px] mx-auto relative transition-transform ${
                foto.src === "/fotoreal.png"
                  ? "ring-4 ring-primary/30 shadow-xl scale-105"
                  : "shadow-sm"
              }`}
            >
              
              <div className="relative aspect-[4/3]">
                <Image
                  src={foto.src || "/placeholder.svg"}
                  alt={foto.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                {foto.legenda}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
