import Image from "next/image";
import { Button } from "./Button";

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden md:h-screen">
      {/* Imagem ocupa 100% da tela com preenchimento (object-cover) */}
      <Image
        src="/hero.jpg"
        alt="Instrutor com chapéu de cowboy e laço ao lado de cerca rústica"
        fill
        className="object-cover object-left md:object-center"
        priority
        sizes="100vw"
      />
      {/* Overlay sutil à esquerda para legibilidade do texto */}
      <div
        className="absolute inset-0 z-[1] bg-linear-to-r from-black/60 via-black/20 to-transparent md:via-transparent md:to-transparent"
        aria-hidden
      />
      {/* Conteúdo sobreposto à esquerda */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center py-16 pl-16 pr-8 md:max-w-2xl md:pl-32 md:pr-16 lg:pl-40 lg:pr-24">
        <div className="mb-6">
          <Image
            src="/logo.png"
            alt="Braço de Ouro"
            width={280}
            height={80}
            className="h-auto w-full max-w-[280px] object-contain object-left"
            priority
            sizes="280px"
          />
        </div>
        <h1 className="text-gold-gradient mb-4 max-w-xl text-xl font-bold uppercase leading-tight tracking-wide md:text-2xl lg:text-[1.6rem]">
          Eu vou te ensinar na prática o levantamento e boleio perfeito sem
          enrolar o laço!
        </h1>
        <p className="mb-8 max-w-xl text-base leading-relaxed text-white md:text-lg drop-shadow-md">
          Aprenda De forma definitiva como fazer o laço perfeito e se torne um
          campeão na sua região!
        </p>
        <Button className="w-full max-w-md py-4 text-sm uppercase md:text-base">
          Quero aprender o laço perfeito
        </Button>
      </div>
    </section>
  );
}
