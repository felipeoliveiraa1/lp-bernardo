import { Button } from "./Button";

const negativoLista1 = [
  "Laço embolando na hora da armada.",
  "Posição errada no brete, perdendo tempo na saída.",
  "Dificuldade em erguer o laço corretamente.",
  "Treinando no erro sem perceber o problema.",
  "Baixo desempenho nas competições.",
];

const negativoLista2 = [
  "Baixo aproveitamento nas provas.",
  "Erros repetitivos que travam sua evolução.",
  "Falta de confiança e insegurança na hora decisiva.",
  "Fica para trás enquanto outros laçadores evoluem.",
];

const positivoLista1 = [
  "Laço sempre ajustado e firme, sem embolar.",
  "Posição correta no brete, garantindo uma saída rápida.",
  "Ergue o laço com precisão, pronto para arremessar no momento certo.",
  "Treino eficiente, corrigindo erros e evoluindo mais rápido.",
  "Desempenho superior, se destacando e aumentando suas chances de vitória.",
];

const positivoLista2 = [
  "Laçadas mais rápidas e precisas.",
  "Maior consistência nos acertos e evolução contínua.",
  "Mais confiança para competir e vencer.",
  "Você começa a se destacar e ganhar respeito na arena.",
];

export function Comparacao() {
  return (
    <section className="bg-[#181009] py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Container claro central */}
        <div className="overflow-hidden rounded-lg bg-[#DADADA] shadow-xl">
          {/* Cabeçalho escuro com borda dourada no topo */}
          <div className="relative flex border-t-2 border-[#D4AF37] bg-[#0A0A0A]">
            <div className="flex flex-1 flex-col items-center justify-center border-r border-[#D4AF37] py-6 px-6">
              <span className="text-gold-gradient text-center text-lg font-bold uppercase md:text-xl">
                Aprendendo sozinho
              </span>
              <span className="text-gold-gradient mt-1 text-center text-sm font-normal">
                (sem método)
              </span>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center py-6 px-6">
              <span className="text-gold-gradient text-center text-lg font-bold uppercase md:text-xl">
                Aprendendo com método
              </span>
              <span
                className="text-gold-gradient mt-1 text-center text-2xl font-normal md:text-3xl"
                style={{ fontFamily: "var(--font-dancing-script), cursive" }}
              >
                Braço de Ouro
              </span>
            </div>
          </div>

          {/* Conteúdo em duas colunas com linha dourada no meio */}
          <div className="relative flex">
            {/* Coluna esquerda */}
            <div className="flex-1 px-6 py-8">
              <ul className="space-y-2.5 text-[#1a1a1a]">
                {negativoLista1.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm md:text-base">
                    <span className="mt-0.5 shrink-0 text-[#E53935]" aria-hidden>
                      ✕
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 mb-3 text-center text-base font-semibold uppercase text-[#2a2a2a] md:text-lg">
                Resultado
              </p>
              <ul className="space-y-2.5 text-[#1a1a1a]">
                {negativoLista2.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm md:text-base">
                    <span className="mt-0.5 shrink-0 text-[#E53935]" aria-hidden>
                      ✕
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Linha vertical dourada entre colunas */}
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#D4AF37]" aria-hidden />

            {/* Coluna direita */}
            <div className="flex-1 px-6 py-8">
              <ul className="space-y-2.5 text-[#1a1a1a]">
                {positivoLista1.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm md:text-base">
                    <span className="mt-0.5 shrink-0 text-[#4CAF50]" aria-hidden>
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 mb-3 text-center text-base font-semibold uppercase text-[#2a2a2a] md:text-lg">
                Resultado
              </p>
              <ul className="space-y-2.5 text-[#1a1a1a]">
                {positivoLista2.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm md:text-base">
                    <span className="mt-0.5 shrink-0 text-[#4CAF50]" aria-hidden>
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <Button>Quero aprender o laço perfeito</Button>
        </div>
      </div>
    </section>
  );
}
