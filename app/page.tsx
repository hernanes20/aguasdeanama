import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { SituacaoAtual } from "@/components/situacao-atual"
import { DireitosPopulacao } from "@/components/direitos-populacao"
import { ComoDenunciar } from "@/components/como-denunciar"
import { FaqSection } from "@/components/faq-section"
import { LinhaDoTempo } from "@/components/linha-do-tempo"
import { Galeria } from "@/components/galeria"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <SituacaoAtual />
        <DireitosPopulacao />
        <ComoDenunciar />
        <FaqSection />
        <LinhaDoTempo />
        <Galeria />
      </main>
      <SiteFooter />
    </div>
  )
}
