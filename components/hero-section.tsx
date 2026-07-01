import Image from "next/image"
import { FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="home" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-medium">
            Portal de transparência • Anamã - AM
          </span>
          <h1 className="text-balance text-4xl font-bold leading-tight md:text-5xl">
            Águas de Anamã
          </h1>
          <p className="text-pretty text-lg leading-relaxed text-primary-foreground/85">
            Transparência, informação e acompanhamento da qualidade da água no
            município de Anamã - AM.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              render={<a href="#situacao" />}
              size="lg"
              className="bg-background text-primary hover:bg-background/90"
            >
              <FileText className="mr-2 size-4" />
              Ver situação atual
            </Button>
            {/* Denúncia removida - orientação acessível na seção apropriada */}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-primary-foreground/20 shadow-lg">
          <Image
            src="/rio-solimoes.png"
            alt="Rio Solimões e moradias ribeirinhas próximas a Anamã"
            width={720}
            height={520}
            className="h-full w-full object-cover"
            priority
          />
        </div>
      </div>
    </section>
  )
}
