import Image from "next/image";
import { Button } from "./Button";

const beneficios = [
  "Acesso imediato a todo o conteúdo",
  "Suporte para tirar dúvidas",
  "Cancele quando quiser, sem multa",
];

export function Garantia() {
  return (
    <section className="bg-[#181009] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-2xl font-bold uppercase tracking-wide text-white md:text-3xl">
          Teste o Braço de Ouro por 7 dias, sem riscos!
        </h2>
        <div className="flex flex-col items-center gap-12 md:flex-row md:items-center md:justify-center">
          <div className="flex-1 max-w-xl">
            <p className="mb-4 leading-relaxed text-white/90">
              Se em até 7 dias você sentir que o método não é para você, devolvemos
              100% do valor. Sem perguntas, sem burocracia.
            </p>
            <p className="mb-6 leading-relaxed text-white/90">
              Queremos que você experimente com tranquilidade e só continue se
              estiver realmente satisfeito.
            </p>
            <ul className="mb-6 space-y-2">
              {beneficios.map((item) => (
                <li key={item} className="flex items-center gap-2 text-[#4CAF50]">
                  <span aria-hidden>✓</span>
                  <span className="text-white/90">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gold-gradient text-lg font-medium">
              Você não tem nada a perder, apenas a ganhar!
            </p>
          </div>
          <div className="relative shrink-0">
            <Image
              src="/garantia.png"
              alt="7 dias de garantia"
              width={480}
              height={480}
              className="h-80 w-80 object-contain md:h-[420px] md:w-[420px]"
              sizes="(max-width: 768px) 320px, 420px"
            />
          </div>
        </div>
        <div className="mt-12 flex justify-center">
          <Button>Sim, quero acesso agora!</Button>
        </div>
      </div>
    </section>
  );
}
