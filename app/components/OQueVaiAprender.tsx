import { Button } from "./Button";

const cards = [
  {
    text: "Como erguer o laço corretamente sem enrolar e não permitir que enrole no decorrer da sua armada",
  },
  {
    text: "Aprenda como não cometer mais o erro que a maioria comete",
  },
  {
    text: "Como equilíbrio, controle e precisão influenciam na hora do laço",
  },
  {
    text: "Como ter uma saída mais precisa e eficiente",
  },
];

export function OQueVaiAprender() {
  return (
    <section className="bg-[#181009] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-16 text-center text-2xl font-bold uppercase leading-tight tracking-wide md:text-3xl">
          <span className="text-white">O que você vai aprender no </span>
          <span className="text-gold-gradient">curso Braço de Ouro</span>
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, i) => (
            <article
              key={i}
              className="card-gold-border flex flex-col overflow-hidden rounded shadow-lg"
            >
              <div className="aspect-4/3 w-full bg-[#363636]" />
              <div className="flex flex-1 flex-col bg-[#363636] p-5">
                <p className="text-left text-sm leading-relaxed text-white md:text-base">
                  {card.text}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <Button>Quero aprender o laço perfeito</Button>
        </div>
      </div>
    </section>
  );
}
