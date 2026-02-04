import Image from "next/image";

const paragrafos = [
  "Nascido em Antônio Prado-RS, começou a laçar com apenas 5 anos, seguindo a tradição familiar de seu pai e avô. Aos 13 anos, teve a oportunidade de começar a se introduzir em grandes competições, onde rapidamente se destacou.",
  "Bernardo se profissionalizou no laço comprido, viajando pelo Brasil e acumulando vitórias importantes. Ele ganhou mais de 100 motos em campeonatos e conquistou todos os grandes eventos que participou, incluindo o prestigiado Rodeio Crioulo Internacional de Vacaria.",
  "Atualmente, além de continuar envolvido no laço, Bernardo é criador de diversos eventos como o mais recente \"Safári do Laço\", uma expedição que reúne os maiores laçadores do Brasil em um formato de reality show.",
  "Com 30 anos de carreira, Bernardo Zannotto é uma figura influente e respeitada no mundo do laço comprido, deixando um legado e agora está disposto a abrir todos os seus segredos para aqueles que desejam se tornar um campeão no esporte.",
];

export function Bio() {
  return (
    <section className="bg-[#EFEFEF] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-12 lg:gap-16">
          {/* Coluna esquerda: imagem */}
          <div className="relative w-full shrink-0 md:max-w-md">
            <Image
              src="/bio.jpg"
              alt="Bernardo Zannotto - Mentor do curso Braço de Ouro"
              width={500}
              height={650}
              className="w-full rounded-lg object-cover object-top shadow-lg"
              sizes="(max-width: 768px) 100vw, 500px"
            />
          </div>
          {/* Coluna direita: texto */}
          <div className="flex-1">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[#666666]">
              Conheça seu mentor
            </p>
            <h2
              className="mb-8 text-[38px] font-normal uppercase leading-[1.003] tracking-normal text-[#A35727]"
              style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}
            >
              Bernardo Zannotto
            </h2>
            <div className="space-y-5 text-left text-[#333333] leading-relaxed">
              {paragrafos.map((paragrafo) => (
                <p key={paragrafo.slice(0, 30)}>{paragrafo}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
