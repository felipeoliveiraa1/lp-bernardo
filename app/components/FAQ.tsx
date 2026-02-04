"use client";

import { useState } from "react";
import { Button } from "./Button";

const itens = [
  {
    pergunta: "O que é o curso Braço de Ouro?",
    resposta:
      "É um curso online que ensina, na prática, o levantamento e boleio perfeito do laço, com método científico e técnicas testadas.",
  },
  {
    pergunta: "Para quem é o curso?",
    resposta:
      "Para iniciantes que querem aprender do zero, amadores que querem corrigir vícios e evoluir, e profissionais que buscam refinar a técnica.",
  },
  {
    pergunta: "Como funciona o acesso?",
    resposta:
      "Após a inscrição, você tem acesso imediato a todo o conteúdo pela plataforma. Pode assistir quando e onde quiser.",
  },
  {
    pergunta: "Existe garantia?",
    resposta:
      "Sim. Você tem 7 dias para testar. Se não gostar, devolvemos 100% do valor, sem perguntas.",
  },
];

export function FAQ() {
  const [aberto, setAberto] = useState<number | null>(null);

  return (
    <section className="bg-[#181009] py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center text-2xl font-bold uppercase tracking-wide text-white md:text-3xl">
          Perguntas frequentes
        </h2>
        <div className="space-y-3">
          {itens.map((item, i) => (
            <div
              key={item.pergunta}
              className="overflow-hidden rounded-lg border border-white/10 bg-[#221810]"
            >
              <button
                type="button"
                onClick={() => setAberto(aberto === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-white transition-colors hover:bg-white/5"
              >
                <span className="font-semibold">{item.pergunta}</span>
                <span
                  className={`text-xl transition-transform ${
                    aberto === i ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>
              {aberto === i && (
                <div className="border-t border-white/10 px-5 py-4 text-white/90">
                  {item.resposta}
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-lg font-semibold text-white">
          Ficou com mais alguma dúvida?
        </p>
        <div className="mt-6 flex justify-center">
          <Button>Clique aqui para falar conosco</Button>
        </div>
      </div>
    </section>
  );
}
