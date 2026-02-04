import { Button } from "./Button";

const perfis = [
  {
    label: "Iniciante",
    text: "Você está começando e quer aprender do zero, sem vícios. O método Braço de Ouro te dá a base certa desde o primeiro dia.",
  },
  {
    label: "Amador",
    text: "Você já laça mas sente que trava ou não evolui. Aqui você corrige erros e ganha consistência com técnicas comprovadas.",
  },
  {
    label: "Profissional",
    text: "Você compete ou trabalha com laço e quer refinar cada detalhe. Técnicas avançadas e boleio de alto nível para se destacar.",
  },
];

export function Lacador() {
  return (
    <section className="bg-[#E5E5E5] py-20 text-[#1a1a1a] md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-14 text-center text-2xl font-medium text-[#1a1a1a] md:text-3xl">
          Então, se você é um laçador…
        </h2>
        <div className="space-y-6">
          {perfis.map((perfil) => (
            <article
              key={perfil.label}
              className="flex h-[160px] overflow-hidden rounded bg-[#181009]"
            >
              {/* Barra dourada na borda esquerda */}
              <div className="w-1 shrink-0 bg-[#D4AF37]" aria-hidden />
              {/* Nível: largura fixa para os riscos ficarem alinhados entre os cards */}
              <div className="flex w-[220px] shrink-0 items-center pl-5 pr-6">
                <span className="text-gold-gradient text-base font-medium uppercase tracking-[0.2em] md:text-lg">
                  {perfil.label}
                </span>
              </div>
              {/* Risco divisório dourado (altura reduzida, centralizado) */}
              <div className="flex shrink-0 items-center">
                <div className="h-14 w-px bg-[#D4AF37]" aria-hidden />
              </div>
              {/* Descrição */}
              <div className="flex flex-1 items-center pl-5 pr-6">
                <p className="line-clamp-3 text-sm leading-relaxed text-white md:text-base">
                  {perfil.text}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-14 text-center text-xl font-medium text-[#1a1a1a] md:text-2xl">
          Seja qual for o seu nível, este curso vai transformar seu laço!
        </p>
        <div className="mt-10 flex justify-center">
          <Button>Quero aprender o laço perfeito</Button>
        </div>
      </div>
    </section>
  );
}
