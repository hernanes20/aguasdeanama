import Image from "next/image"

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-12">
        <div className="relative h-16 w-36 sm:h-20 sm:w-44">
          <Image
            src="/logowill.png"
            alt="Logo Águas de Anamã"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </footer>
  )
}
